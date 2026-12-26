'use strict';

// ============ Supabase Config ============
const SB_URL = 'https://dhcjgqkvzzdqjlxidnsa.supabase.co';
const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRoY2pncWt2enpkcWpseGlkbnNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI2MzU0MTEsImV4cCI6MjA5ODIxMTQxMX0.6pKbpLM9iUD4Ev543q0MQGFZHgvXwcqy05aq-pAlLuY';
const SB_H = { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY, 'Content-Type': 'application/json' };

// ============ State ============
let liga24Id = null; // ID کمپین لیگ ۲۴ — set در maybeSeedLiga24

const state = {
  campaigns: [],
  allKpis: {},       // { campaignId: kpiRow }
  active: null,
  channels: [],
  influencers: [],
  kpis: null,
  gameStats: null,
  view: 'list',      // 'list' | 'detail'
  tab: 'channels',
  chSort: { col: 'sessions', dir: 1 },
  infSort: { col: 'impressions', dir: 1 },
};

// ============ Utils ============
const FA = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
const toFa  = n => String(n).replace(/\d/g, d => FA[d]);
const fmt   = n => toFa((Math.round(n || 0)).toLocaleString('en-US'));
const pct   = (a, b) => b > 0 ? ((a / b) * 100).toFixed(1) : null;

function fmtMoney(t) {
  if (!t) return '—';
  if (t >= 1e9) return toFa((t / 1e9).toFixed(1)) + ' میلیارد';
  if (t >= 1e6) return toFa(Math.round(t / 1e6)) + ' میلیون';
  return fmt(t) + ' ت';
}

const $id = id => document.getElementById(id);
const palette = ['#e8c156','#2f6fed','#1faa6b','#e0489e','#2bb8c4','#8b5cf6','#e23744','#f4a23a','#a3e635','#fb923c'];

// ============ Supabase API ============
async function sb(path, method = 'GET', body = null, extra = {}) {
  const opts = { method, headers: { ...SB_H, ...extra } };
  if (body !== null) opts.body = JSON.stringify(body);
  const r = await fetch(SB_URL + path, opts);
  if (!r.ok) throw new Error(`SB ${method} ${path}: ${r.status}`);
  const text = await r.text();
  return text ? JSON.parse(text) : null;
}

// ============ Campaign CRUD ============
async function loadCampaigns() {
  state.campaigns = await sb('/rest/v1/campaigns?select=*&order=created_at.asc') || [];
}

async function createCampaign(d) {
  const row = await sb('/rest/v1/campaigns', 'POST', d, { 'Prefer': 'return=representation' });
  return Array.isArray(row) ? row[0] : row;
}

async function deleteCampaignById(id) {
  await sb(`/rest/v1/campaigns?id=eq.${id}`, 'DELETE');
}

// ============ KPI CRUD ============
async function loadAllKpis() {
  const rows = await sb('/rest/v1/campaign_kpis?select=*') || [];
  state.allKpis = {};
  rows.forEach(r => { state.allKpis[r.campaign_id] = r; });
}

async function loadKpis(cid) {
  const rows = await sb(`/rest/v1/campaign_kpis?campaign_id=eq.${cid}&select=*`) || [];
  state.kpis = rows[0] || null;
}

async function upsertKpis(cid, d) {
  const exists = state.kpis && state.kpis.campaign_id === cid;
  if (exists) {
    await sb(`/rest/v1/campaign_kpis?campaign_id=eq.${cid}`, 'PATCH', { ...d, updated_at: new Date().toISOString() });
  } else {
    await sb('/rest/v1/campaign_kpis', 'POST', { ...d, campaign_id: cid }, { 'Prefer': 'return=minimal' });
  }
  state.kpis = { ...(state.kpis || {}), ...d, campaign_id: cid };
  state.allKpis[cid] = state.kpis;
}

// ============ Game Stats CRUD ============
async function loadGameStats(cid) {
  const rows = await sb(`/rest/v1/campaign_game_stats?campaign_id=eq.${cid}&select=*`) || [];
  state.gameStats = rows[0] || null;
}

async function upsertGameStats(cid, d) {
  const exists = state.gameStats && state.gameStats.campaign_id === cid;
  if (exists) {
    await sb(`/rest/v1/campaign_game_stats?campaign_id=eq.${cid}`, 'PATCH', { ...d, updated_at: new Date().toISOString() });
  } else {
    await sb('/rest/v1/campaign_game_stats', 'POST', { ...d, campaign_id: cid }, { 'Prefer': 'return=minimal' });
  }
  state.gameStats = { ...(state.gameStats || {}), ...d, campaign_id: cid };
}

// ============ Channel CRUD ============
function buildLiga24Channels(cid) {
  return (window.CAMPAIGN_DATA.channels || [])
    .filter(ch => ch.campaign && (ch.campaign.sessions > 0 || (ch.campaign.signups || 0) > 0))
    .map((ch, i) => ({
      id: 'seed-' + i,
      campaign_id: cid,
      source: ch.source,
      label: ch.label,
      platform: LIGA24_CHANNEL_PLATFORM[ch.source] || 'other',
      sessions:      ch.campaign.sessions      || 0,
      page_views:    ch.campaign.pageViews      || 0,
      events:        ch.campaign.events         || 0,
      user_sessions: ch.campaign.userSessions   || 0,
      signups:       ch.campaign.signups        || 0,
      purchases:     0,
      basket:        0,
      spend_toman:   ch.spendToman              || 0,
      _seeded: true,
    }));
}

async function loadChannels(cid) {
  state.channels = await sb(`/rest/v1/campaign_channels?campaign_id=eq.${cid}&select=*`) || [];
}

async function createChannels(cid, rows) {
  for (const r of rows) {
    try {
      await sb('/rest/v1/campaign_channels', 'POST',
        { ...r, campaign_id: cid },
        { 'Prefer': 'return=minimal' }
      );
    } catch(e) {
      console.error('[ch insert fail]', r.source, e.message);
    }
  }
}

async function deleteChannelById(id) {
  await sb(`/rest/v1/campaign_channels?id=eq.${id}`, 'DELETE');
}

// ============ Influencer CRUD ============
async function loadInfluencers(cid) {
  state.influencers = await sb(`/rest/v1/campaign_influencers?campaign_id=eq.${cid}&select=*&order=created_at.asc`) || [];
}

async function createInfluencer(cid, d) {
  await sb('/rest/v1/campaign_influencers', 'POST', { ...d, campaign_id: cid }, { 'Prefer': 'return=minimal' });
}

async function deleteInfluencerById(id) {
  await sb(`/rest/v1/campaign_influencers?id=eq.${id}`, 'DELETE');
}

// ============ Liga 24 Seeding ============
async function maybeSeedLiga24() {
  const D = window.CAMPAIGN_DATA;
  if (!D) return;

  const existing = await sb('/rest/v1/campaigns?slug=eq.liga24-worldcup-2026&select=id');
  let campId = existing && existing.length > 0 ? existing[0].id : null;

  if (campId) {
    liga24Id = campId;
    return; // کانال‌ها مستقیم از data.js خونده میشن
  }

  notif('در حال وارد کردن داده‌های لیگ ۲۴...', 'info');

  const camp = await createCampaign({
    name: 'لیگ ۲۴ عیار — جام جهانی ۲۰۲۶',
    slug: 'liga24-worldcup-2026',
    start_date: '2025-06-11',
    end_date: '2025-07-19',
    budget: 0,
    description: 'کمپین پیش‌بینی جام جهانی ۲۰۲۶ اکسیراز — ۱۴۰۴/۰۳/۲۱ تا ۱۴۰۴/۰۴/۲۸'
  });
  const cid = camp.id;
  liga24Id = cid;

  const k = D.kpis || {};
  await sb('/rest/v1/campaign_kpis', 'POST', {
    campaign_id: cid,
    signups:      k.signups           || 0,
    site_signups: k.siteSignups        || 0,
    total_preds:  k.totalPredictions   || 0,
    visits:       k.visits             || 0,
    active_users: k.activeUsersAvg     || 0,
    sessions:     313724,
    page_views:   629250,
    events:       1405962
  }, { 'Prefer': 'return=minimal' });

  const chRows = (D.channels || [])
    .filter(ch => ch.campaign && (ch.campaign.sessions > 0 || (ch.campaign.signups || 0) > 0))
    .map(ch => ({
      source:        ch.source,
      label:         ch.label,
      sessions:      ch.campaign.sessions      || 0,
      page_views:    ch.campaign.pageViews      || 0,
      events:        ch.campaign.events         || 0,
      user_sessions: ch.campaign.userSessions   || 0,
      signups:       ch.campaign.signups        || 0,
      spend_toman:   ch.spendToman             || 0,
    }));

  if (chRows.length) await createChannels(cid, chRows);
}

// ============ View Switching ============
function showView(v) {
  state.view = v;
  $id('view-list').style.display   = v === 'list'   ? '' : 'none';
  $id('view-detail').style.display = v === 'detail' ? '' : 'none';
  $id('view-black-friday').hidden = v !== 'black-friday';
}

