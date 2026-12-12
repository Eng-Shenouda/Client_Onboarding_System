const COLS = {"applications": ["application_id", "created_at", "updated_at", "merchant_id", "merchant_name", "channel", "attempt", "language", "consent_at", "consent_version", "document_type", "applicant_name_ar", "applicant_name_latin", "national_id_masked", "national_id_hash", "date_of_birth", "gender", "governorate", "address", "expiry_date", "phone", "email", "requested_amount", "ocr_min_confidence", "ocr_low_fields", "id_validation_errors", "face_similarity", "liveness_score", "challenge", "challenge_performed", "authenticity_score", "aml_status", "aml_match_score", "aml_matches", "watchlist_version", "bureau_score", "risk_score", "risk_band", "reason_codes", "decision", "priority", "credit_limit", "suggested_limit", "pre_aml_decision", "service_failures", "checks_json", "processing_ms", "activation_ms", "img_front_id", "img_back_id", "img_selfie_id", "img_challenge_id", "reviewer", "review_reason", "reviewed_at", "images_deleted", "pii_anonymized", "last_audit_hash"], "audit": ["event_id", "timestamp", "application_id", "actor", "actor_role", "event", "details", "prev_hash", "hash"], "aml_tasks": ["task_id", "application_id", "created_at", "status", "applicant_name_latin", "applicant_name_ar", "date_of_birth", "top_matches", "watchlist_version", "assigned_role", "resolved_by", "resolved_at", "justification"], "reports": ["report_date", "period", "total", "approved", "review", "aml_hold", "rejected", "more_info", "approval_rate", "review_rate", "straight_through_rate", "aml_screening_coverage", "avg_processing_ms", "p90_processing_ms", "median_activation_ms", "p90_activation_ms", "top_reasons"], "config": ["key", "value", "description"], "merchants": ["merchant_id", "merchant_name", "telegram_chat_id", "email", "active"], "users": ["token", "name", "role", "active"], "watchlist": ["entry_id", "name_en", "name_ar", "list_type", "source", "dob", "list_version"], "chat_log": ["timestamp", "session_id", "page", "role", "language", "question", "answer", "status_lookup", "ai_failed", "latency_ms"]};
// ===== OnboardX shared helpers (injected into every Code node by the build) =====
const CFG_DEFAULTS = {
  max_capture_attempts: 3, ocr_conf_min: 0.85,
  face_match_approve: 0.80, face_match_review: 0.60,
  liveness_min: 0.75, authenticity_min: 0.75, aml_possible_match: 0.85,
  min_age: 21, max_age: 65,
  auto_approve_max_risk: 30, high_priority_risk: 70,
  band_A_max_risk: 10, band_B_max_risk: 20,
  limit_band_A: 30000, limit_band_B: 15000, limit_band_C: 5000,
  bureau_min_score: 550, currency: 'EGP',
  retention_days_images: 30, retention_days_pii_declined: 90, retention_years_kyc: 5,
  gemini_model: 'gemini-3.8-flash', consent_version: 'v1.0', watchlist_version: 'sample-2026-11',
  admin_chat_id: '', reviewer_chat_id: '', compliance_chat_id: '', ops_chat_id: '',
  public_base_url: '', review_sla_minutes: 30
};
const CFG_STRING_KEYS = /(_chat_id|_url|_model|_version|currency)$/;

function loadConfig(items) {
  const c = { ...CFG_DEFAULTS };
  for (const it of (items || [])) {
    const k = String((it.json || {}).key || '').trim();
    if (!k) continue;
    let v = it.json.value;
    if (v === undefined || v === null || String(v).trim() === '') continue;
    v = String(v).trim();
    c[k] = (!CFG_STRING_KEYS.test(k) && !isNaN(Number(v))) ? Number(v) : v;
  }
  return c;
}

function rowsOf(nodeName) {
  try { return $(nodeName).all().map(i => i.json).filter(r => r && Object.keys(r).length && (r.application_id || r.key || r.token || r.merchant_id || r.entry_id || r.event_id)); }
  catch (e) { return []; }
}

