/* 학생 홈 공지 영상 (window.PIFNOTICE)
   - 새 공지는 아래 LIST에 한 줄 추가 + 댓글을 쓰려면 DB hub_notices에도 같은 id로 한 줄 (tools/sql/hub_notice_comments.sql)
   - course: 그 코스가 열린 반 학생에게만 보임 (예: 'naesin' = 영동일고 내신반)
   - until(YYYY-MM-DD) 다음 날부터 자동으로 숨김. 본 적 있는 공지는 NEW 표시가 빠짐 (그 기기 기준)
   - 댓글: RPC hub_notice_comments_list / hub_notice_comment_add(비공개 선택) / hub_notice_comment_hide / hub_notice_comment_like(좋아요 누르기·취소) · 비공개 댓글은 쓴 학생과 선생님만, 선생님 답장은 그 학생에게만 (DB에 없으면 댓글 칸만 안 보임)
   - 영상 파일은 /video/ 에 넣는다 (vercel.json에서 1년 캐시) */
(function(){
  var LIST = [
    { id: 'yd-cheer-2026w', course: 'naesin', until: '2027-03-01',
      tag: '공지 · 영동일고 내신반', title: '何でもない今日を、いつか宝物と呼ぶ',
      ko: '아무것도 아닌 오늘을, 언젠가 보물이라 부를 거야', meta: '응원 영상 · 40초 · 소리 켜고 보세요',
      video: '/video/yd-cheer.mp4', poster: '/video/yd-cheer-poster.jpg' }
  ];
  function seen(id){ try { return !!localStorage.getItem('pif_nt_' + id); } catch(e){ return true; } }
  function mark(id){ try { localStorage.setItem('pif_nt_' + id, '1'); } catch(e){} }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function ago(t){ var d = (Date.now() - new Date(t)) / 1000; if (d < 60) return '방금'; if (d < 3600) return Math.round(d / 60) + '분 전'; if (d < 86400) return Math.round(d / 3600) + '시간 전'; if (d < 86400 * 7) return Math.round(d / 86400) + '일 전'; return new Date(t).toLocaleDateString('ko-KR'); }
  function errMsg(e){ var m = (e && (e.message || e.details)) || String(e);
    if (/TOO_MANY/.test(m)) return '오늘은 이 영상에 댓글을 5개까지 쓸 수 있어요.';
    if (/TOO_LONG/.test(m)) return '댓글은 300자까지 쓸 수 있어요.';
    if (/EMPTY/.test(m)) return '내용을 적어 주세요.';
    if (/CLOSED/.test(m)) return '이 공지는 댓글이 닫혀 있어요.';
    if (/NOT_ALLOWED|NOT_APPROVED/.test(m)) return '이 공지에 댓글을 쓸 수 없어요.';
    if (/Failed to fetch|NetworkError|Load failed/i.test(m)) return '인터넷 연결을 확인해 주세요.';
    return '댓글을 올리지 못했어요. 잠시 후 다시 해 주세요.'; }

  function comments(sb, c, id){
    var box = c.querySelector('.ntcm'); if (!sb || !box) return;
    var pvc = box.querySelector('.ntpriv input');
    var list = box.querySelector('.ntlist'), cnt = c.querySelector('.ntcnt'), ta = box.querySelector('textarea'), btn = box.querySelector('.ntsend'), msg = box.querySelector('.ntmsg'), len = box.querySelector('.ntlen');
    async function load(){
      var r = await sb.rpc('hub_notice_comments_list', { p_notice: id });
      if (r.error) { if (/function|schema cache|does not exist|PGRST/i.test(r.error.message || r.error.code || '')) { box.remove(); if (cnt) cnt.remove(); } return; }
      var R = r.data || [], L = [], kids = {};
      R.forEach(function(x){ if (x.reply_to) (kids[x.reply_to] = kids[x.reply_to] || []).push(x); });
      R.forEach(function(x){ if (!x.reply_to || !R.some(function(y){ return y.id === x.reply_to; })) { L.push(x); (kids[x.id] || []).forEach(function(k){ L.push(k); }); } });
      box.hidden = false;
      if (cnt) { cnt.textContent = '댓글 ' + L.length; cnt.hidden = false; }
      msg.classList.remove('ok');
      list.innerHTML = L.length ? L.map(function(x){
        var pv = x.is_private ? '<span class="ntpv">' + (x.teacher ? '나에게만' : '비공개') + '</span>' : '';
        return '<li class="' + (x.teacher ? 't' : '') + (x.mine ? ' me' : '') + (x.is_private ? ' pv' : '') + (x.reply_to ? ' rp' : '') + '"><div class="nth"><b>' + esc(x.author) + '</b>' +
          (x.teacher ? '<span class="ntbd">선생님</span>' : (x.class_name ? '<span>' + esc(x.class_name) + '</span>' : '')) + pv +
          '<span>' + ago(x.created_at) + '</span>' + (x.mine ? '<button type="button" class="ntdel" data-id="' + x.id + '">지우기</button>' : '') +
          '</div><p>' + esc(x.body) + '</p>' +
          '<div class="ntft"><button type="button" class="ntlk' + (x.liked ? ' on' : '') + '" data-lk="' + x.id + '" aria-pressed="' + !!x.liked + '" aria-label="좋아요"><i aria-hidden="true"></i><span>' + (x.likes || '') + '</span></button>' +
          (x.teacher_liked && !x.teacher ? '<span class="nttl">선생님 <i aria-hidden="true"></i></span>' : '') + '</div></li>';
      }).join('') : '<li class="ntempty">첫 댓글을 남겨 보세요. 영상 보고 든 생각, 이번 시험 각오 한 줄도 좋아요.</li>';
      [].forEach.call(list.querySelectorAll('.ntlk'), function(b){ b.onclick = async function(){
        if (b.disabled) return; b.disabled = true;
        var on = !b.classList.contains('on'), sp = b.querySelector('span'), n = (parseInt(sp.textContent, 10) || 0) + (on ? 1 : -1);
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); sp.textContent = n > 0 ? n : '';
        if (on) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
        var r = await sb.rpc('hub_notice_comment_like', { p_id: Number(b.getAttribute('data-lk')) });
        var d = r.data && r.data[0];
        if (r.error || !d) { b.classList.toggle('on', !on); b.setAttribute('aria-pressed', !on); sp.textContent = (n + (on ? -1 : 1)) > 0 ? n + (on ? -1 : 1) : ''; }
        else { b.classList.toggle('on', d.liked); b.setAttribute('aria-pressed', d.liked); sp.textContent = d.likes > 0 ? d.likes : ''; }
        b.disabled = false;
      }; });
      [].forEach.call(list.querySelectorAll('.ntdel'), function(b){ b.onclick = async function(){
        if (!confirm('이 댓글을 지울까요?')) return;
        var d = await sb.rpc('hub_notice_comment_hide', { p_id: Number(b.getAttribute('data-id')) });
        if (d.error) { msg.textContent = errMsg(d.error); return; } load();
      }; });
    }
    if (pvc) pvc.onchange = function(){ ta.placeholder = pvc.checked ? '비공개 댓글 (선생님과 나만 봐요). 고민이나 질문도 편하게 적어 주세요.' : '댓글 남기기 (반 친구들과 선생님이 봐요)'; box.querySelector('.ntform').classList.toggle('pv', pvc.checked); };
    ta.oninput = function(){ len.textContent = ta.value.length + '/300'; };
    btn.onclick = async function(){
      var v = ta.value.trim(); msg.textContent = '';
      if (!v) { msg.textContent = '내용을 적어 주세요.'; return; }
      btn.disabled = true;
      try { var pv = !!(pvc && pvc.checked); var r = await sb.rpc('hub_notice_comment_add', { p_notice: id, p_body: v, p_private: pv }); if (r.error) throw r.error; ta.value = ''; len.textContent = '0/300'; await load();
        if (pv) { pvc.checked = false; pvc.onchange(); msg.textContent = '비공개로 남겼어요. 선생님과 나만 볼 수 있어요.'; msg.classList.add('ok'); } list.lastElementChild && list.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      catch(e) { msg.textContent = errMsg(e); }
      btn.disabled = false;
    };
    load().catch(function(){});
  }

  function mount(box, open, sb){
    if (!box) return;
    var today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
    var L = LIST.filter(function(n){ return (!n.course || (open && open.indexOf(n.course) >= 0)) && (!n.until || today <= n.until); });
    if (!L.length) { box.innerHTML = ''; return; }
    box.innerHTML = L.map(function(n){
      return '<div class="ntcard" data-id="' + esc(n.id) + '">' +
        '<button type="button" class="ntthumb" aria-label="영상 보기"><img src="' + esc(n.poster) + '" alt="" loading="lazy"><span class="ntplay" aria-hidden="true"></span></button>' +
        '<div class="nttext"><div class="nttag">' + esc(n.tag) + (seen(n.id) ? '' : '<span class="ntnew">NEW</span>') + '<span class="ntcnt" hidden></span></div>' +
        '<h3>' + esc(n.title) + '</h3><div class="ntko">' + esc(n.ko) + '</div><div class="ntmeta">' + esc(n.meta) + '</div></div>' +
        '<div class="ntvid" hidden><video controls playsinline preload="none" poster="' + esc(n.poster) + '" src="' + esc(n.video) + '"></video></div>' +
        '<div class="ntcm" hidden><ul class="ntlist"></ul>' +
        '<div class="ntform"><textarea maxlength="300" rows="2" placeholder="댓글 남기기 (반 친구들과 선생님이 봐요)"></textarea>' +
        '<div class="ntrow"><label class="ntpriv"><input type="checkbox"> 비공개</label><span class="ntmsg" role="status"></span><span class="ntlen">0/300</span><button type="button" class="ntsend">등록</button></div></div></div></div>';
    }).join('');
    [].forEach.call(box.querySelectorAll('.ntcard'), function(c){
      var id = c.getAttribute('data-id'), wrap = c.querySelector('.ntvid'), v = wrap.querySelector('video'), cm = c.querySelector('.ntcm');
      function openCard(play){
        c.classList.add('open'); wrap.hidden = false; mark(id);
        var b = c.querySelector('.ntnew'); if (b) b.remove();
        if (play) { try { var p = v.play(); if (p && p.catch) p.catch(function(){}); } catch(e){} }
      }
      c.querySelector('.ntthumb').onclick = function(){ openCard(true); };
      var k = c.querySelector('.ntcnt'); if (k) k.onclick = function(){ openCard(false); if (cm && !cm.hidden) cm.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
      comments(sb, c, id);
    });
  }
  window.PIFNOTICE = { LIST: LIST, mount: mount };
})();