window.openBlackFridayReport = function(campaignId = '') {
  const { blackFriday, monthlyRoutine } = window.CAMPAIGN_DATA;
  const { campaignDates, engagedUsers, signups, previousMau, dashboardMau, sales, yektanet, yektanetBalanceToman, najvaSms, note } = blackFriday;
  const change = dashboardMau - previousMau;
  const rate = new Intl.NumberFormat('fa-IR', { style: 'percent', maximumFractionDigits: 1 });
  const metrics = [
    ['MAU ماه قبل', fmt(previousMau)],
    ['MAU نمایش‌داده‌شده در داشبورد', fmt(dashboardMau)],
    ['اختلاف تعداد کاربران', fmt(change)],
    ['درصد تغییر نسبت به ماه قبل', rate.format(change / previousMau)]
  ];
  $id('campaign-selector').value = campaignId;
  $id('black-friday-dates').textContent = campaignDates;
  $id('black-friday-engaged-users').textContent = fmt(engagedUsers);
  $id('black-friday-signups').textContent = fmt(signups);
  $id('black-friday-weekly-site-signups').textContent = new Intl.NumberFormat('fa-IR').format(blackFriday.weeklySiteSignups);
  $id('black-friday-note').textContent = note;
  $id('black-friday-kpis').innerHTML = metrics.map(([label, value]) => `
    <div class="kpi-card">
      <div class="kpi-val">${value}</div>
      <div class="kpi-lbl">${label}</div>
    </div>
  `).join('');
  const salesRate = new Intl.NumberFormat('fa-IR', {
    style: 'percent', maximumFractionDigits: 1, signDisplay: 'exceptZero'
  });
  const { offline, online } = sales;
  const salesRows = [
    ['آفلاین', offline],
    ['آنلاین', online],
    ['مجموع', { current: offline.current + online.current, previous: offline.previous + online.previous }]
  ];
  $id('black-friday-sales').innerHTML = salesRows.map(([label, { previous, current }]) => `
    <tr>
      <th scope="row">${label}</th>
      <td>${fmt(previous)}</td>
      <td>${fmt(current)}</td>
      <td>${previous ? salesRate.format((current - previous) / previous) : '—'}</td>
    </tr>
  `).join('');
  renderBlackFridayYektanet(yektanet, yektanetBalanceToman);
  $id('black-friday-yektanet-payments').textContent = yektanetPaymentSummary(monthlyRoutine.yektanetPayments);
  renderBlackFridayNajva(najvaSms, monthlyRoutine.najva.balanceToman);
  const { reachedCarrier, delivered, notReachedPhone, blacklisted, budgetToman, spentToman } = blackFriday.tapsellSms;
  const smsStatuses = [
    ['رسیده به مخابرات', reachedCarrier],
    ['تحویل‌شده', delivered],
    ['نرسیده به گوشی', notReachedPhone],
    ['لیست سیاه', blacklisted],
    ['بودجه پیامک (تومان)', budgetToman],
    ['هزینه پیامک (تومان)', spentToman],
    ['مانده بودجه پیامک (تومان)', budgetToman - spentToman]
  ];
  const smsNumber = new Intl.NumberFormat('fa-IR');
  const smsBalances = {
    تپسل: budgetToman - spentToman,
    نجوا: monthlyRoutine.najva.balanceToman
  };
  $id('black-friday-social-post-views').textContent = smsNumber.format(blackFriday.socialPost.views);
  $id('black-friday-social-post-name').textContent = blackFriday.socialPost.name;
  const reelPercent = new Intl.NumberFormat('fa-IR', { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const reelCards = metrics => metrics.map(([label, value]) => `
    <div class="kpi-card">
      <div class="kpi-val">${typeof value === 'number' ? smsNumber.format(value) : (value ?? 'داده موجود نیست')}</div>
      <div class="kpi-lbl">${label}</div>
    </div>
  `).join('');
  $id('black-friday-social-post-metrics').innerHTML = reelCards(blackFriday.socialPost.metrics);
  const story = blackFriday.minikarenStory;
  $id('black-friday-minikaren-story').innerHTML = reelCards([
    ['کلیک لینک (Link Clicks)', story.linkClicks],
    ['هزینه استوری (تومان)', story.costToman],
    ...story.metrics
  ]);
  $id('black-friday-social-post-sources').innerHTML = reelCards(
    blackFriday.socialPost.viewSources.map(([label, value]) => [label, reelPercent.format(value / 100)])
  );
  $id('black-friday-social-post-rates').innerHTML = reelCards(
    blackFriday.socialPost.rates.map(([label, value]) => [label, reelPercent.format(value / 100)])
  );
  $id('black-friday-sms-performance').innerHTML = blackFriday.smsPerformance.map(
    ({ provider, audience, sessions, signups, costToman }) => `
      <tr>
        <th scope="row">${provider}</th>
        <td>${audience}</td>
        <td>${smsNumber.format(sessions)}</td>
        <td>${smsNumber.format(signups)}</td>
        <td>${smsNumber.format(costToman)}</td>
        <td>${smsNumber.format(smsBalances[provider])}</td>
        <td>${signups ? smsNumber.format(Math.round(costToman / signups)) : '—'}</td>
      </tr>
    `
  ).join('');
  const smsSpend = blackFriday.smsPerformance.reduce((sum, { costToman }) => sum + costToman, 0);
  $id('black-friday-sms-spend-total').innerHTML = `
    <tr><th scope="row" colspan="4">جمع هزینهٔ پیامک (تومان)</th><td>${smsNumber.format(smsSpend)}</td><td colspan="2"></td></tr>
  `;
  $id('black-friday-tapsell-sms').innerHTML = smsStatuses.map(([label, count]) => `
    <div class="kpi-card">
      <div class="kpi-val">${smsNumber.format(count)}</div>
      <div class="kpi-lbl">${label}</div>
    </div>
  `).join('');
  const reach = blackFriday.reachPages;
  const reachDetails = blackFriday.reachPageDetails;
  const safeReachText = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const reachDetailRow = ([page, ...values]) => `
    <tr>
      <th scope="row"><bdi>${safeReachText(page)}</bdi></th>
      ${values.map((value, index) => {
        const label = typeof value === 'number' ? smsNumber.format(value) + (index === 8 ? '٪' : '') : safeReachText(value ?? '—');
        return `<td><bdi>${label}</bdi></td>`;
      }).join('')}
    </tr>
  `;
  $id('black-friday-reach-detail-rows').innerHTML = reachDetails.rows.map(reachDetailRow).join('');
  $id('black-friday-reach-detail-total').innerHTML = reachDetailRow(reachDetails.total);
  const reachMetrics = [
    ['تعداد پیج‌ها', reach.pages],
    ['نمایش یکتا', reach.uniqueImpressions],
    ['ثبت‌نام', reach.signups],
    ['هزینه کل (تومان)', reach.costToman],
    ['بودجهٔ ریچ‌پیج‌ها (تومان)', reach.budgetToman],
    ['ماندهٔ بودجه بر مبنای تعرفهٔ پایه (تومان)', reach.budgetToman - reach.costToman],
    ['هزینه هر ثبت‌نام (تومان)<br><bdi dir="ltr">Cost per Registration (CPR)</bdi>', reach.signups ? Math.round(reach.costToman / reach.signups) : null]
  ];
  $id('black-friday-reach-pages').innerHTML = reachMetrics.map(([label, value]) => `
    <div class="kpi-card">
      <div class="kpi-val">${value == null ? '—' : smsNumber.format(value)}</div>
      <div class="kpi-lbl">${label}</div>
    </div>
  `).join('');
  const { reportedTotal, reportedSignupEvents, signupEventsBySource, sources } = blackFriday.backendAttribution;
  const rowTotal = sources.reduce((total, entry) => total + entry.count, 0);
  $id('black-friday-backend-summary').textContent =
    `مجموع اعلام‌شده ${smsNumber.format(reportedTotal)} | جمع ردیف‌های فایل ${smsNumber.format(rowTotal)} | اختلاف ${smsNumber.format(reportedTotal - rowTotal)}`;
  $id('black-friday-backend-signups').textContent =
    `مجموع رویدادهای ثبت‌نام در خروجی بک‌اند ${smsNumber.format(reportedSignupEvents)}`;
  const { channels, total } = blackFriday.channelTraffic;
  const trafficRow = ({ name, sessions, uniqueVisitors }) => `
    <tr><th scope="row">${name}</th><td>${smsNumber.format(sessions)}</td><td>${smsNumber.format(uniqueVisitors)}</td></tr>
  `;
  $id('black-friday-channel-traffic').innerHTML = channels.map(trafficRow).join('');
  $id('black-friday-channel-total').innerHTML = trafficRow(total);
  const formatTrafficCount = count => count == null ? '—' : smsNumber.format(count);
  const ads = blackFriday.tapsellAds;
  const yektanetTotals = Object.fromEntries(['cost', 'clicks', 'sessions', 'landingSessions', 'leads'].map(key => [
    key, yektanet.reduce((sum, campaign) => sum + campaign[key], 0)
  ]));
  const chavosh = blackFriday.chavoshPerformance;
  const chavoshTotal = chavosh.periods.reduce((total, period) => ({
    signups: total.signups + period.signups,
    costToman: total.costToman + period.costToman
  }), { signups: 0, costToman: 0 });
  const channelPerformance = [
    { name: 'چاوش (۱ تا ۷ آذر)', ...chavoshTotal, balance: chavosh.balanceToman, balanceLabel: 'اعتبار طبق گزارش چاوش' },
    { name: 'یکتانت', costToman: yektanetTotals.cost, balance: yektanetBalanceToman, balanceLabel: 'موجودی پنل', clicks: yektanetTotals.clicks, sessions: yektanetTotals.sessions, events: yektanetTotals.landingSessions, leads: yektanetTotals.leads },
    { name: 'تبلیغات تپسل', ...ads, balance: monthlyRoutine.tapsellBalanceToman, balanceLabel: 'موجودی پنل' },
    ...blackFriday.smsPerformance.map(sms => ({
      ...sms,
      name: 'پیامک ' + sms.provider,
      smsSent: sms.provider === 'نجوا'
        ? najvaSms.reduce((sum, message) => sum + message.sent, 0)
        : reachedCarrier + delivered + notReachedPhone + blacklisted,
      clicks: sms.provider === 'نجوا' ? najvaSms.reduce((sum, message) => sum + message.clicks, 0) : null,
      balance: smsBalances[sms.provider],
      balanceLabel: sms.provider === 'نجوا' ? 'مانده نجوا' : 'مانده بودجه پیامک'
    })),
    { name: 'ریچ‌پیج‌های اینستاگرام', ...reach, balance: reach.budgetToman - reach.costToman, balanceLabel: 'مانده بر مبنای تعرفهٔ پایه' },
    { name: 'ریل فردین', costToman: blackFriday.influencerSheet.find(entry => entry.handle === 'fardin.karash')?.costToman },
    { name: 'استوری minikaren', clicks: story.linkClicks, costToman: story.costToman },
    ...blackFriday.influencerSheet.filter(entry => !entry.existingChannel).map(({ handle, costToman, clicks }) => ({
      name: handle, costToman, clicks
    }))
  ];
  $id('black-friday-influencer-sheet').innerHTML = blackFriday.influencerSheet.map(({ handle, costToman, views, clicks, shares }) => `
    <tr>
      <th scope="row"><a href="https://www.instagram.com/${handle}/"><bdi dir="ltr">${handle}</bdi></a></th>
      <td>${formatTrafficCount(costToman)}</td>
      <td>${formatTrafficCount(views)}</td>
      <td>${formatTrafficCount(clicks)}</td>
      <td>${formatTrafficCount(shares)}</td>
    </tr>
  `).join('');
  const channelCostPer = (cost, count) => formatTrafficCount(cost != null && count > 0 ? Math.round(cost / count) : null);
  const chavoshRow = ({ label, signups, costToman }) => `
    <tr><th scope="row">${label}</th><td>${smsNumber.format(signups)}</td><td>${smsNumber.format(costToman)}</td><td>${channelCostPer(costToman, signups)}</td></tr>
  `;
  $id('black-friday-chavosh-periods').innerHTML = chavosh.periods.map(chavoshRow).join('');
  $id('black-friday-chavosh-total').innerHTML = chavoshRow({ label: 'مجموع', ...chavoshTotal }) + `
    <tr><th scope="row">اعتبار باقی‌مانده (تومان)</th><td colspan="3">${smsNumber.format(chavosh.balanceToman)}</td></tr>
  `;
  $id('black-friday-channel-performance').innerHTML = channelPerformance.map(({ name, costToman, costNote, balance, balanceLabel, smsSent, clicks, signups, events, sessions, leads }) => `
    <tr>
      <th scope="row">${name}</th>
      <td>${formatTrafficCount(costToman)}${costNote ? `<br><small>${costNote}</small>` : ''}</td>
      <td>${formatTrafficCount(balance)}${balanceLabel ? `<br><small>${balanceLabel}</small>` : ''}</td>
      <td>${formatTrafficCount(smsSent)}</td>
      <td>${formatTrafficCount(clicks)}</td>
      <td>${channelCostPer(costToman, clicks)}</td>
      <td>${formatTrafficCount(signups)}</td>
      <td>${formatTrafficCount(events)}</td>
      <td>${formatTrafficCount(sessions)}</td>
      <td>${channelCostPer(costToman, sessions)}</td>
      <td>${channelCostPer(costToman, signups)}</td>
      <td>${channelCostPer(costToman, leads)}</td>
    </tr>
  `).join('');
  const totalChannelSpend = channelPerformance.reduce((total, channel) => total + (channel.costToman ?? 0), 0);
  $id('black-friday-channel-spend-total').innerHTML = `
    <tr><th scope="row">جمع هزینهٔ ثبت‌شده</th><td>${smsNumber.format(totalChannelSpend)}</td><td colspan="10"></td></tr>
  `;
  const tapsellDaily = blackFriday.tapsellDaily;
  const tapsellTotals = tapsellDaily[0].slice(1).map((_, index) =>
    tapsellDaily.reduce((sum, row) => sum + row[index + 1], 0)
  );
  const tapsellRow = (label, values) => `
    <tr><th scope="row">${label}</th>${values.map(value => `<td>${smsNumber.format(value)}</td>`).join('')}</tr>
  `;
  $id('black-friday-tapsell-daily').innerHTML = tapsellDaily.map(([day, ...values]) =>
    tapsellRow(smsNumber.format(day), values)
  ).join('');
  $id('black-friday-tapsell-daily-total').innerHTML = tapsellRow('مجموع پنل', tapsellTotals);
  const adsMetrics = [
    ['نمایش پنل، ۳ تا ۸ آذر (Impressions)', tapsellTotals[0]],
    ['نمایش دیده‌شده در پنل، ۳ تا ۸ آذر', tapsellTotals[1]],
    ['کلیک', ads.clicks],
    ['سشن', ads.sessions],
    ['ثبت‌نام', ads.signups],
    ['هزینه کل (تومان)', ads.costToman],
    ['موجودی پنل تپسل (تومان)', monthlyRoutine.tapsellBalanceToman],
    ['هزینه هر ثبت‌نام (تومان)<br><bdi dir="ltr">Cost per Registration (CPR)</bdi>', ads.signups ? Math.round(ads.costToman / ads.signups) : null]
  ];
  $id('black-friday-tapsell-ads').innerHTML = adsMetrics.map(([label, value]) => `
    <div class="kpi-card">
      <div class="kpi-val">${formatTrafficCount(value)}</div>
      <div class="kpi-lbl">${label}</div>
    </div>
  `).join('');
  const trafficSources = blackFriday.channelTraffic.sources;
  const backendBySource = new Map(sources.map(({ source, count }) => [
    source.toLowerCase(), { source, backendCount: count, signupEvents: signupEventsBySource[source] ?? 0 }
  ]));
  const weeklyBySource = new Map(Object.entries(blackFriday.weeklySiteSignupsBySource));
  const mergedSources = trafficSources.map(traffic => {
    const key = traffic.source.toLowerCase();
    if (trafficSources.filter(row => row.source.toLowerCase() === key).length > 1) return traffic;
    const backend = backendBySource.get(key);
    backendBySource.delete(key);
    const weeklySignups = weeklyBySource.get(key);
    weeklyBySource.delete(key);
    return { ...backend, ...traffic, weeklySignups };
  });
  for (const [key, backend] of backendBySource) {
    mergedSources.push({ ...backend, weeklySignups: weeklyBySource.get(key) });
    weeklyBySource.delete(key);
  }
  for (const [source, weeklySignups] of weeklyBySource) {
    mergedSources.push({ source, weeklySignups });
  }
  const { total: cartTotal, bySource: cartBySource } = blackFriday.addToCart;
  const shownCartTotal = Object.values(cartBySource).reduce((sum, count) => sum + count, 0);
  $id('black-friday-add-to-cart').textContent =
    `کل افزودن به سبد طبق گزارش ${smsNumber.format(cartTotal)} | جمع سورس‌های نمودار ${smsNumber.format(shownCartTotal)}`;
  const { total: purchaseTotal, bySource: purchasesBySource } = blackFriday.completedPurchases;
  const shownPurchaseTotal = Object.values(purchasesBySource).reduce((sum, count) => sum + count, 0);
  $id('black-friday-completed-purchases').textContent =
    `کل خرید تکمیل‌شده طبق گزارش ${smsNumber.format(purchaseTotal)} | جمع سورس‌های نمودار ${smsNumber.format(shownPurchaseTotal)}`;
  const { total: pageViewTotal, bySource: pageViewsBySource } = blackFriday.pageViews;
  const shownPageViewTotal = Object.values(pageViewsBySource).reduce((sum, count) => sum + count, 0);
  $id('black-friday-page-views').textContent =
    `کل مشاهدهٔ صفحه طبق گزارش ${smsNumber.format(pageViewTotal)} | جمع سورس‌های نمودار ${smsNumber.format(shownPageViewTotal)}`;
  for (const [metric, counts] of [['addToCart', cartBySource], ['completedPurchases', purchasesBySource], ['pageViews', pageViewsBySource]]) {
    for (const [source, count] of Object.entries(counts)) {
      const matchingRows = mergedSources.filter(row => row.source.toLowerCase() === source);
      const sourceRow = matchingRows.find(row => row.channel == null) ?? (matchingRows.length === 1 ? matchingRows[0] : null);
      if (sourceRow) sourceRow[metric] = count;
      else mergedSources.push({ source, [metric]: count });
    }
  }
  $id('black-friday-source-traffic').innerHTML = mergedSources.map(
    ({ source, channel, sessions, uniqueVisitors, backendCount, signupEvents, weeklySignups, addToCart, completedPurchases, pageViews }) => `
      <tr>
        <th scope="row"><bdi dir="ltr">${source}</bdi></th>
        <td>${channel ?? '—'}</td>
        <td>${formatTrafficCount(sessions)}</td>
        <td>${formatTrafficCount(uniqueVisitors)}</td>
        <td>${formatTrafficCount(backendCount)}</td>
        <td>${formatTrafficCount(signupEvents)}</td>
        <td>${formatTrafficCount(weeklySignups)}</td>
        <td>${formatTrafficCount(addToCart)}</td>
        <td>${formatTrafficCount(completedPurchases)}</td>
        <td>${formatTrafficCount(pageViews)}</td>
      </tr>
    `
  ).join('');
  const landingEvents = blackFriday.landingUtmEvents;
  const landingSignups = blackFriday.landingUtmSignupEvents;
  $id('black-friday-landing-events-total').textContent =
    `مجموع رویدادهای لندینگ ${smsNumber.format(landingEvents.total)}`;
  $id('black-friday-landing-signups-total').textContent =
    `رویداد ثبت‌نام ${smsNumber.format(landingSignups.total)} | ${landingSignups.period} | فیلتر کمپین UTM شامل ${landingSignups.campaignFilter}`;
  $id('black-friday-landing-events-sources').innerHTML = landingEvents.sources.map(({ source, count }) => `
    <tr><th scope="row"><bdi dir="ltr">${source}</bdi></th><td>${smsNumber.format(count)}</td><td>${formatTrafficCount(landingSignups.bySource[source.toLowerCase()])}</td></tr>
  `).join('');
  const siteTraffic = blackFriday.siteTrafficNov22To30;
  const brandGrowth = new Intl.NumberFormat('fa-IR', { style: 'percent', maximumFractionDigits: 1, signDisplay: 'exceptZero' });
  const brandMetrics = [
    ['نمایش جست‌وجوی برند', 'Brand Search Impressions', blackFriday.brandSearch.impressions],
    ['کلیک برند', 'Brand Search Clicks', blackFriday.brandSearch.clicks]
  ];
  const growthMetrics = [
    ['رشد کاربران فعال ماهانه (MAU) نسبت به ماه قبل', { previous: previousMau, current: dashboardMau }],
    ...brandMetrics.map(([label, , values]) => [`رشد ${label} (۱ تا ۸ آذر نسبت به ۲۳ تا ۳۰ آبان)`, values])
  ];
  $id('black-friday-growth-summary').innerHTML = growthMetrics.map(([label, { previous, current }]) => `
    <div class="kpi-card">
      <div class="kpi-val"><bdi>${brandGrowth.format((current - previous) / previous)}</bdi></div>
      <div class="kpi-lbl">${label}</div>
      <div class="kpi-lbl">از ${smsNumber.format(previous)} به ${smsNumber.format(current)}</div>
    </div>
  `).join('');
  $id('black-friday-brand-search').innerHTML = brandMetrics.map(([label, english, { previous, current }]) => `
    <tr>
      <th scope="row">${label}<br><bdi dir="ltr">${english}</bdi></th>
      <td>${smsNumber.format(previous)}</td>
      <td>${smsNumber.format(current)}</td>
      <td><bdi>${brandGrowth.format((current - previous) / previous)}</bdi></td>
    </tr>
  `).join('');
  $id('site-traffic-channels').innerHTML = siteTraffic.channelCounts.map(
    ([sessions, uniqueVisitors], index) => trafficRow({ name: siteTraffic.channelNames[index], sessions, uniqueVisitors })
  ).join('');
  const [siteSessions, siteVisitors] = siteTraffic.total;
  $id('site-traffic-total').innerHTML = trafficRow({ name: 'مجموع گزارش', sessions: siteSessions, uniqueVisitors: siteVisitors });
  $id('site-traffic-sources').innerHTML = siteTraffic.sources.map(([source, channel, sessions, visitors]) => `
    <tr>
      <th scope="row"><bdi dir="ltr">${source}</bdi></th>
      <td>${siteTraffic.channelNames[channel]}</td>
      <td>${smsNumber.format(sessions)}</td>
      <td>${smsNumber.format(visitors)}</td>
    </tr>
  `).join('');
  enableReportTableSorting($id('view-black-friday'));
  showView('black-friday');
};

function enableReportTableSorting(report) {
  const collator = new Intl.Collator('fa-IR', { numeric: true, sensitivity: 'base' });
  const sortValue = cell => {
    const label = (cell.firstChild?.nodeType === 3 ? cell.firstChild.textContent : cell.textContent).trim();
    if (!label || label === '—') return null;
    const normalized = label.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15))
      .replace(/[٬,\u061c\u200e\u200f]/g, '').replace('٫', '.').replace('−', '-');
    return /^[+-]?\d+(?:\.\d+)?\s*[%٪]?$/.test(normalized) ? parseFloat(normalized) : label;
  };
  for (const table of report.querySelectorAll('table')) {
    const headers = Array.from(table.tHead.rows[0].cells);
    const body = table.tBodies[0];
    headers.forEach((header, index) => {
      let button = header.querySelector('button');
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'report-sort';
        button.append(...header.childNodes);
        header.append(button);
      }
      header.removeAttribute('aria-sort');
      button.onclick = () => {
        const descending = header.getAttribute('aria-sort') === 'ascending';
        headers.forEach(column => column.removeAttribute('aria-sort'));
        header.setAttribute('aria-sort', descending ? 'descending' : 'ascending');
        const rows = Array.from(body.rows, row => ({ row, value: sortValue(row.cells[index]) }));
        rows.sort((a, b) => {
          if (a.value == null || b.value == null) return Number(a.value == null) - Number(b.value == null);
          const order = typeof a.value === 'number' && typeof b.value === 'number'
            ? a.value - b.value
            : collator.compare(a.value, b.value);
          return descending ? -order : order;
        });
        body.append(...rows.map(({ row }) => row));
      };
    });
  }
}