function nowIso() { return new Date().toISOString(); }
function uid(prefix) {
  const d = new Date();
  const ymd = d.toISOString().slice(0, 10).replace(/-/g, '');
  return `${prefix}-${ymd}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}
function toNum(v, d = 0) { const n = Number(v); return isNaN(n) ? d : n; }
function parseJson(v, d) { if (v && typeof v === 'object') return v; try { return JSON.parse(v); } catch (e) { return d; } }

// ---- SHA-256 (pure JS, UTF-8 safe) : used for national-ID hashing + tamper-evident audit chain ----
function sha256(input) {
  const str = unescape(encodeURIComponent(String(input)));
  const rotr = (v, n) => (v >>> n) | (v << (32 - n));
  const K = [], H = [];
  let primeCounter = 0;
  const isComposite = {};
  for (let c = 2; primeCounter < 64; c++) {
    if (!isComposite[c]) {
      for (let i = c * c; i < 313; i += c) isComposite[i] = true;
      if (primeCounter < 8) H[primeCounter] = (Math.pow(c, 1 / 2) * 4294967296) | 0;
      K[primeCounter++] = (Math.pow(c, 1 / 3) * 4294967296) | 0;
    }
  }
  const bytes = [];
  for (let i = 0; i < str.length; i++) bytes.push(str.charCodeAt(i));
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while ((bytes.length % 64) !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 4294967296), lo = bitLen >>> 0;
  bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255, (lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
  const h = H.slice(0);
  for (let j = 0; j < bytes.length; j += 64) {
    const w = new Array(64);
    for (let i = 0; i < 16; i++) w[i] = (bytes[j + i * 4] << 24) | (bytes[j + i * 4 + 1] << 16) | (bytes[j + i * 4 + 2] << 8) | bytes[j + i * 4 + 3];
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + K[i] + w[i]) | 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const mj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + mj) | 0;
      hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
    h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
  }
  return h.map(x => ('00000000' + (x >>> 0).toString(16)).slice(-8)).join('');
}

// ---- masking (NFR-08) ----
function maskId(id) { id = String(id || ''); if (id.length < 6) return id ? '***' : ''; return id.slice(0, 1) + '*'.repeat(id.length - 5) + id.slice(-4); }
function maskPhone(p) { p = String(p || ''); return p.length > 4 ? '*'.repeat(p.length - 3) + p.slice(-3) : (p ? '***' : ''); }
function maskEmail(e) { e = String(e || ''); const [u, d] = e.split('@'); return d ? (u.slice(0, 1) + '***@' + d) : (e ? '***' : ''); }

// ---- audit chain (FR-26, NFR-08): every row hash = sha256(prev_hash | payload) ----
function auditPayload(r) { return [r.event_id, r.timestamp, r.application_id, r.actor, r.actor_role, r.event, r.details].join('|'); }
function buildAuditRows(applicationId, prevHash, events) {
  let prev = prevHash || 'GENESIS';
  const out = [];
  for (const e of events) {
    const r = {
      event_id: uid('EVT'), timestamp: e.timestamp || nowIso(), application_id: applicationId,
      actor: e.actor || 'system', actor_role: e.actor_role || 'system', event: e.event,
      details: typeof e.details === 'string' ? e.details : JSON.stringify(e.details || {}),
      prev_hash: prev
    };
    r.hash = sha256(prev + '|' + auditPayload(r));
    prev = r.hash;
    out.push(r);
  }
  return { rows: out, lastHash: prev };
}
function verifyChain(rows) {
  let prev = 'GENESIS', ok = true, brokenAt = null;
  for (const r of rows) {
    const expect = sha256(String(r.prev_hash) + '|' + auditPayload(r));
    if (String(r.prev_hash) !== prev || expect !== String(r.hash)) { ok = false; brokenAt = r.event_id; break; }
    prev = String(r.hash);
  }
  return { chain_valid: ok, broken_at: brokenAt, events: rows.length };
}

function pick(obj, cols) { const o = {}; for (const c of cols) { let v = obj[c]; if (v === undefined || v === null) v = ''; if (typeof v === 'object') v = JSON.stringify(v); o[c] = v; } return o; }

// ---- Gemini response parser (works for success + error outputs of the HTTP node) ----
function geminiJson(resp) {
  if (!resp) return { __error: 'no response' };
  if (resp.error) return { __error: (typeof resp.error === 'string' ? resp.error : JSON.stringify(resp.error)).slice(0, 300) };
  const t = (((resp.candidates || [])[0] || {}).content || {}).parts?.map(p => p.text || '').join('') || '';
  if (!t) return { __error: 'empty model output' };
  try { return JSON.parse(t.replace(/^```(json)?\s*/i, '').replace(/```\s*$/, '')); }
  catch (e) { const m = t.match(/\{[\s\S]*\}/); if (m) { try { return JSON.parse(m[0]); } catch (_) {} } return { __error: 'unparseable model output' }; }
}
function geminiUrl(cfg) { return `https://generativelanguage.googleapis.com/v1beta/models/${cfg.gemini_model}:generateContent`; }
function geminiReq(prompt, images) {
  const parts = [{ text: prompt }];
  for (const [label, b64] of images) { if (!b64) continue; parts.push({ text: label }); parts.push({ inline_data: { mime_type: 'image/jpeg', data: b64 } }); }
  return { contents: [{ role: 'user', parts }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } };
}

// ---- KPI report (FR-27 / US-14) ----
function computeReport(apps, sinceIso) {
  const rows = apps.filter(a => !sinceIso || String(a.created_at) >= sinceIso);
  const count = s => rows.filter(a => a.decision === s).length;
  const total = rows.length;
  const auto = rows.filter(a => a.decision === 'APPROVED' && !a.reviewer).length;
  const proc = rows.map(a => toNum(a.processing_ms, NaN)).filter(n => !isNaN(n) && n > 0).sort((a, b) => a - b);
  const act = rows.map(a => toNum(a.activation_ms, NaN)).filter(n => !isNaN(n) && n > 0).sort((a, b) => a - b);
  const pct = (arr, p) => arr.length ? arr[Math.min(arr.length - 1, Math.floor(p * arr.length))] : 0;
  const reasons = {};
  rows.forEach(a => String(a.reason_codes || '').split(',').map(x => x.trim()).filter(Boolean).forEach(r => reasons[r] = (reasons[r] || 0) + 1));
  const top = Object.entries(reasons).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `${k}:${v}`).join(', ');
  const screened = rows.filter(a => a.aml_status).length;
  const r2 = x => total ? Math.round(x / total * 1000) / 10 : 0;
  return {
    total, approved: count('APPROVED'), review: count('REVIEW'), aml_hold: count('AML_HOLD'),
    rejected: count('REJECTED'), more_info: count('MORE_INFO'),
    approval_rate: r2(count('APPROVED')), review_rate: r2(rows.filter(a => a.reviewer || ['REVIEW', 'AML_HOLD', 'MORE_INFO'].includes(a.decision)).length),
    straight_through_rate: r2(auto), aml_screening_coverage: r2(screened),
    avg_processing_ms: proc.length ? Math.round(proc.reduce((a, b) => a + b, 0) / proc.length) : 0,
    p90_processing_ms: pct(proc, 0.9), median_activation_ms: pct(act, 0.5), p90_activation_ms: pct(act, 0.9),
    top_reasons: top
  };
}
// ===== end helpers =====

