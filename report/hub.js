/* 일일리포트 학생관리 — 통합앱(pif-hub) 연결 모듈
   - 로그인: 통합앱 관리자와 같은 선생님 계정(staff 표). 관리자에서 로그인했으면 그대로 들어옴
   - 저장: Supabase rp_docs 표 (path = 'cls/tt-it' 같은 문서 주소, data = 문서 내용), 실시간 반영
   - 파일: 비공개 저장소 report-files (시험지 PDF·단어 데이터·폰트). 앱 코드의 /_blob/<id> 주소를 여기로 돌림
   - AI: Edge Function rp-ai (선생님 계정만)
   앱 본문(app.js)은 로그인한 뒤에 불러옴 */
(function () {
  'use strict';
  var SB_URL = 'https://ucacbqkmckucahvsowtu.supabase.co';
  var SB_KEY = 'sb_publishable_Eh7x8AdkJx44szuHJtIbAQ__LmzxNac';
  var BUCKET = 'report-files';
  var sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
  var $ = function (id) { return document.getElementById(id); };
  var STAFF = null;
  var cp = function (x) { return x == null ? undefined : JSON.parse(JSON.stringify(x)); };
  var snap = function (exists, data) { return { exists: !!exists, metadata: { hasPendingWrites: false, fromCache: false }, data: function () { return exists ? cp(data) : undefined; } }; };

  /* ---------- 저장소 (window.claude 'db'와 같은 모양) ---------- */
  var listeners = new Map(), chan = null;
  function dispatch(path, exists, data) { var s = listeners.get(path); if (!s) return; s.forEach(function (cb) { try { cb(snap(exists, data)); } catch (e) { console.error(e); } }); }
  function ensureChan() {
    if (chan) return;
    chan = sb.channel('rp_docs_all').on('postgres_changes', { event: '*', schema: 'public', table: 'rp_docs' }, function (p) {
      var row = (p.new && p.new.path) ? p.new : p.old; if (!row || !row.path) return;
      if (p.eventType === 'DELETE') dispatch(row.path, false, null); else dispatch(row.path, true, p.new.data);
    }).subscribe();
  }
  async function getDoc(path) {
    var r = await sb.from('rp_docs').select('data').eq('path', path).maybeSingle();
    if (r.error) throw r.error; return r.data ? snap(true, r.data.data) : snap(false, null);
  }
  // 화면을 다시 켰을 때 놓친 변경을 다시 읽음
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState !== 'visible') return;
    listeners.forEach(function (set, path) { getDoc(path).then(function (s) { set.forEach(function (cb) { try { cb(s); } catch (e) {} }); }).catch(function () {}); });
  });
  var DB = {
    doc: function (path) {
      return {
        get: function () { return getDoc(path); },
        set: async function (d) { var r = await sb.from('rp_docs').upsert({ path: path, data: d, updated_at: new Date().toISOString() }); if (r.error) throw r.error; },
        update: async function (d) { var s = await getDoc(path); if (!s.exists) throw new Error('NOT_FOUND'); var r = await sb.from('rp_docs').update({ data: Object.assign(s.data(), d), updated_at: new Date().toISOString() }).eq('path', path); if (r.error) throw r.error; },
        delete: async function () { var r = await sb.from('rp_docs').delete().eq('path', path); if (r.error) throw r.error; },
        onSnapshot: function (cb, onErr) {
          ensureChan();
          if (!listeners.has(path)) listeners.set(path, new Set());
          listeners.get(path).add(cb);
          getDoc(path).then(cb).catch(function (e) { if (onErr) onErr(e); });
          return function () { var s = listeners.get(path); if (s) { s.delete(cb); if (!s.size) listeners.delete(path); } };
        }
      };
    },
    collection: function (name) {
      var q = { order: null, asc: true, lim: 0 };
      var api = {
        orderBy: function (f, dir) { q.order = f; q.asc = dir !== 'desc'; return api; },
        limit: function (n) { q.lim = n; return api; },
        get: async function () {
          var b = sb.from('rp_docs').select('path,data').eq('col', name);
          if (q.order) b = b.order('data->>' + q.order, { ascending: q.asc });
          b = b.limit(q.lim || 5000);
          var r = await b; if (r.error) throw r.error;
          return { docs: (r.data || []).map(function (x) { return { id: x.path.slice(name.length + 1), exists: true, data: function () { return cp(x.data); } }; }) };
        }
      };
      return api;
    }
  };

  /* ---------- 파일: /_blob/<id> → 비공개 저장소 ---------- */
  var rawFetch = window.fetch.bind(window), fcache = new Map();
  window.fetch = async function (u, o) {
    var s = typeof u === 'string' ? u : (u && u.url) || '';
    var hm = s.match(/^(?:https?:\/\/[^/]+)?\/_hubfile\/(gram-[bs]\d\d)$/);
    if (hm) { // 출제자의 시선 학습지 (정답 포함본) — 로그인한 직원만, hub-file 함수가 복호화
      var hid = 'hub:' + hm[1];
      if (!fcache.has(hid)) fcache.set(hid, sb.auth.getSession().then(function (x) { var t = x.data.session && x.data.session.access_token; if (!t) throw new Error('NOT_LOGGED_IN');
        return rawFetch(SB_URL + '/functions/v1/hub-file', { method: 'POST', headers: { Authorization: 'Bearer ' + t, apikey: SB_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ file: hm[1], kind: 'full' }) }); })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.blob(); }));
      try { var hb = await fcache.get(hid); return new Response(hb, { status: 200, headers: { 'content-type': 'application/pdf' } }); }
      catch (e) { fcache.delete(hid); return new Response('', { status: 404 }); }
    }
    var m = s.match(/^(?:https?:\/\/[^/]+)?\/_blob\/([0-9A-Za-z_-]+)/);
    if (!m) return rawFetch(u, o);
    var id = m[1];
    if (!fcache.has(id)) fcache.set(id, sb.storage.from(BUCKET).download(id).then(function (r) { if (r.error) throw r.error; return r.data; }));
    try { var b = await fcache.get(id); return new Response(b, { status: 200, headers: { 'content-type': b.type || 'application/octet-stream' } }); }
    catch (e) { fcache.delete(id); return new Response('', { status: 404 }); }
  };
  var AS = {
    upload: async function (blob, opt) {
      var a = new Uint8Array(16); crypto.getRandomValues(a);
      var id = Array.from(a, function (x) { return x.toString(16).padStart(2, '0'); }).join('');
      var r = await sb.storage.from(BUCKET).upload(id, blob, { contentType: (opt && opt.type) || blob.type || 'application/octet-stream', upsert: false });
      if (r.error) throw r.error; return { id: id, url: '/_blob/' + id };
    },
    delete: async function (id) { await sb.storage.from(BUCKET).remove([id]); }
  };
  var DL = {
    save: async function (o) {
      var url = URL.createObjectURL(o.data), a = document.createElement('a');
      a.href = url; a.download = o.filename || 'file'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    }
  };
  var SM = async function (prompt, opt) {
    var big = !!(opt && opt.big);
    var r = await sb.functions.invoke('rp-ai', { body: { prompt: String(prompt).slice(0, big ? 60000 : 12000), big: big } });
    if (r.error) { var e = new Error('AI 응답 실패'); e.code = 'ai_error'; throw e; }
    var text = (r.data && r.data.text) || '';
    if (opt && opt.onText) try { opt.onText({ text: text }); } catch (x) {}
    return { text: text };
  };
  window.claude = { use: async function (n) { return n === 'db' ? DB : n === 'assets' ? AS : n === 'downloads' ? DL : n === 'sample' ? SM : null; } };
  window.RP = { sb: sb, staff: function () { return STAFF; } };

  /* ---------- 로그인 ---------- */
  function say(t, ok) { var m = $('rpMsg'); if (m) { m.textContent = t || ''; m.style.color = ok ? '#1d7a3e' : '#c0392b'; } }
  function errText(e) { var m = (e && e.message) || String(e || '');
    if (/Invalid login/i.test(m)) return '이메일이나 비밀번호가 맞지 않아요.';
    if (/Email not confirmed/i.test(m)) return '메일함의 확인 링크를 먼저 눌러 주세요.';
    return m; }
  var started = false;
  function start() {
    if (started) return; started = true;
    $('rpLogin').hidden = true; $('rpBar').hidden = false;
    var mr = { teacher: 't', ta: 'a', desk: 'd' }[STAFF.role] || 'all'; $('rpMan').href = '/manual/?role=' + mr;
    var seen = null; try { seen = localStorage.getItem('pif_manual_seen'); } catch (e) {}
    if (!seen) $('rpBar').insertAdjacentHTML('afterend', '<div style="max-width:980px;margin:8px auto 0;padding:10px 16px;background:#f1eaf8;color:#5b2d8e;border-radius:12px;font-size:14px;font-weight:600">처음 오셨나요? <a href="/manual/?role=' + mr + '" style="color:#5b2d8e">역할별 업무 매뉴얼</a>을 먼저 읽어 보세요.</div>');
    $('rpWho').textContent = (STAFF.name || STAFF.email) + (STAFF.role === 'owner' ? ' · 원장' : STAFF.role === 'ta' ? ' · 조교' : STAFF.role === 'desk' ? ' · 실장' : ' · 선생님');
    sb.from('hub_timetable').select('id,rp_cls,place,room,start_t,end_t').then(function (r) { var m = {}; (r.data || []).forEach(function (x) { if (x.rp_cls) m[x.rp_cls] = x; }); window.PIF_TT = m; });
    var s = document.createElement('script'); s.src = 'app.js?v=' + (window.RP_VER || '1'); document.body.appendChild(s);
  }
  async function boot() {
    var s = await sb.auth.getSession(), u = s.data.session && s.data.session.user;
    if (!u || u.is_anonymous) { $('rpLogin').hidden = false; return; }
    var r = await sb.from('staff').select('email,name,role').eq('email', (u.email || '').toLowerCase());
    STAFF = r.data && r.data[0];
    if (!STAFF) { $('rpLogin').hidden = false; say('통합앱에 등록된 선생님 계정이 아니에요. 원장님께 등록을 요청하세요.'); await sb.auth.signOut(); return; }
    start();
  }
  document.addEventListener('DOMContentLoaded', function () {
    $('rpGo').onclick = async function () {
      say('로그인 중…', true);
      try {
        var s = await sb.auth.getSession(); if (s.data.session && s.data.session.user.is_anonymous) await sb.auth.signOut();
        var r = await sb.auth.signInWithPassword({ email: $('rpEm').value.trim(), password: $('rpPw').value }); if (r.error) throw r.error;
        say(''); boot();
      } catch (e) { say(errText(e)); }
    };
    $('rpPw').onkeydown = function (e) { if (e.key === 'Enter') $('rpGo').click(); };
    $('rpOut').onclick = async function () { await sb.auth.signOut(); location.reload(); };
    boot().catch(function (e) { $('rpLogin').hidden = false; say(errText(e)); });
  });
})();