function renderBlackFridayNajva(messages, balanceToman) {
  const number = new Intl.NumberFormat('fa-IR');
  $id('black-friday-najva-balance').textContent = number.format(balanceToman);
  const percent = new Intl.NumberFormat('fa-IR', {
    style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2
  });
  const row = ({ name, dateTime, sent, delivered, clicks, ctr, cost }) => `
    <tr>
      <th scope="row">${name}</th>
      <td>${dateTime}</td>
      <td>${number.format(sent)}</td>
      <td>${number.format(delivered)}</td>
      <td>${number.format(clicks)}</td>
      <td>${ctr == null ? '—' : percent.format(ctr / 100)}</td>
      <td>${number.format(cost)}</td>
    </tr>
  `;
  const totals = Object.fromEntries(['sent', 'delivered', 'clicks', 'cost'].map(key => [
    key, messages.reduce((sum, message) => sum + message[key], 0)
  ]));
  $id('black-friday-najva-rows').innerHTML = messages.map(row).join('');
  $id('black-friday-najva-total').innerHTML = row({ name: 'جمع عملکرد و هزینهٔ ارسال‌ها', dateTime: '—', ...totals });
}

function yektanetPaymentSummary(payments) {
  const number = new Intl.NumberFormat('fa-IR');
  const date = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Tehran' });
  const total = payments.reduce((sum, payment) => sum + payment.amountToman, 0);
  const items = payments.map(({ requestedAt, amountToman, purpose }) =>
    `${number.format(amountToman)} تومان (درخواست ${date.format(new Date(requestedAt + 'T12:00:00Z'))}${purpose ? '، ' + purpose : ''})`
  );
  return `شارژهای پرداخت‌شده و تأییدشدهٔ پنل یکتانت | ${items.join('، ')} | جمع پرداخت ${number.format(total)} تومان`;
}