// FR-22 queue, FR-23 approve/reject/more-info with mandatory reason, FR-24 role-based access, FR-20 config without code,
// FR-27 reports, US-13 tamper-evident audit view, UC-02 + UC-03 flows.
const req = $('Webhook: Admin API').first().json;
const body = req.body || {};
const cfg = loadConfig($('Read Config (Admin)').all());
const users = rowsOf('Read Users');
const merchants = rowsOf('Read Merchants (Admin)');
const apps = rowsOf('Read Applications (Admin)');
const auditAll = rowsOf('Read AuditLog');
const configRows = rowsOf('Read Config (Admin)');

const respond = (code, response) => [{ json: { effect: 'respond', http_code: code, response } }];
const _em = String(body.email || '').trim().toLowerCase();   // the website signs staff in with email + password; the "password" is the token column of the Users sheet
const user = users.find(u => String(u.token).trim() && String(u.token).trim() === String(body.token || '').trim() && String(u.active).toUpperCase() !== 'FALSE'
  && (!_em || String(u.email || '').trim().toLowerCase() === _em));
if (!user) return respond(401, { ok: false, error: 'INVALID_TOKEN' });
const role = String(user.role).trim();
const PERMS = {
  whoami: ['analyst', 'risk_manager', 'compliance', 'admin', 'ops'],
  list_cases: ['analyst', 'risk_manager', 'compliance', 'admin'],
  get_case: ['analyst', 'risk_manager', 'compliance', 'admin'],
  decide: ['analyst', 'compliance', 'admin'],
  get_audit: ['compliance', 'risk_manager', 'admin'],
  get_report: ['risk_manager', 'ops', 'admin'],
  get_config: ['risk_manager', 'admin'],
  update_config: ['risk_manager', 'admin']
};
const action = String(body.action || 'whoami');
if (!PERMS[action]) return respond(400, { ok: false, error: 'UNKNOWN_ACTION' });
if (!PERMS[action].includes(role)) return respond(403, { ok: false, error: 'FORBIDDEN', role, action });
const me = { name: user.name, role, can: Object.keys(PERMS).filter(a => PERMS[a].includes(role)) };

