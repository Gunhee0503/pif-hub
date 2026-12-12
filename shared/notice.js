/* 학생 홈 공지 영상 (window.PIFNOTICE)
   - 새 공지는 아래 LIST에 한 줄 추가. course: 그 코스가 열린 반 학생에게만 보임 (예: 'naesin' = 영동일고 내신반)
   - until(YYYY-MM-DD) 다음 날부터 자동으로 숨김. 본 적 있는 공지는 NEW 표시가 빠짐 (그 기기 기준)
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
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function mount(box, open){
    if (!box) return;
    var today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
    var L = LIST.filter(function(n){ return (!n.course || (open && open.indexOf(n.course) >= 0)) && (!n.until || today <= n.until); });
    if (!L.length) { box.innerHTML = ''; return; }
    box.innerHTML = L.map(function(n){
      return '<div class="ntcard" data-id="' + esc(n.id) + '">' +
        '<button type="button" class="ntthumb" aria-label="영상 보기"><img src="' + esc(n.poster) + '" alt="" loading="lazy"><span class="ntplay" aria-hidden="true"></span></button>' +
        '<div class="nttext"><div class="nttag">' + esc(n.tag) + (seen(n.id) ? '' : '<span class="ntnew">NEW</span>') + '</div>' +
        '<h3>' + esc(n.title) + '</h3><div class="ntko">' + esc(n.ko) + '</div><div class="ntmeta">' + esc(n.meta) + '</div></div>' +
        '<div class="ntvid" hidden><video controls playsinline preload="none" poster="' + esc(n.poster) + '" src="' + esc(n.video) + '"></video></div></div>';
    }).join('');
    [].forEach.call(box.querySelectorAll('.ntcard'), function(c){
      var id = c.getAttribute('data-id'), wrap = c.querySelector('.ntvid'), v = wrap.querySelector('video');
      c.querySelector('.ntthumb').onclick = function(){
        c.classList.add('open'); wrap.hidden = false; mark(id);
        var b = c.querySelector('.ntnew'); if (b) b.remove();
        try { var p = v.play(); if (p && p.catch) p.catch(function(){}); } catch(e){}
      };
    });
  }
  window.PIFNOTICE = { LIST: LIST, mount: mount };
})();