function renderBlackFridayYektanet(campaigns, balanceToman) {
  const columns = ['cost', 'impressions', 'clicks', 'sessions', 'landingSessions', 'leads'];
  const totals = Object.fromEntries(columns.map(key => [
    key, campaigns.reduce((sum, campaign) => sum + campaign[key], 0)
  ]));
  const number = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 });
  const costPer = (cost, count) => count ? number.format(cost / count) : '—';
  const row = (label, campaign) => `
    <tr>
      <th scope="row">${label}</th>
      ${columns.map(key => `<td>${number.format(campaign[key])}</td>`).join('')}
      <td>${costPer(campaign.cost, campaign.leads)}</td>
    </tr>
  `;
  $id('black-friday-yektanet-rows').innerHTML = campaigns.map(campaign =>
    row(`${campaign.name}<br><bdi dir="ltr">${campaign.code}</bdi><br><span class="ch-platform-badge">یکتانت</span>`, campaign)
  ).join('');
  $id('black-friday-yektanet-total').innerHTML = row('جمع عملکرد و هزینهٔ یکتانت', totals) + `
    <tr><th scope="row">موجودی پنل یکتانت (تومان)</th><td colspan="7">${number.format(balanceToman)}</td></tr>
  `;
  const metrics = [
    ['هزینه هر سشن', costPer(totals.cost, totals.sessions), 'Cost per Session (CPS)'],
    ['هزینه هر رخداد سشن لندینگ', costPer(totals.cost, totals.landingSessions), 'Cost per Landing Session'],
    ['هزینه هر لید موفق', costPer(totals.cost, totals.leads), 'Cost per Lead (CPL)'],
    ['موجودی پنل یکتانت طبق تصویر', number.format(balanceToman)]
  ];
  $id('black-friday-yektanet-costs').innerHTML = metrics.map(([label, value, englishLabel]) => `
    <div class="kpi-card">
      <div class="kpi-val">${value}</div>
      <div class="kpi-lbl">${label} (تومان)${englishLabel ? `<br><bdi dir="ltr">${englishLabel}</bdi>` : ''}</div>
    </div>
  `).join('');
}

function switchTab(name) {
  state.tab = name;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.toggle('active', p.id === 'tab-' + name));
  if (name === 'channels')    renderChannelTable();
  if (name === 'influencers' || name === 'reach-pages') renderInfluencerTable();
  if (name === 'game')        renderGameStats();
  if (name === 'compare')     renderCompare();
}

