/* 구문의 지도 강의 영상 (유튜브 재생목록 BEACON·COMPASS) — 일일리포트·관리자·학습 홈 공통
   - 영상 목록은 Edge Function hub-yt {op:'lists', kind:'syntax'} 에서 받음
     (재생목록에 새 영상을 올리면 3시간 안에 자동 반영 · 관리자 '지금 읽기'는 바로)
   - 제목 형식: [구문의지도] Compass Ch 01 준동사 Unit 01 명사 역할을 하는 to V vs Ving
   - 10분 동안은 이 기기에 저장해 둔 목록을 다시 씀 */
(function () {
  var FN = 'https://ucacbqkmckucahvsowtu.supabase.co/functions/v1/hub-yt';
  var KEY = 'pif_synvid_v1', TTL = 10 * 60 * 1000;
  var ED = {
    beacon: { name: 'BEACON 심화', short: 'BEACON', c: '#1f447e' },
    compass: { name: 'COMPASS 기본', short: 'COMPASS', c: '#1d5c63' }
  };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var edOfList = function (l) { var t = ((l.title || '') + ' ' + (l.label || '')).toLowerCase(); return t.indexOf('compass') >= 0 ? 'compass' : 'beacon'; };
  function norm(lists) {
    var out = [], seen = {};
    (lists || []).forEach(function (l) {
      (l.items || []).forEach(function (it) {
        if (seen[it.id]) return; seen[it.id] = 1;
        var x = { id: it.id, title: it.title, ed: it.ed || edOfList(l), ch: it.ch || 0, u: it.u || 0, unit: it.unit || '', chName: it.chName || '', name: it.name || it.title, list: l.id };
        out.push(x);
      });
    });
    out.sort(function (a, b) { return (a.ed === b.ed ? 0 : a.ed === 'beacon' ? -1 : 1) || (a.ch || 99) - (b.ch || 99) || (a.u || 99) - (b.u || 99); });
    return out;
  }
  var mem = null, inflight = null;
  function load(force) {
    if (!force && mem) return Promise.resolve(mem);
    if (!force) { try { var c = JSON.parse(localStorage.getItem(KEY) || 'null'); if (c && Date.now() - c.t < TTL) { mem = c.v; return Promise.resolve(mem); } } catch (e) {} }
    if (inflight) return inflight;
    inflight = fetch(FN, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'lists', kind: 'syntax' }) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (d) { mem = norm(d.lists); try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), v: mem })); } catch (e) {} return mem; })
      .finally(function () { inflight = null; });
    return inflight;
  }
  function code(v) { return v.ch ? 'Ch' + pad(v.ch) + (v.u ? ' U' + pad(v.u) : '') : ''; }
  function label(v) { return '[구문의 지도 ' + ED[v.ed].short + '] ' + (code(v) ? code(v) + ' ' : '') + v.name; }
  function url(id) { return 'https://youtu.be/' + id; }
  function thumb(id) { return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; }
  function embed(id, auto) { return 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&modestbranding=1&playsinline=1' + (auto ? '&autoplay=1' : ''); }
  /* box(position:relative; aspect-ratio 16/9) 안을 썸네일 → 누르면 플레이어 */
  function mount(box, v) {
    box.innerHTML = '<button type="button" aria-label="' + String(v.name).replace(/"/g, '&quot;') + ' 영상 재생" style="position:absolute;inset:0;border:0;padding:0;cursor:pointer;background:#000 url(' + thumb(v.id) + ') center/cover no-repeat">' +
      '<span style="position:absolute;left:50%;top:50%;width:68px;height:48px;margin:-24px 0 0 -34px;border-radius:14px;background:rgba(255,0,0,.92);display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,.35)">' +
      '<span style="width:0;height:0;border-left:18px solid #fff;border-top:11px solid transparent;border-bottom:11px solid transparent;margin-left:4px"></span></span></button>';
    box.firstChild.onclick = function () {
      box.innerHTML = '<iframe src="' + embed(v.id, true) + '" title="' + String(label(v)).replace(/"/g, '&quot;') + '" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    };
  }
  window.SYNV = { ED: ED, load: load, code: code, label: label, url: url, thumb: thumb, embed: embed, mount: mount,
    get cached() { return mem; } };
})();