// which statuses each role works on
const QUEUES = { analyst: ['REVIEW', 'MORE_INFO'], compliance: ['AML_HOLD'], risk_manager: ['REVIEW', 'AML_HOLD', 'MORE_INFO', 'APPROVED', 'REJECTED'], admin: ['REVIEW', 'AML_HOLD', 'MORE_INFO', 'APPROVED', 'REJECTED'] };
const thumb = id => id ? `https://drive.google.com/thumbnail?id=${id}&sz=w600` : '';
const view = id => id ? `https://drive.google.com/file/d/${id}/view` : '';
const summary = a => ({ application_id: a.application_id, created_at: a.created_at, merchant_name: a.merchant_name, applicant_name_latin: a.applicant_name_latin,
  applicant_name_ar: a.applicant_name_ar, decision: a.decision, priority: a.priority, risk_score: a.risk_score, risk_band: a.risk_band,
  reason_codes: a.reason_codes, suggested_limit: a.suggested_limit, credit_limit: a.credit_limit, aml_status: a.aml_status, reviewer: a.reviewer });

if (action === 'whoami') return respond(200, { ok: true, me });

if (action === 'list_cases') {
  const statuses = QUEUES[role] || [];
  const filter = body.status ? [String(body.status)] : statuses;
  const list = apps.filter(a => filter.includes(a.decision) && statuses.includes(a.decision))
    .sort((x, y) => (y.priority === 'HIGH') - (x.priority === 'HIGH') || String(x.created_at).localeCompare(String(y.created_at)))
    .slice(0, 300).map(summary);
  return respond(200, { ok: true, me, cases: list });
}

const appAudit = id => auditAll.filter(e => e.application_id === id).sort((a, b) => toNum(a.row_number) - toNum(b.row_number));

if (action === 'get_case') {
  const a = apps.find(x => x.application_id === body.application_id);
  if (!a || !(QUEUES[role] || []).includes(a.decision)) return respond(404, { ok: false, error: 'NOT_FOUND' });
  const ev = appAudit(a.application_id);
  const { row_number, national_id_hash, last_audit_hash, ...pub } = a;
  return respond(200, { ok: true, me, case: { ...pub, aml_matches: parseJson(a.aml_matches, []), checks: parseJson(a.checks_json, {}),
    images: ['front', 'back', 'selfie', 'challenge'].map(k => ({ kind: k, thumb: thumb(a['img_' + k + '_id']), url: view(a['img_' + k + '_id']) })).filter(i => i.url) },
    audit: ev.map(({ row_number, ...e }) => e), integrity: verifyChain(ev) });
}

if (action === 'get_audit') {
  const ids = [...new Set(auditAll.map(e => e.application_id))];
  let broken = ids.map(id => ({ id, ...verifyChain(appAudit(id)) })).filter(x => !x.chain_valid);
  const last = auditAll.slice(-200).reverse().map(({ row_number, ...e }) => e);
  return respond(200, { ok: true, me, applications: ids.length, events: auditAll.length, broken_chains: broken, latest: last });
}