// ============ Render: Campaign List ============
function renderList() {
  showView('list');
  const grid = $id('campaign-grid');
  grid.innerHTML = state.campaigns.map(c => {
    const k = state.allKpis[c.id] || {};
    const days = c.start_date && c.end_date
      ? Math.round((new Date(c.end_date) - new Date(c.start_date)) / 86400000) + ' روز'
      : '—';
    return `<div class="camp-card" onclick="selectCampaign('${c.id}')">
      <div class="camp-card-badge">${c.start_date ? c.start_date.slice(0,7) : '—'}</div>
      <h3 class="camp-card-name">${c.name}</h3>
      ${c.description ? `<p class="camp-card-desc">${c.description}</p>` : ''}
      <div class="camp-card-stats">
        <span>📅 ${days}</span>
        ${k.signups ? `<span>👤 ${fmt(k.signups)} ثبت‌نام</span>` : ''}
        ${k.sessions ? `<span>📊 ${fmt(k.sessions)} نشست</span>` : ''}
      </div>
      <div class="camp-card-footer">
        ${c.budget ? `<span>بودجه: ${fmtMoney(c.budget)}</span>` : '<span></span>'}
        <span class="camp-card-arrow">مشاهده ←</span>
      </div>
    </div>`;
  }).join('') + `
    <button type="button" class="camp-card" style="font:inherit;text-align:start" onclick="selectCampaign('expo-1405-part1')">
      <span class="camp-card-badge">2026-12</span>
      <span class="camp-card-name">نمایشگاه – پارت اول</span>
      <span class="camp-card-desc">۲۰ تا ۲۷ آذر ۱۴۰۵</span>
      <span class="camp-card-stats"><span>📅 ۸ روز</span><span>۱۱ فعالیت تکمیل‌شده</span></span>
      <span class="camp-card-footer"><span></span><span class="camp-card-arrow">مشاهده ←</span></span>
    </button>`;
}

// ============ Render: Campaign Detail ============
window.selectCampaign = async function(id) {
  if (id === 'expo-1405-part1') {
    state.active = null;
    showView('list');
    $id('campaign-selector').value = id;
    const report = $id('expo-report');
    report.open = true;
    report.scrollIntoView({ block: 'start' });
    return;
  }
  state.active = state.campaigns.find(c => c.id === id);
  if (!state.active) return;

  const name = (state.active.name || '').replace(/[\s‌-]+/g, '');
  const slug = state.active.slug || '';
  if (/بلکفرایدی|بلکفرایدي|بلکفرایدای/.test(name) || /^(black[-_]?friday|bfriday)(?:[-_]?\d{4})?$/i.test(slug)) {
    window.openBlackFridayReport(id);
    return;
  }

  $id('campaign-selector').value = id;
  $id('detail-title').textContent = state.active.name;

  const sd = state.active.start_date || '';
  const ed = state.active.end_date   || '';
  $id('detail-dates').textContent = sd && ed ? sd + ' تا ' + ed : '';

  showView('detail');
  loading(true);
  switchTab('channels');

  try {
    const isLiga24 = window.CAMPAIGN_DATA &&
      state.active &&
      (state.active.slug === 'liga24-worldcup-2026' || (state.active.name || '').includes('لیگ ۲۴'));
    if (isLiga24) {
      state.channels = buildLiga24Channels(id);
      await Promise.all([loadKpis(id), loadInfluencers(id), loadGameStats(id)]);
    } else {
      await Promise.all([loadKpis(id), loadChannels(id), loadInfluencers(id), loadGameStats(id)]);
    }
    renderKpiCards();
    renderChannelTable();
  } finally {
    loading(false);
  }
};

function renderKpiCards() {
  const k = state.kpis || {};
  const defs = [
    { icon:'👤', label:'ثبت‌نام اکسیراز',    key:'signups'      },
    { icon:'🌐', label:'ثبت‌نام سایت',        key:'site_signups' },
    { icon:'⚽', label:'پیش‌بینی',            key:'total_preds'  },
    { icon:'👁', label:'بازدید (Visits)',      key:'visits'       },
    { icon:'📊', label:'نشست (Sessions)',      key:'sessions'     },
    { icon:'📄', label:'صفحه‌بازدید',         key:'page_views'   },
    { icon:'⚡', label:'رویداد (Events)',      key:'events'       },
  ];
  $id('kpi-cards').innerHTML = defs.map(d => `
    <div class="kpi-card">
      <div class="kpi-icon">${d.icon}</div>
      <div class="kpi-val">${fmt(k[d.key] || 0)}</div>
      <div class="kpi-lbl">${d.label}</div>
    </div>
  `).join('');
}

// ============ Render: Channel Table ============
let chChart = null;
let routineMonth = 'all';
function routineMonthInfo(date) {
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return { key:'unknown', label:'بدون ماه مشخص' };
  const value = new Date(date + 'T12:00:00Z');
  if (!Number.isFinite(value.getTime())) return { key:'unknown', label:'بدون ماه مشخص' };
  const parts = new Intl.DateTimeFormat('en-US-u-ca-persian', { year:'numeric', month:'2-digit', timeZone:'Asia/Tehran' }).formatToParts(value);
  const year = parts.find(p => p.type === 'year').value;
  const month = parts.find(p => p.type === 'month').value;
  return { key:year + '-' + month.padStart(2, '0'), label:new Intl.DateTimeFormat('fa-IR-u-ca-persian', { year:'numeric', month:'long', timeZone:'Asia/Tehran' }).format(value) };
}
function routineChannelBalance(channel) {
  const label = [channel.label, channel.source, channel.platform].join(' ').toLowerCase();
  const data = window.CAMPAIGN_DATA;
  if (/نجوا|\bnajva\b/.test(label)) return data.monthlyRoutine.najva.balanceToman;
  if (/تپ[\s‌-]*سل|\btapsell\b/.test(label)) return data.monthlyRoutine.tapsellBalanceToman;
  if (/صبا[\s‌-]*ویژن|sabavision/.test(label.replaceAll('ي', 'ی'))) return data.monthlyRoutine.sabavision.currentCreditToman;
  if (/یکتانت|\byektanet\b/.test(label.replaceAll('ي', 'ی'))) return data.blackFriday.yektanetBalanceToman;
  return null;
}
window.setRoutineMonth = function(value) { routineMonth = value; renderChannelTable(); };
function renderChannelTable() {
  const routine = state.active && state.active.slug === 'monthly-ops';
  const monthPanel = $id('routine-months');
  monthPanel.hidden = !routine;
  let visible = state.channels;
  const months = new Map();
  if (routine) {
    state.channels.forEach(ch => { const month = routineMonthInfo(ch.start_date); months.set(month.key, month.label); });
    const tgju = window.CAMPAIGN_DATA.monthlyRoutine.tgju;
    const launchMonth = routineMonthInfo(tgju.startDate);
    months.set(launchMonth.key, launchMonth.label);
    const snappAd = window.CAMPAIGN_DATA.monthlyRoutine.snappAd;
    const snappMonth = routineMonthInfo(snappAd.startDate);
    months.set(snappMonth.key, snappMonth.label);
    const chavosh = window.CAMPAIGN_DATA.monthlyRoutine.chavosh;
    const paymentMonth = routineMonthInfo(chavosh.paymentDate);
    months.set(paymentMonth.key, paymentMonth.label);
    const yektanetPayments = window.CAMPAIGN_DATA.monthlyRoutine.yektanetPayments;
    for (const payment of yektanetPayments) {
      const month = routineMonthInfo(payment.requestedAt);
      months.set(month.key, month.label);
    }
    if (routineMonth !== 'all' && !months.has(routineMonth)) routineMonth = 'all';
    const keys = [...months.keys()].sort().reverse();
    $id('routine-month').innerHTML = '<option value="all">همه ماه‌ها</option>' + keys.map(key => `<option value="${key}">${months.get(key)}</option>`).join('');
    $id('routine-month').value = routineMonth;
    const snappLaunch = $id('routine-snapp-launch');
    snappLaunch.hidden = routineMonth !== 'all' && routineMonth !== snappMonth.key;
    snappLaunch.textContent = `شروع برنامه‌ریزی‌شدهٔ تبلیغ اسنپ در ${snappAd.startDateFa}`;
    const tgjuLaunch = $id('routine-tgju-launch');
    tgjuLaunch.hidden = routineMonth !== 'all' && routineMonth !== launchMonth.key;
    tgjuLaunch.textContent = `${tgju.label} | ${tgju.statusLabel} در ${tgju.startDateFa} | مبلغ جایگاه جدید ${new Intl.NumberFormat('fa-IR').format(tgju.paidToman)} تومان | پایان اکران ${tgju.endDateFa}`;
    tgjuLaunch.textContent += ` | بازدید ماهانهٔ جایگاه ${new Intl.NumberFormat('fa-IR').format(tgju.monthlyPlacementViews)}`;
    const { min, max } = window.CAMPAIGN_DATA.monthlyRoutine.khabaronline.monthlyViews;
    const millions = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 1 });
    $id('routine-khabaronline-views').textContent =
      `بازدید ماهانهٔ خبرآنلاین طبق اعلام تیم، ${millions.format(min / 1000000)} تا ${millions.format(max / 1000000)} میلیون`;
    const chavoshPayment = $id('routine-chavosh-payment');
    const shownYektanetPayments = yektanetPayments.filter(payment =>
      routineMonth === 'all' || routineMonthInfo(payment.requestedAt).key === routineMonth
    );
    const yektanetPayment = $id('routine-yektanet-payments');
    yektanetPayment.hidden = shownYektanetPayments.length === 0;
    yektanetPayment.textContent = shownYektanetPayments.length ? yektanetPaymentSummary(shownYektanetPayments) : '';
    chavoshPayment.hidden = routineMonth !== 'all' && routineMonth !== paymentMonth.key;
    chavoshPayment.textContent = `${chavosh.label} | پرداخت ${new Intl.NumberFormat('fa-IR').format(chavosh.paidToman)} تومان در ${chavosh.paymentDateFa}`;
    const weekly = chavosh.weeklyReport;
    const weeklyRow = $id('routine-chavosh-weekly-report');
    weeklyRow.hidden = routineMonth !== 'all' && routineMonth !== routineMonthInfo(weekly.endDate).key;
    const weeklyNumber = new Intl.NumberFormat('fa-IR');
    weeklyRow.textContent = [
      `عملکرد چاوش، ${weekly.period}`,
      `${weeklyNumber.format(weekly.signups)} اکشن ثبت‌نام`,
      `خرج ${weeklyNumber.format(weekly.costToman)} تومان`,
      `هزینه هر ثبت‌نام ${weeklyNumber.format(Math.round(weekly.costToman / weekly.signups))} تومان`,
      `${weeklyNumber.format(weekly.clicks)} کلیک`,
      `${weeklyNumber.format(weekly.publishedAds)} تبلیغ منتشرشده`,
      `${weeklyNumber.format(weekly.views)} بازدید (از ${weeklyNumber.format(weekly.measuredLinks)} لینک)`,
      `اعتبار باقی‌مانده ${weeklyNumber.format(weekly.balanceToman)} تومان`
    ].join(' | ');
    visible = state.channels.filter(ch => routineMonth === 'all' || routineMonthInfo(ch.start_date).key === routineMonth);
    const total = visible.reduce((n, ch) => n + (Number(ch.spend_toman) || 0), 0);
    $id('routine-month-summary').textContent = `تعداد ردیف: ${fmt(visible.length)} | جمع هزینه کانال‌ها و پرداخت‌های ثبت‌شده: ${fmt(total)} تومان`;
    const { label, monthlyViews, costPerViewToman, currentCreditToman } = window.CAMPAIGN_DATA.monthlyRoutine.sabavision;
    const number = new Intl.NumberFormat('fa-IR');
    $id('routine-sabavision-summary').textContent = `${label} | ${number.format(monthlyViews)} نمایش ماهانه | هزینه ماهانه ${number.format(monthlyViews * costPerViewToman)} تومان | مانده ${number.format(currentCreditToman)} تومان`;
  }
  const sorted = [...visible].sort((a, b) => {
    if (routine) {
      const group = routineMonthInfo(b.start_date).key.localeCompare(routineMonthInfo(a.start_date).key);
      if (group) return group;
    }
    const av = a[state.chSort.col] || 0, bv = b[state.chSort.col] || 0;
    if (typeof av === 'string' || typeof bv === 'string') return state.chSort.dir * String(bv).localeCompare(String(av), 'fa');
    return state.chSort.dir * (bv - av);
  });

  if (!sorted.length) {
    $id('channel-tbody').innerHTML = '<tr><td colspan="15" class="empty-row">هنوز کانالی اضافه نشده</td></tr>';
  } else {
    let previousMonth = null;
    $id('channel-tbody').innerHTML = sorted.map(ch => {
      let heading = '';
      const month = routineMonthInfo(ch.start_date);
      if (routine && month.key !== previousMonth) {
        const total = sorted.filter(row => routineMonthInfo(row.start_date).key === month.key).reduce((n, row) => n + (Number(row.spend_toman) || 0), 0);
        heading = `<tr class="routine-month-heading"><td colspan="15">${month.label} — جمع هزینه ثبت‌شده: ${fmt(total)} تومان</td></tr>`;
        previousMonth = month.key;
      }
      const conv = pct(ch.signups || 0, ch.sessions || 0);
      const reportedBalance = routine ? routineChannelBalance(ch) : null;
      const remaining = (ch.budget_toman != null) ? ch.budget_toman - (ch.spend_toman || 0) : null;
      return heading + `<tr>
        <td class="td-label">${ch.label || ch.source} <span class="ch-platform-badge">${platformLbl(ch.platform)}</span></td>
        <td>${fmt(ch.sessions)}</td>
        <td>${fmt(ch.page_views)}</td>
        <td>${fmt(ch.events)}</td>
        <td>${fmt(ch.user_sessions)}</td>
        <td>${fmt(ch.clicks)}</td>
        <td>${fmt(ch.members)}</td>
        <td>${fmt(ch.signups)}</td>
        <td>${fmt(ch.purchases)}</td>
        <td>${conv ? toFa(conv) + '٪' : '—'}</td>
        <td>${ch.spend_toman ? fmtMoney(ch.spend_toman) : '—'}</td>
        <td>${ch.budget_toman == null ? '—' : new Intl.NumberFormat('fa-IR').format(ch.budget_toman)}</td>
        <td>${reportedBalance != null ? new Intl.NumberFormat('fa-IR').format(reportedBalance) + ' تومان' : remaining != null ? fmtMoney(remaining) : '—'}</td>
        <td>${ch.start_date || ch.end_date ? `${ch.start_date || '؟'} تا ${ch.end_date || '؟'}` : '—'}</td>
        <td>${ch._seeded ? '' : `<button class="btn-del" onclick="delChannel('${ch.id}')">حذف</button>`}</td>
      </tr>`;
    }).join('');
  }

  // Chart
  const top = sorted.slice(0, 12);
  const canvas = $id('ch-chart');
  if (chChart) { chChart.destroy(); chChart = null; }
  if (!canvas || !window.Chart || !top.length) return;
  chChart = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: top.map(c => c.label || c.source),
      datasets: [
        { label: 'نشست', data: top.map(c => c.sessions || 0), backgroundColor: palette[0] + 'cc' },
        { label: 'ثبت‌نام', data: top.map(c => c.signups || 0), backgroundColor: palette[2] + 'cc' },
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: {
        legend: { labels: { color: 'rgba(243,240,230,.7)', font: { family: 'Vazirmatn' } } },
        tooltip: { rtl: true, bodyFont: { family: 'Vazirmatn' }, titleFont: { family: 'Vazirmatn' } }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,.06)' }, ticks: { color: 'rgba(243,240,230,.55)' } },
        y: { grid: { color: 'rgba(255,255,255,.06)' }, ticks: { color: 'rgba(243,240,230,.75)', font: { family: 'Vazirmatn', size: 11 } } }
      }
    }
  });
}

