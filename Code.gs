// The Sports Transceiver: serves the radio page and keeps its sports station log in a Google Sheet.
//
// Setup: open the Google Sheet you want as the station log, choose Extensions > Apps Script,
// paste this file into Code.gs, add an HTML file named Index with the radio page, then
// Deploy > New deployment > Web app (Execute as: Me, Who has access: Only myself).
// If the script isn't attached to a sheet, it makes a new "Sports Transceiver station log" on first run.

const TAB = 'Stations';
const HEAD = ['Name', 'Stream URL', 'Band', 'Dial kHz', 'Discovered', 'Notes', 'Country', 'Genre', 'Country code'];

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('The Sports Transceiver')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// The sheet: the one this script is attached to, or one it made earlier, or a new one.
function sheet_() {
  const props = PropertiesService.getScriptProperties();
  let ss = null;
  const id = props.getProperty('SHEET_ID');
  if (id) { try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; } }
  if (!ss) ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    ss = SpreadsheetApp.create('Sports Transceiver station log');
    ss.getSheets()[0].setName(TAB);
  }
  props.setProperty('SHEET_ID', ss.getId());
  const sh = ss.getSheetByName(TAB) || ss.getSheets()[0];
  const top = sh.getRange(1, 1, 1, HEAD.length).getDisplayValues()[0];
  if (top.some((v, i) => !v)) sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD.map((h, i) => top[i] || h)]);
  return sh;
}

function norm_(u) {
  return String(u || '').trim().replace(/\/+$/, '').toLowerCase();
}

// Keeps typed text from being read as a formula by Sheets.
function safe_(v) {
  const s = String(v == null ? '' : v).slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function listStations() {
  const rows = sheet_().getDataRange().getDisplayValues().slice(1);
  return rows.filter(r => r[1]).map(r => ({
    name: r[0], url: r[1], band: r[2] || 'SW', khz: Number(r[3]) || 0,
    discovered: r[4], notes: r[5] || '', country: r[6] || '', genre: r[7] || '', code: r[8] || ''
  }));
}

function addStation(st) {
  if (!st || !/^https?:\/\//i.test(String(st.url || ''))) throw new Error('Not a web address');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const have = listStations();
    if (!have.some(s => norm_(s.url) === norm_(st.url))) {
      const day = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
      sheet_().appendRow([safe_(st.name || 'Unknown station'), safe_(st.url), safe_(st.band || 'SW'),
        Number(st.khz) || '', day, safe_(st.notes || 'Discovered on the dial'),
        safe_(st.country || ''), safe_(st.genre || ''), safe_(st.code || '')]);
    }
  } finally {
    lock.releaseLock();
  }
  return listStations();
}

function get_(u, asText) {
  try {
    const r = UrlFetchApp.fetch(u, { muteHttpExceptions: true, followRedirects: true,
      headers: { 'User-Agent': 'SportsTransceiver/1.0' }, validateHttpsCertificates: false });
    if (r.getResponseCode() !== 200) return null;
    const t = r.getContentText();
    return asText ? t : JSON.parse(t);
  } catch (e) { return null; }
}

// Turns a .pls / .m3u / .asx playlist address into the stream address inside it.
function resolvePlaylist(url) {
  if (!/^https?:\/\//i.test(String(url))) return url;
  const text = get_(url, true) || '';
  const m = text.match(/File\d+\s*=\s*(https?:\/\/\S+)/i) ||
            text.match(/href\s*=\s*"(https?:\/\/[^"]+)"/i) ||
            text.match(/^(https?:\/\/\S+)/m);
  return m ? m[1].trim() : url;
}

// Finds the country a stream comes from. First asks the free Radio Browser directory;
// failing that, looks up where the stream's server sits (a guess: servers can be abroad).
function lookupCountry(url, name) {
  const rb = 'https://all.api.radio-browser.info/json/stations/';
  let hits = get_(rb + 'byurl?url=' + encodeURIComponent(url));
  if ((!hits || !hits.length) && name) hits = get_(rb + 'byname/' + encodeURIComponent(name) + '?limit=5');
  const hit = (hits || []).find(h => h.country);
  if (hit) return { country: hit.country, code: hit.countrycode || '', genre: hit.tags || '', source: 'Radio Browser' };
  const host = (String(url).match(/^https?:\/\/([^\/:?#]+)/i) || [])[1];
  if (!host) return { country: '', source: '' };
  const dns = get_('https://dns.google/resolve?name=' + encodeURIComponent(host) + '&type=A');
  const ip = dns && dns.Answer && (dns.Answer.find(a => a.type === 1) || {}).data;
  const geo = ip && get_('https://ipwho.is/' + ip);
  if (geo && geo.success && geo.country) return { country: geo.country, code: geo.country_code || '', source: 'server location' };
  return { country: '', source: '' };
}

// What the station says about itself: name, genre and the title now playing.
// Apps Script can't read the ICY tags inside an endless audio stream (it waits for the
// whole download), so this asks the stream server's own status pages instead:
// Icecast's status-json.xsl, then Shoutcast's stats and 7.html, then Radio Browser tags.
function streamInfo(url) {
  const m = String(url).match(/^(https?:\/\/[^\/?#]+)(\/[^?#]*)?/i);
  if (!m) return {};
  const base = m[1], mount = (m[2] || '/').replace(/\/+$/, '') || '/';
  const ice = get_(base + '/status-json.xsl');
  if (ice && ice.icestats) {
    let src = ice.icestats.source || [];
    if (!Array.isArray(src)) src = [src];
    const s = src.find(x => String(x.listenurl || '').replace(/\/+$/, '').endsWith(mount)) || src[0];
    if (s) return { name: s.server_name || '', genre: s.genre || '', description: s.server_description || '', title: s.title || (s.artist ? s.artist + ' - ' + (s.title || '') : ''), source: 'Icecast' };
  }
  const sc = get_(base + '/stats?sid=1&json=1');
  if (sc && (sc.songtitle || sc.servertitle)) return { name: sc.servertitle || '', genre: sc.servergenre || '', title: sc.songtitle || '', source: 'Shoutcast' };
  const seven = get_(base + '/7.html', true);
  if (seven) {
    const body = seven.replace(/<[^>]+>/g, '').split(',');
    if (body.length >= 7) return { title: body.slice(6).join(',').trim(), source: 'Shoutcast' };
  }
  const rb = get_('https://all.api.radio-browser.info/json/stations/byurl?url=' + encodeURIComponent(url));
  const h = (rb || [])[0];
  if (h) return { name: h.name || '', genre: h.tags || '', source: 'Radio Browser' };
  return {};
}