if (action === 'get_report') {
  const days = Math.max(1, Math.min(365, toNum(body.days, 30)));
  const since = new Date(Date.now() - days * 864e5).toISOString();
  return respond(200, { ok: true, me, days, report: computeReport(apps, since), all_time: computeReport(apps, null) });
}

if (action === 'get_config') {
  return respond(200, { ok: true, me, config: configRows.map(r => ({ key: r.key, value: r.value, description: r.description || '' })) });
}

if (action === 'update_config') {
  const updates = body.updates && typeof body.updates === 'object' ? body.updates : {};
  const PROTECTED = ['public_base_url', 'gemini_model'];   // admin-only keys
  const rows = [], changes = [];
  for (const [k, v] of Object.entries(updates)) {
    if (!/^[a-z0-9_]{2,60}$/.test(k)) continue;
    if (PROTECTED.includes(k) && role !== 'admin') continue;
    const old = configRows.find(r => r.key === k);
    if (old && String(old.value) === String(v)) continue;
    rows.push({ key: k, value: String(v), description: old?.description || '' });
    changes.push({ key: k, from: old ? String(old.value) : null, to: String(v) });
  }
  if (!changes.length) return respond(400, { ok: false, error: 'NO_VALID_CHANGES' });
  const { rows: audit } = buildAuditRows('CONFIG', 'GENESIS', [{ event: 'CONFIG_CHANGED', actor: user.name, actor_role: role, details: { changes, reason: String(body.reason || '') } }]);
  return [{ json: { effect: 'config', config_rows: rows, audit_rows: audit.map(r => pick(r, COLS.audit)), http_code: 200, response: { ok: true, changed: changes } } }];
}

// ---------- decide ----------
const a = apps.find(x => x.application_id === body.application_id);
if (!a) return respond(404, { ok: false, error: 'NOT_FOUND' });
const act = String(body.decision || '');
const reason = String(body.reason || '').trim();
if (reason.length < 5) return respond(400, { ok: false, error: 'REASON_REQUIRED' });              // FR-23
const ALLOWED = {
  approve: { roles: ['analyst', 'admin'], from: ['REVIEW', 'MORE_INFO'] },
  reject: { roles: ['analyst', 'admin'], from: ['REVIEW', 'MORE_INFO'] },
  more_info: { roles: ['analyst', 'admin'], from: ['REVIEW'] },
  aml_false_positive: { roles: ['compliance', 'admin'], from: ['AML_HOLD'] },
  aml_confirmed: { roles: ['compliance', 'admin'], from: ['AML_HOLD'] }
};
const rule = ALLOWED[act];
if (!rule) return respond(400, { ok: false, error: 'UNKNOWN_DECISION' });
if (!rule.roles.includes(role)) return respond(403, { ok: false, error: 'FORBIDDEN_DECISION', role });
if (!rule.from.includes(a.decision)) return respond(409, { ok: false, error: 'INVALID_STATE', current: a.decision });

let newDecision = a.decision, limit = toNum(a.credit_limit, 0), amlStatus = a.aml_status, taskStatus = '';
const maxLimit = Math.max(cfg.limit_band_A, cfg.limit_band_B, cfg.limit_band_C);
if (act === 'approve') { newDecision = 'APPROVED'; limit = Math.min(maxLimit, Math.max(0, toNum(body.credit_limit, toNum(a.suggested_limit, cfg.limit_band_C)))); }
if (act === 'reject') { newDecision = 'REJECTED'; limit = 0; }
if (act === 'more_info') { newDecision = 'MORE_INFO'; }
if (act === 'aml_false_positive') {
  amlStatus = 'FALSE_POSITIVE'; taskStatus = 'FALSE_POSITIVE';
  newDecision = a.pre_aml_decision === 'APPROVED' ? 'APPROVED' : 'REVIEW';       // decision engine continues (UC-03)
  limit = newDecision === 'APPROVED' ? toNum(a.suggested_limit, cfg.limit_band_C) : 0;
}
if (act === 'aml_confirmed') { amlStatus = 'CONFIRMED_MATCH'; taskStatus = 'CONFIRMED'; newDecision = 'REJECTED'; limit = 0; }