// ============ Render: Influencer Table ============
const creatorCharts = {};
function isReachPage(inf) {
  return (inf.notes || '').startsWith('[category:reach-page]');
}
function renderInfluencerTable() {
  const reachPages = state.tab === 'reach-pages';
  const prefix = reachPages ? 'reach' : 'inf';
  const sorted = state.influencers.filter(inf => isReachPage(inf) === reachPages).sort((a, b) => {
    const av = a[state.infSort.col] || 0, bv = b[state.infSort.col] || 0;
    return state.infSort.dir * (typeof av === 'string' ? String(bv).localeCompare(av, 'fa') : bv - av);
  });

  const total = key => sorted.reduce((sum, row) => sum + (Number(row[key]) || 0), 0);
  $id(prefix + '-summary').textContent = 'تعداد: ' + fmt(sorted.length) + ' | هزینه: ' + fmt(total('spend_toman')) + ' تومان | ایمپرشن: ' + fmt(total('impressions')) + ' | کلیک: ' + fmt(total('link_clicks'));
  if (!sorted.length) {
    $id(prefix + '-tbody').innerHTML = `<tr><td colspan="12" class="empty-row">${reachPages ? "هنوز ریچ‌پیجی اضافه نشده" : "هنوز اینفلوئنسری اضافه نشده"}</td></tr>`;
  } else {
    $id(prefix + '-tbody').innerHTML = sorted.map(inf => {
      const ctr  = pct(inf.link_clicks || 0, inf.impressions || 0);
      const conv = pct(inf.utm_signups || 0, inf.link_clicks  || 0);
      return `<tr>
        <td class="td-label">${inf.name}</td>
        <td>${platformLbl(inf.platform)}</td>
        <td style="direction:ltr;text-align:right">${inf.handle ? '@'+inf.handle : '—'}</td>
        <td>${postTypeLbl(inf.post_type)}</td>
        <td>${fmt(inf.impressions)}</td>
        <td>${fmt(inf.story_views)}</td>
        <td>${fmt(inf.link_clicks)}</td>
        <td>${ctr  ? toFa(ctr)  + '٪' : '—'}</td>
        <td>${fmt(inf.utm_signups)}</td>
        <td>${conv ? toFa(conv) + '٪' : '—'}</td>
        <td>${inf.spend_toman ? fmtMoney(inf.spend_toman) : '—'}</td>
        <td><button class="btn-del" onclick="delInfluencer('${inf.id}')">حذف</button></td>
      </tr>`;
    }).join('');
  }

  // Chart
  const top = sorted.filter(i => i.impressions > 0).slice(0, 10);
  const canvas = $id(prefix + '-chart');
  if (creatorCharts[prefix]) { creatorCharts[prefix].destroy(); delete creatorCharts[prefix]; }
  if (!canvas || !window.Chart || !top.length) return;
  creatorCharts[prefix] = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: top.map(i => i.name),
      datasets: [
        { label: 'ایمپرشن', data: top.map(i => i.impressions || 0), backgroundColor: palette[0] + 'cc' },
        { label: 'کلیک لینک', data: top.map(i => i.link_clicks || 0), backgroundColor: palette[2] + 'cc' },
        { label: 'ثبت‌نام', data: top.map(i => i.utm_signups || 0), backgroundColor: palette[3] + 'cc' },
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: {
        legend: { labels: { color: 'rgba(243,240,230,.7)', font: { family: 'Vazirmatn' } } },
        tooltip: { rtl: true, bodyFont: { family: 'Vazirmatn' }, titleFont: { family: 'Vazirmatn' } }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,.06)' }, ticks: { color: 'rgba(243,240,230,.55)' } },
        y: { grid: { color: 'rgba(255,255,255,.06)' }, ticks: { color: 'rgba(243,240,230,.75)', font: { family: 'Vazirmatn', size: 11 } } }
      }
    }
  });
}

function platformLbl(p) {
  return { instagram:'اینستاگرام', telegram:'تلگرام', youtube:'یوتیوب', twitter:'توییتر', tiktok:'تیک‌تاک', video:'ویدیویی', site:'بنر سایت', sms:'پیامک', search:'جستجو', other:'سایر' }[p] || p || '—';
}

// نگاشت پلتفرم کانال‌های لیگ ۲۴ (source در js/data.js) برای نمایش بج کنار نام کانال
const LIGA24_CHANNEL_PLATFORM = {
  direct:'other', google:'search', khabaronline:'site', zoomit:'site', asanpardakht:'site',
  asriran:'site', asanpardakht_sms:'sms', exiraz_sms24:'sms', exiraz_24_iran_belg:'sms',
  exiraz_24_reminder:'sms', exiraz_24_reminder1:'sms', exiraz_24_sms_iran_new1stmatch:'sms',
  exiraz_24_1stretention:'sms', exiraz_24_gardananade2:'sms', exiraz_24_iran_egypt:'sms',
  l24sabavision:'video', l24jaryan:'other', bale_bazu24:'other', l24bale:'other',
  l24agahsazan:'other', l24instagram:'instagram', l24chavosh:'other', l24telegram:'telegram',
  l24aparat:'video', instagram:'instagram', telegram:'telegram', facebook:'other',
  chatgpt:'other', yahoo:'search', bing:'search', linkedin:'other', twitter:'other',
  duckduckgo:'search', yeklist:'other',
};
function postTypeLbl(t) {
  return { post:'پست', story:'استوری', reel:'ریل', video:'ویدیو', multi:'چند رسانه' }[t] || t || 'پست';
}

// ============ Render: Compare ============
async function renderCompare() {
  const ctr = $id('compare-content');
  if (state.campaigns.length < 2) {
    ctr.innerHTML = '<p class="empty-row">برای مقایسه به حداقل ۲ کمپین نیاز دارید.</p>';
    return;
  }

  ctr.innerHTML = '<p class="empty-row">در حال دریافت اطلاعات مقایسه…</p>';
  let channels, influencers;
  try {
    [channels, influencers] = await Promise.all([
      sb('/rest/v1/campaign_channels?select=*'),
      sb('/rest/v1/campaign_influencers?select=*'),
      loadAllKpis(),
    ]);
  } catch (err) {
    console.error(err);
    ctr.innerHTML = '<p class="empty-row">دریافت اطلاعات مقایسه ناموفق بود؛ دوباره این تب را باز کنید.</p>';
    return;
  }
  const totals = {};
  state.campaigns.forEach(c => {
    const seeded = c.id === liga24Id;
    const ch = seeded ? buildLiga24Channels(c.id) : (channels || []).filter(r => r.campaign_id === c.id);
    const inf = (influencers || []).filter(r => r.campaign_id === c.id);
    // The reach-pages channel already contains the totals of its detail rows.
    const hasReachTotal = ch.some(r => r.source === 'reach_pages');
    const counted = inf.filter(r => !(hasReachTotal && isReachPage(r)));
    const sum = (rows, key) => rows.reduce((n, r) => n + (Number(r[key]) || 0), 0);
    totals[c.id] = {
      spend: ch.length || counted.length ? sum(ch, 'spend_toman') + sum(counted, 'spend_toman') : null,
      // Legacy channel page_views holds media displays, except Liga24's web analytics.
      impressions: (seeded ? 0 : sum(ch.filter(r => r.platform !== 'sms'), 'page_views')) + sum(counted, 'impressions'),
      clicks: sum(ch, 'clicks') + sum(counted, 'link_clicks'),
      reachPages: inf.filter(isReachPage).length,
      influencers: inf.filter(r => !isReachPage(r)).length,
    };
  });

  const mediaKeys = [
    { key:'spend', label:'هزینه ثبت‌شده (تومان)', zero:true },
    { key:'impressions', label:'نمایش رسانه‌ای گزارش‌شده' },
    { key:'clicks', label:'کلیک گزارش‌شده' },
    { key:'reachPages', label:'تعداد ریچ‌پیج‌های ثبت‌شده' },
    { key:'influencers', label:'تعداد اینفلوئنسرهای ثبت‌شده' },
  ];
  const kpiKeys = [
    { key:'signups',      label:'ثبت‌نام اکسیراز' },
    { key:'site_signups', label:'ثبت‌نام سایت' },
    { key:'total_preds',  label:'پیش‌بینی' },
    { key:'visits',       label:'بازدید' },
    { key:'sessions',     label:'نشست' },
    { key:'page_views',   label:'صفحه‌بازدید' },
    { key:'events',       label:'رویداد' },
  ];

  const header = `<tr><th>متریک</th>${state.campaigns.map(c => `<th>${c.name}</th>`).join('')}</tr>`;
  const mediaRows = mediaKeys.map(kd => `<tr><td class="td-label">${kd.label}</td>${state.campaigns.map(c => {
    const value = totals[c.id][kd.key];
    return `<td>${value != null && (value > 0 || kd.zero) ? fmt(value) : '—'}</td>`;
  }).join('')}</tr>`).join('');
  const rows = kpiKeys.map(kd => {
    const vals = state.campaigns.map(c => {
      const k = state.allKpis[c.id] || {};
      return `<td>${Number(k[kd.key]) > 0 ? fmt(k[kd.key]) : '—'}</td>`;
    }).join('');
    return `<tr><td class="td-label">${kd.label}</td>${vals}</tr>`;
  }).join('');

  ctr.innerHTML = `<div class="table-wrap"><table class="data-table"><thead>${header}</thead><tbody>${mediaRows}${rows}</tbody></table></div><p class="empty-row">— یعنی داده تأییدشده موجود نیست. هزینه و عملکرد فقط شامل اطلاعات ثبت‌شده است؛ تعداد ارسال پیامک، نمایش رسانه‌ای محسوب نمی‌شود. جمع ریچ‌پیج‌ها و جزئیات آن‌ها دوبار محاسبه نمی‌شود.</p>`;
}

// ============ Render: Game Stats ============
let gameChart = null;
function renderGameStats() {
  const g = state.gameStats || {};
  const defs = [
    { icon:'👥', label:'تعداد کاربران',        key:'total_users' },
    { icon:'🔗', label:'مجموع ریفرها',          key:'total_referrers' },
    { icon:'🎟', label:'کاربران دارای بلیط',    key:'users_with_ticket' },
    { icon:'🚫', label:'کاربران بدون بلیط',     key:'users_without_ticket' },
    { icon:'🏆', label:'حداکثر بلیط یک کاربر',  key:'max_tickets_per_user' },
    { icon:'🎫', label:'کل بلیط‌ها',             key:'total_tickets' },
    { icon:'🔥', label:'بلیط‌های استریک',       key:'streak_tickets' },
    { icon:'🤝', label:'بلیط‌های معرفی',        key:'referral_tickets' },
  ];
  $id('game-cards').innerHTML = defs.map(d => `
    <div class="kpi-card">
      <div class="kpi-icon">${d.icon}</div>
      <div class="kpi-val">${fmt(g[d.key] || 0)}</div>
      <div class="kpi-lbl">${d.label}</div>
    </div>
  `).join('');

  const breakdown = [
    { label:'تیکت قرعه‌کشی',       value: g.raffle_tickets          || 0 },
    { label:'جایزه معرفی دوستان',  value: g.referral_reward_tickets || 0 },
    { label:'جایزه استریک ۳ روزه', value: g.streak3day_tickets      || 0 },
    { label:'تیکت طلایی',          value: g.golden_tickets          || 0 },
    { label:'تیکت اینستاگرام',     value: g.instagram_tickets       || 0 },
  ];
  const canvas = $id('game-chart');
  if (!canvas || !window.Chart) return;
  if (gameChart) { gameChart.destroy(); gameChart = null; }
  if (!breakdown.some(b => b.value > 0)) return;
  gameChart = new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels: breakdown.map(b => b.label),
      datasets: [{ data: breakdown.map(b => b.value), backgroundColor: palette.map(c => c + 'cc') }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { color: 'rgba(243,240,230,.7)', font: { family: 'Vazirmatn' } } },
        tooltip: { rtl: true, bodyFont: { family: 'Vazirmatn' }, titleFont: { family: 'Vazirmatn' } }
      }
    }
  });
}

window.openModalGame = function() {
  if (!state.active) return;
  const g = state.gameStats || {};
  ['total_users','total_referrers','users_with_ticket','users_without_ticket','max_tickets_per_user',
   'total_tickets','streak_tickets','referral_tickets','raffle_tickets','referral_reward_tickets',
   'streak3day_tickets','golden_tickets','instagram_tickets']
    .forEach(f => { const el = $id('g-'+f); if (el) el.value = g[f] || ''; });
  openModal('modal-game');
};

async function onSubmitGame(e) {
  e.preventDefault();
  if (!state.active) return;
  const d = {};
  ['total_users','total_referrers','users_with_ticket','users_without_ticket','max_tickets_per_user',
   'total_tickets','streak_tickets','referral_tickets','raffle_tickets','referral_reward_tickets',
   'streak3day_tickets','golden_tickets','instagram_tickets']
    .forEach(f => { const el = $id('g-'+f); if (el) d[f] = parseInt(el.value) || 0; });
  try {
    loading(true);
    await upsertGameStats(state.active.id, d);
    renderGameStats();
    closeModal();
    notif('آمار بازی به‌روز شد');
  } catch(e) { notif(e.message, 'error'); }
  finally { loading(false); }
}

// ============ Selector ============
function updateSelector() {
  const sel = $id('campaign-selector');
  const cur = state.active ? state.active.id : '';
  sel.innerHTML = '<option value="">— انتخاب کمپین —</option>' +
    '<option value="expo-1405-part1">نمایشگاه – پارت اول (آذر ۱۴۰۵)</option>' +
    state.campaigns.map(c => `<option value="${c.id}"${c.id === cur ? ' selected' : ''}>${c.name}</option>`).join('');
}