const events = [{ event: 'HUMAN_DECISION', actor: user.name, actor_role: role, details: { action: act, from: a.decision, to: newDecision, credit_limit: limit, reason } }];
if (taskStatus) events.push({ event: 'AML_TASK_RESOLVED', actor: user.name, actor_role: role, details: { status: taskStatus, justification: reason } });
events.push({ event: 'NOTIFICATIONS_QUEUED', details: { applicant: !!a.email, merchant: true } });
const { rows: audit, lastHash } = buildAuditRows(a.application_id, a.last_audit_hash || 'GENESIS', events);

const appRow = { application_id: a.application_id, updated_at: nowIso(), decision: newDecision, credit_limit: limit, aml_status: amlStatus,
  priority: ['APPROVED', 'REJECTED'].includes(newDecision) ? '' : a.priority,
  reviewer: `${user.name} (${role})`, review_reason: reason, reviewed_at: nowIso(), last_audit_hash: lastHash };
const task = taskStatus ? { task_id: 'AML-' + a.application_id, application_id: a.application_id, status: taskStatus, resolved_by: user.name, resolved_at: nowIso(), justification: reason } : null;

// notifications (applicant gets a short message with the exact next step - NFR-14; confirmed AML match is not disclosed)
const base = String(cfg.public_base_url || '').replace(/\/$/, '');
const ar = a.language !== 'en';
const amount = `${Number(limit).toLocaleString()} ${cfg.currency}`;
const notes = [];
const merchant = merchants.find(m => m.merchant_id === a.merchant_id);
let txt = null;
if (newDecision === 'APPROVED') txt = ar ? `تمت الموافقة على طلبك ${a.application_id} بحد ائتمان ${amount}.` : `Your application ${a.application_id} is approved with a credit limit of ${amount}.`;
if (newDecision === 'REJECTED') txt = ar ? `نأسف، لم نتمكن من الموافقة على طلبك ${a.application_id} حالياً. للاستفسار تواصل مع خدمة عملاء FlexiPay.` : `We are sorry, we could not approve application ${a.application_id} at this time. Please contact FlexiPay customer service for details.`;
if (newDecision === 'MORE_INFO') {
  const link = base ? `${base}/onboardx/start?m=${encodeURIComponent(a.merchant_id)}&resume=${encodeURIComponent(a.application_id)}` : '';
  txt = ar ? `نحتاج صوراً أوضح لإكمال طلبك ${a.application_id}. ملاحظة المراجع: ${reason}. ارفع الصور هنا: ${link}` : `We need clearer photos to finish application ${a.application_id}. Reviewer note: ${reason}. Upload here: ${link}`;
}
if (txt && a.email) notes.push({ channel: 'email', to: a.email, subject: 'FlexiPay - ' + a.application_id, html: `<div dir="${ar ? 'rtl' : 'ltr'}" style="font-family:Arial">${txt}<br><br>FlexiPay · OnboardX</div>` });
if (merchant?.telegram_chat_id && ['APPROVED', 'REJECTED'].includes(newDecision))
  notes.push({ channel: 'telegram', chat_id: String(merchant.telegram_chat_id), text: `🧾 OnboardX update\nApplication ${a.application_id}: ${newDecision === 'APPROVED' ? 'APPROVED - limit ' + amount : 'NOT APPROVED'}` });
if (newDecision === 'REVIEW' && cfg.reviewer_chat_id)
  notes.push({ channel: 'telegram', chat_id: String(cfg.reviewer_chat_id), text: `🔎 AML cleared, case back to review queue: ${a.application_id}` });

return [{ json: { effect: 'decide', app_row: appRow, aml_task: task, has_task: !!task, audit_rows: audit.map(r => pick(r, COLS.audit)), notifications: notes,
  http_code: 200, response: { ok: true, application_id: a.application_id, decision: newDecision, credit_limit: limit } } }];