// ============ Modals ============
function openModal(id) {
  $id('modal-overlay').classList.add('active');
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
  $id(id).classList.add('active');
}
function closeModal() {
  $id('modal-overlay').classList.remove('active');
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
}
window.closeModal = closeModal;

window.openModalCampaign = function() { $id('form-campaign').reset(); openModal('modal-campaign'); };
window.openModalKpis = function() {
  if (!state.active) return;
  const k = state.kpis || {};
  ['signups','site_signups','total_preds','visits','active_users','sessions','page_views','events']
    .forEach(f => { const el = $id('k-'+f); if(el) el.value = k[f] || ''; });
  openModal('modal-kpis');
};
window.openModalChannel = function() {
  $id('form-channel').reset();
  const routine = state.active && state.active.slug === 'monthly-ops';
  $id('ch-start').required = !!routine;
  if (routine) $id('ch-start').value = new Intl.DateTimeFormat('en-CA', { timeZone:'Asia/Tehran', year:'numeric', month:'2-digit', day:'2-digit' }).format(new Date());
  openModal('modal-channel');
};
window.openModalInfluencer = function() { $id('form-influencer').reset(); $id('inf-category').value = state.tab === 'reach-pages' ? 'reach-page' : 'influencer'; openModal('modal-influencer'); };

// ============ Delete handlers ============
window.delChannel = async function(id) {
  if (!confirm('این کانال حذف شود؟')) return;
  try {
    await deleteChannelById(id);
    state.channels = state.channels.filter(c => c.id !== id);
    renderChannelTable();
    notif('کانال حذف شد');
  } catch(e) { notif(e.message, 'error'); }
};

window.delInfluencer = async function(id) {
  const reachPage = isReachPage(state.influencers.find(i => i.id === id) || {});
  if (!confirm(reachPage ? 'این ریچ‌پیج حذف شود؟' : 'این اینفلوئنسر حذف شود؟')) return;
  try {
    await deleteInfluencerById(id);
    state.influencers = state.influencers.filter(i => i.id !== id);
    renderInfluencerTable();
    notif(reachPage ? 'ریچ‌پیج حذف شد' : 'اینفلوئنسر حذف شد');
  } catch(e) { notif(e.message, 'error'); }
};

// ============ Sort ============
window.sortCh = function(col) {
  state.chSort.dir = state.chSort.col === col ? state.chSort.dir * -1 : -1;
  state.chSort.col = col;
  renderChannelTable();
};
window.sortInf = function(col) {
  state.infSort.dir = state.infSort.col === col ? state.infSort.dir * -1 : -1;
  state.infSort.col = col;
  renderInfluencerTable();
};

// ============ Form Submissions ============
async function onSubmitCampaign(e) {
  e.preventDefault();
  const name = $id('ci-name').value.trim();
  if (!name) return;
  const slug = name.toLowerCase().replace(/[^a-z0-9؀-ۿ\s]/g,'').replace(/\s+/g,'-') + '-' + Date.now();
  try {
    loading(true);
    const camp = await createCampaign({
      name,
      slug,
      start_date: $id('ci-start').value || null,
      end_date:   $id('ci-end').value   || null,
      budget:     parseInt($id('ci-budget').value) || 0,
      description: $id('ci-desc').value.trim()
    });
    state.campaigns.push(camp);
    updateSelector();
    renderList();
    closeModal();
    notif('کمپین اضافه شد');
  } catch(e) { notif(e.message, 'error'); }
  finally { loading(false); }
}

async function onSubmitKpis(e) {
  e.preventDefault();
  if (!state.active) return;
  const d = {};
  ['signups','site_signups','total_preds','visits','active_users','sessions','page_views','events']
    .forEach(f => { const el = $id('k-'+f); if(el) d[f] = parseInt(el.value) || 0; });
  try {
    loading(true);
    await upsertKpis(state.active.id, d);
    renderKpiCards();
    closeModal();
    notif('KPI‌ها به‌روز شدند');
  } catch(e) { notif(e.message, 'error'); }
  finally { loading(false); }
}

async function onSubmitChannel(e) {
  e.preventDefault();
  if (!state.active) return;
  const label = $id('ch-label').value.trim();
  if (!label) return;
  const d = {
    source:        $id('ch-source').value.trim()  || label.toLowerCase().replace(/\s/g,'-'),
    label,
    platform:      $id('ch-platform').value,
    sessions:      parseInt($id('ch-sessions').value)  || 0,
    page_views:    parseInt($id('ch-pageviews').value) || 0,
    events:        parseInt($id('ch-events').value)    || 0,
    user_sessions: parseInt($id('ch-users').value)     || 0,
    clicks:        parseInt($id('ch-clicks').value)    || 0,
    members:       parseInt($id('ch-members').value)   || 0,
    signups:       parseInt($id('ch-signups').value)   || 0,
    purchases:     parseInt($id('ch-purchases').value) || 0,
    basket:        parseInt($id('ch-basket').value)    || 0,
    spend_toman:   parseInt($id('ch-spend').value)     || 0,
    start_date:    $id('ch-start').value || null,
    end_date:      $id('ch-end').value   || null,
  };
  try {
    loading(true);
    await createChannels(state.active.id, [d]);
    await loadChannels(state.active.id);
    renderChannelTable();
    closeModal();
    notif('کانال اضافه شد');
  } catch(e) { notif(e.message, 'error'); }
  finally { loading(false); }
}

async function onSubmitInfluencer(e) {
  e.preventDefault();
  if (!state.active) return;
  const name = $id('inf-name').value.trim();
  if (!name) return;
  const d = {
    name,
    platform:     $id('inf-platform').value,
    handle:       $id('inf-handle').value.trim().replace(/^@/,''),
    post_type:    $id('inf-posttype').value,
    impressions:  parseInt($id('inf-impressions').value)  || 0,
    reach:        parseInt($id('inf-reach').value)        || 0,
    story_views:  parseInt($id('inf-storyviews').value)   || 0,
    link_clicks:  parseInt($id('inf-linkclicks').value)   || 0,
    utm_sessions: parseInt($id('inf-utmsessions').value)  || 0,
    utm_signups:  parseInt($id('inf-utmsignups').value)   || 0,
    purchases:    parseInt($id('inf-purchases').value)    || 0,
    basket:       parseInt($id('inf-basket').value)       || 0,
    spend_toman:  parseInt($id('inf-spend').value)        || 0,
    notes:        ($id('inf-category').value === 'reach-page' ? '[category:reach-page]\n' : '') + $id('inf-notes').value.trim()
  };
  try {
    loading(true);
    await createInfluencer(state.active.id, d);
    await loadInfluencers(state.active.id);
    renderInfluencerTable();
    closeModal();
    switchTab($id('inf-category').value === 'reach-page' ? 'reach-pages' : 'influencers');
    notif('اطلاعات اضافه شد');
  } catch(e) { notif(e.message, 'error'); }
  finally { loading(false); }
}

// ============ Loading / Notification ============
function loading(on) {
  $id('loading-bar').style.display = on ? '' : 'none';
}

window.backToList = function() {
  state.active = null;
  $id('campaign-selector').value = '';
  showView('list');
};

function notif(msg, type = 'success') {
  const el = $id('notif-bar');
  el.textContent = msg;
  el.className = 'notif-bar ' + type;
  el.style.display = '';
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.display = 'none'; }, 3200);
}

// ============ Init ============
async function init() {
  // Auth
  const gate = $id('password-gate');
  function hidGate() {
    gate.style.transition = 'opacity .4s';
    gate.style.opacity = '0';
    setTimeout(() => { gate.style.display = 'none'; }, 420);
  }
  if (localStorage.getItem('l24_auth') === '1') hidGate();

  window.checkPassword = function() {
    const v = $id('pwd-input').value;
    if (v === 'ExiR@z_L24##') {
      localStorage.setItem('l24_auth', '1');
      hidGate();
    } else {
      const err = $id('pwd-error');
      err.textContent = 'رمز اشتباه است';
      err.classList.remove('shake'); void err.offsetWidth; err.classList.add('shake');
      $id('pwd-input').value = '';
      $id('pwd-input').focus();
    }
  };
  $id('pwd-input').addEventListener('keydown', e => { if (e.key === 'Enter') window.checkPassword(); });

  // Load data
  try {
    loading(true);
    await loadCampaigns();
    await maybeSeedLiga24();
    if (state.campaigns.length === 0) await loadCampaigns();

    await loadAllKpis();
    updateSelector();
    renderList();

  } catch(err) {
    updateSelector();
    console.error(err);
    const isSetup = err.message.includes('404') || err.message.includes('42P01') || err.message.includes('relation');
    const msg = isSetup
      ? 'جداول پایگاه داده یافت نشد — لطفاً ابتدا فایل supabase_setup.sql را در Supabase SQL Editor اجرا کنید'
      : 'خطا: ' + err.message;
    showView('list');
    $id('campaign-grid').innerHTML = `<div class="empty-state"><p style="color:#e23744">⚠️ ${msg}</p></div>`;
  } finally {
    loading(false);
  }

  // Selector
  $id('campaign-selector').addEventListener('change', e => {
    if (e.target.value) selectCampaign(e.target.value);
    else { state.active = null; renderList(); }
  });

  // Overlay close
  $id('modal-overlay').addEventListener('click', closeModal);

  // Forms
  $id('form-campaign').addEventListener('submit', onSubmitCampaign);
  $id('form-kpis').addEventListener('submit', onSubmitKpis);
  $id('form-channel').addEventListener('submit', onSubmitChannel);
  $id('form-influencer').addEventListener('submit', onSubmitInfluencer);
  $id('form-game').addEventListener('submit', onSubmitGame);

  // Tabs
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.addEventListener('click', () => switchTab(b.dataset.tab));
  });
}

document.addEventListener('DOMContentLoaded', init);
