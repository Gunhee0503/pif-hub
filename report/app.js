{
const $=id=>document.getElementById(id);
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const W='일월화수목금토';
const pd=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const fd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const md=s=>{const d=pd(s);return `${d.getMonth()+1}/${d.getDate()} (${W[d.getDay()]})`};
const RD='[자기주도독해] 모의고사 1회분 문/풀/오', VC='[어휘정리] 10개 & 예문 각 1개씩';
const LET=['A','B','C','D','F'];
const tier=g=>!g?'':(g==='P'||g==='N/A')?g:g[0];
const CH={'A':['지문 분석 꼼꼼히 잘했어요','해설지와 꼼꼼히 비교했어요','중요한 단어로 잘 찾았어요','예문을 정확하게 찾았어요'],'B':['해설지 대조를 조금 더 꼼꼼히 해 봅시다','모르는 문장 구조 분석을 보완해 봅시다','지문 속 의미에 맞는 정의를 찾아봅시다'],'C':['오답 분석까지 해 오세요','해설지를 읽고 내 해석과 비교해 봅시다'],'D':['채점까지 꼭 해 오세요'],'F':['다음 시간까지 보완해서 제출해요'],'N/A':['부득이한 사정으로 과제 면제']};
const TOP={27:'관계대명사 what',28:'관계부사',29:'유사관계대명사',30:'복합관계사',31:'분사의 형용사 역할',32:'분사구문 기초',33:'분사구문 심화'};
const topic=i=>TOP[i]||'핵심 문법';
const GMAX=45; // 출제자의 시선 기본·실력 45회 (학습앱 grammar/data.js 12/29 기준)
const TAS0=()=>[{id:'t1',name:'김조교',role:'월금반'},{id:'t2',name:'이조교',role:'화목반'},{id:'t3',name:'박조교',role:'수 주1회'}];
const taFor=d=>{const w=W[pd(d).getDay()];return (S?.cfg?.tas||[]).find(t=>(t.role||'').includes(w))};
const isSub=()=>{const t=(S.cfg.tas||[]).find(x=>x.name===S.ta?.name);return !!S.ta?.name&&(!t||!(t.role||'').includes(W[pd(S.date).getDay()]))};
const autoTA=()=>{if(!S.ta?.name){const t=taFor(S.date);S.ta={name:t?.name||''}}};
const NAR=['미응시','이월','결석','조퇴'];
// 학생 카드 구분 색
const SC=['#c2416b','#3a64ab','#1f8a5b','#b7791f','#7b4fa6','#0e8a9a','#c25a2a','#5b6b22'];
// 보카트리 단계
const VTL={f:{name:'Fundamental',max:4,q:30},e:{name:'Essential',max:5,q:20},s:{name:'Spectrum',max:10,q:20}};
const VTK=['f','e','s'];
// 워드마스터 시리즈 (PIF 학습통합웹 로드맵 순서). ok:false = Day 수 확인 필요 (설정에서 수정)
const BOOKS=[
 {id:'mb',name:'중등 BASIC',days:40,ok:true,col:'#d9719b'},
 {id:'ms',name:'중등 실력',days:40,ok:true,col:'#5fb38f'},
 {id:'mh',name:'중등 고난도',days:30,ok:true,col:'#5b8fd6'},
 {id:'hb',name:'고등 BASIC',days:30,ok:true,col:'#e2b62e'},
 {id:'s2',name:'수능 2000',days:50,ok:true,col:'#e28a3e'},
 {id:'hc',name:'고등 Complete',days:40,ok:true,col:'#4f9a5b'},
 {id:'hh',name:'고등 하이스트',days:50,ok:true,col:'#2b2b30'},
 {id:'eb',name:'EBS 파이널 1200',days:30,ok:true,col:'#cf4b45'}];
// 판(구버전·신버전)과 Day 수는 설정에서 덮어씀(cfg.bm), 기타 어휘책은 cfg.cb
const allBooks=()=>[...BOOKS.map(k=>({...k,...(S?.cfg?.bm?.[k.id]||{}),days:+(S?.cfg?.bm?.[k.id]?.days)||+(S?.cfg?.bd?.[k.id])||k.days})),...((S?.cfg?.cb)||[]).map(k=>({...k,custom:true,col:'#8a8a96'}))];
const bookOf=b=>allBooks().find(x=>x.id===b)||allBooks()[5];
const bookDays=b=>+bookOf(b).days||30;
const bookLabel=k=>`${k.name}${k.ed?` (${k.ed})`:''}`;
const nextBook=b=>{const ix=BOOKS.findIndex(x=>x.id===b);return ix>=0&&ix<BOOKS.length-1?bookOf(BOOKS[ix+1].id):null};
const bdg=b=>{const k=bookOf(b),ix=BOOKS.findIndex(x=>x.id===k.id)+1;return `<span class="bn" style="background:${k.col}">${ix||'+'}</span>`};
const bookOpts=(cur,withNew)=>allBooks().map(k=>`<option value="${h(k.id)}"${cur===k.id?' selected':''}>${k.custom?'기타 · ':(BOOKS.findIndex(x=>x.id===k.id)+1)+'. '}${h(bookLabel(k))}</option>`).join('')+(withNew?'<option value="__new">+ 기타 어휘책 추가…</option>':'');
const TE=()=>({v:'',q:'',c:'',rt:{},same:false,why:'',pr:'',nr:''});
const fresh=()=>({att:'출석',rd:{g:'',c:''},vc:{g:'',c:''},vh:{g:'',c:''},wm:TE(),gr:TE(),vt:TE(),memo:{},note:'',tm:'',tmM:'',ok:false,ovr:null,sent:false});

const LIB=()=>[
 {date:'2026-12-18',cls:'중등 심화반',mat:'문법 STRUCTURE 실전 모의고사 1회 / 독해 FINAL READING Vol.1 4회차',text:'[문법 STRUCTURE 실전 모의고사 1회 / 독해 FINAL READING Vol.1 4회차] 오늘은 중등 내신 문법을 종합적으로 점검하는 시험과 상세 해설을 진행했습니다. 이번 회차에서는 전체 범위의 절반을 다루었으며, 다음 시간에는 실전 모의고사 2회로 나머지 개념을 정리하고 고등 어법 학습의 기반을 다질 예정입니다. ^^ 오늘 정리한 내용은 집에서 다시 복습하며 자신의 것으로 만들어 봅시다. 독해는 지난 시간에 이어 고1·고2·수능 실전 문항을 경험하는 BRIDGE 학습으로 진행했으며, 요약문을 중심으로 언어 차용의 방향과 집단 간 불평등의 관계를 분석했습니다. 다음 시간에는 유형별 독해 모의고사 지문 학습 교재가 배부될 예정입니다. 이번 수업에서 다루지 못한 지문은 집에서 반드시 직접 풀어 보고, 해설지와 자신의 해석을 대조하며 문장별 의미와 글의 흐름까지 확인해 주세요. :)'},
 {date:'2026-12-15',cls:'중등 심화반',sample:true,mat:'문법 STRUCTURE 개념 정리 3강 / 독해 FINAL READING Vol.1 3회차',text:'[문법 STRUCTURE 개념 정리 3강 / 독해 FINAL READING Vol.1 3회차] 오늘은 관계사의 핵심 개념을 정리하고, 유사관계대명사와 복합관계사를 구분하는 연습을 했습니다. 다음 시간에는 실전 모의고사 1회로 지금까지 배운 범위를 점검할 예정입니다. 독해는 주제·요지 유형을 중심으로 글의 흐름을 잡는 연습을 했습니다. 집에서는 오늘 표시한 문장을 다시 해석하며 구조를 확인해 주세요.'},
 {date:'2026-12-11',cls:'중등 심화반',sample:true,mat:'어법 BRIDGE 2회 / 독해 FINAL READING Vol.1 2회차',text:'[어법 BRIDGE 2회 / 독해 FINAL READING Vol.1 2회차] 오늘은 고1 모의고사 어법 문항을 중등 수준으로 재구성한 BRIDGE 2회를 풀고, 수일치와 준동사 판단 근거를 함께 정리했습니다. 독해는 빈칸 추론 지문에서 단서를 찾는 방법을 연습했습니다. 다음 시간에는 BRIDGE 3회와 관계사 개념 정리를 진행합니다. 틀린 문항은 해설의 판단 근거를 노트에 옮겨 적어 오세요.'}];
function seed(){
 const st=(id,name,wm,gr,vt)=>({id,name,wm,gr,vt});
 const S={fmt:3,cls:{name:'중등 심화반',days:[2,5]},date:'2026-12-22',stage:'input',
  cfg:{wmPass:75,q1:30,q2:40,wmPol:'stop',grMin:'B',grPol:'stop',vtPass:75,vtQ:{f:30,e:20,s:20},vtPol:'stop',bd:{},tas:TAS0()},ta:{name:'이조교'},
  students:[
   st('s1','김하늘',{b:'hc',i:15,n:2,rts:[],f:0},{lv:'gs',i:29,rts:[],f:0},{on:true,lv:'e',i:2,rts:[],f:0}),
   st('s2','이서준',{b:'hc',i:13,n:2,rts:[],f:1,why:'미통과 — 같은 범위 재시험'},{lv:'gs',i:29,rts:[],f:0},{on:true,lv:'e',i:2,rts:[],f:0}),
   st('s3','박지아',{b:'hc',i:15,n:2,rts:[],f:0},{lv:'gs',i:28,rts:[],f:1,why:'미통과 — 같은 범위 재시험'},{on:false,lv:'f',i:1,rts:[],f:0}),
   st('s4','최도윤',{b:'hc',i:15,n:2,rts:[],f:0},{lv:'gs',i:29,rts:[],f:0},{on:true,lv:'e',i:2,rts:[],f:0}),
   st('s5','정유나',{b:'mh',i:17,n:1,rts:[],f:0},{lv:'gb',i:29,rts:[],f:0},{on:true,lv:'f',i:3,rts:[],f:0})],
  en:{},handed:{},lesson:'',lib:LIB(),mat:'문법 STRUCTURE 실전 모의고사 2회 / 독해 FINAL READING Vol.1 5회차',kw:'',ui:{},gen:{inc:{},rt:{},ans:false,order:'student'},v:0};
 for(const s of S.students)S.en[s.id]=fresh();
 const e=S.en;
 Object.assign(e.s1,{rd:{g:'A+',c:'지문 분석 꼼꼼히 잘했어요'},vc:{g:'A+',c:'중요한 단어로 잘 찾았어요'},vh:{g:'A',c:''}});e.s1.wm.v='34.5';e.s1.gr.v='A';e.s1.gr.c='유사관계대명사 잘 이해했어요';e.s1.vt.v='18';
 Object.assign(e.s2,{rd:{g:'B',c:'해설지 대조를 조금 더 꼼꼼히 해 봅시다'},vc:{g:'A+',c:'예문을 정확하게 찾았어요'}});e.s2.wm.v='28';e.s2.gr.v='C';e.s2.gr.c='유사관계대명사 복습해봅시다';
 Object.assign(e.s3,{rd:{g:'C',c:'오답 분석까지 해 오세요'},vc:{g:'B',c:''}});e.s3.wm.v='31';
 e.s4.att='결석';
 return S;
}
function mig(S){
 if(!S)return S;S.lib??=LIB();S.mat??='';S.kw??='';S.cfg.bd??={};S.ui??={};
 S.gen??={inc:{},rt:{},ans:false,order:'student'};S.gen.inc??={};S.gen.rt??={};
 for(const s of S.students||[])if(s.hx?.length){const en=S.en?.[s.id];if(en){en.hx??=[];for(const x of s.hx)if(!en.hx.some(y=>y.id===x.id))en.hx.push({id:x.id,t:x.t})}delete s.hx}
 S.tmsg??='';S.cfg.tas??=TAS0();S.ta??={name:''};if(!S.ta.name&&S.date){const w=W[pd(S.date).getDay()],t=S.cfg.tas.find(x=>(x.role||'').includes(w));S.ta={name:t?.name||''}}S.cfg.vtPass??=75;if(typeof S.cfg.vtQ!=='object'||!S.cfg.vtQ)S.cfg.vtQ={f:30,e:20,s:20};S.cfg.vtPol??='stop';
 if((S.fmt||0)<2){
  const k2=x=>`${2*x+1}-2`;
  for(const s of S.students){
   s.wm.n??=2;s.wm.i=2*s.wm.i+1;s.wm.rts=(s.wm.rts||[]).map(k2);
   const e=S.en?.[s.id];if(!e)continue;
   if(e.wm?.rt){const o={};for(const[k,v]of Object.entries(e.wm.rt))o[k2(+k)]=v;e.wm.rt=o}
   if(e.ovr?.wm){e.ovr.wm.i=2*e.ovr.wm.i+1;e.ovr.wm.rts=(e.ovr.wm.rts||[]).map(k2)}
  }
  S.cfg.q1??=30;S.cfg.q2??=S.cfg.wmQ||40;delete S.cfg.wmQ;
 }
 for(const s of S.students||[]){
  s.wm.b??='hc';s.wm.n??=2;s.gr.lv??='gs';s.vt??={on:false,lv:'e',i:1,rts:[],f:0};
  const e=(S.en??={})[s.id]??=fresh();
  e.memo??={};e.tm??='';e.tmM??='';e.vh??={g:'',c:''};e.vt??=TE();for(const k of['wm','gr','vt'])e[k].rt??={};
 }
 if(S.stage==='review'){S.stage='input';S.taDone=true}
 S.fmt=3;return S;
}

// 반 여러 개: app/classes = {list:[{id,name,days,grp}]}, 반별 상태 = cls/{id} (예시 반 'main'은 app/state)
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let CID=lsGet('pif.cls')||'',CLASSES=[],unsubState=null;
const statePath=()=>!CID||CID==='main'?'app/state':'cls/'+CID;
let S=null, db=null, local=false, loaded=false, ver=0, tab='input', ask=null, logs=[], queued=null, BANK={}, bankLoaded=false, missIx=-1, busy=false;
try{tab=localStorage.getItem('rep-tab')||'input'}catch(e){}

const wl=(i,n)=>n===1?`Day ${i}`:`Day ${i}-${i+n-1}`;
const rk=k=>{const[a,b]=String(k).split('-').map(Number);return{i:a,n:b||2}};
const glab=(lv,i)=>`${lv==='gb'?'기본':'실력'}${i}회`;
// 테스트 종류(트랙) 정의: wm 단어, gr 문법 리뷰, vt 보카트리
const TK=()=>{const c=S.cfg,qn=n=>n===1?(+c.q1||30):(+c.q2||40);return{
 wm:{k:'wm',short:'워드마스터',type:'score',pass:+c.wmPass||75,pol:c.wmPol,
  q:(st,e)=>+(e?.q)||qn(st.n||2),qR:(st,k)=>qn(rk(k).n),step:st=>st.n||2,
  lab:(st,i=st.i)=>wl(i,st.n||2),labR:(st,k)=>{const r=rk(k);return wl(r.i,r.n)},key:(st,i=st.i)=>`${i}-${st.n||2}`,
  test:(st,i=st.i,b=st.b)=>{const k=bookOf(b);return `${k.custom?'[어휘]':'[워드마스터]'} ${k.name} ${wl(i,st.n||2)}`},
  testR:(st,k)=>`[워드마스터] 재시험 ${bookOf(st.b).name} ${wl(rk(k).i,rk(k).n)}`,max:st=>bookDays(st.b)},
 gr:{k:'gr',short:'문법 리뷰',type:'grade',min:c.grMin||'B',pol:c.grPol,step:()=>1,
  lab:(st,i=st.i)=>glab(st.lv,i),labR:(st,k)=>glab(st.lv,k),key:(st,i=st.i)=>i,
  test:(st,i=st.i)=>`[문법] 출제자시선 [${glab(st.lv,i)}]`,testR:(st,k)=>`[문법] 재시험 출제자시선 [${glab(st.lv,k)}]`,max:()=>GMAX},
 vt:{k:'vt',short:'보카트리',type:'score',pass:+c.vtPass||75,pol:c.vtPol||'stop',
  q:(st,e)=>+(e?.q)||+(c.vtQ?.[st.lv])||VTL[st.lv]?.q||20,qR:st=>+(c.vtQ?.[st.lv])||VTL[st.lv]?.q||20,step:()=>1,
  lab:(st,i=st.i)=>`${VTL[st.lv]?.name||''} ${i}강`,labR:(st,k)=>`${VTL[st.lv]?.name||''} ${k}강`,key:(st,i=st.i)=>i,
  test:(st,i=st.i)=>`[보카트리] ${VTL[st.lv]?.name||''} ${i}강`,testR:(st,k)=>`[보카트리] 재시험 ${VTL[st.lv]?.name||''} ${k}강`,max:st=>+(c.vtMax?.[st.lv])||VTL[st.lv]?.max||10}}};
const tracks=s=>['wm','gr',...(s.vt?.on?['vt']:[])];
const cyB=n=>n>0?` <span class="bx w">${n}번째 이월</span>`:'';
// 자기주도 독해 교재 (원장 12/30): 워드마스터처럼 교재·위치·분량을 고르면 마감 때 자동으로 다음 범위
// t: u=Unit 단위(per=Unit당 지문 수, ns=고를 수 있는 Unit 수), m=미니모의고사(5지문/1회 10지문), c=씨뮬 모의고사(Half/1회)
const RBK=[...[1,2,3,4].map(n=>({id:'rs'+n,name:`리딩스마트 Level ${n}`,t:'u',per:4,ns:[1,2]})),...[1,2,3,4].map(n=>({id:'hp'+n,name:`해커스 리딩 PATH Level ${n}`,t:'u',per:2,ns:[1,2,3,4]})),
 {id:'mm1',name:'해커스 미니모의고사 기본 (중3~고1)',t:'m'},{id:'mm2',name:'해커스 미니모의고사 필수 (고1~고2)',t:'m'},{id:'mm3',name:'해커스 미니모의고사 완성 (고2~고3)',t:'m'},
 ...[1,2,3].map(n=>({id:'cg'+n,name:`씨뮬 고${n} 평가원 기출 모의고사`,t:'c',cc:'검정/흰색'})),...[1,2,3].map(n=>({id:'cs'+n,name:`씨뮬 고${n} 사설 모의고사`,t:'c',cc:'파랑'}))];
const rbk=id=>RBK.find(x=>x.id===id);
function rdLabel(r){const b=rbk(r?.b);if(!b)return'';const i=+r.i||1;let t;
 if(b.t==='u'){const n=+r.n||1;t=`Unit ${i}${n>1?`~${i+n-1}`:''} (${n*b.per}지문)`}
 else if(b.t==='m')t=r.n==='f'?`${i}회 (10지문)`:`${i}회 ${r.h?'뒤':'앞'} 5지문`;
 else t=r.n==='f'?`${i}회 풀모의고사`:`${i}회 Half ${r.h?'(29~40번 + 41~45번 장문 선택)':'(1~17번 듣기 선택 + 18~28번)'}`;
 return `[자기주도독해] ${b.name} ${t}`}
function rdAdv(r){const b=rbk(r?.b);if(!b)return r;const i=+r.i||1;
 if(b.t==='u')return{...r,i:i+(+r.n||1)};
 if(r.n==='f')return{...r,i:i+1,h:0};
 return r.h?{...r,i:i+1,h:0}:{...r,h:1}}
const RDs=s=>s.rdb&&rbk(s.rdb.b)?rdLabel(s.rdb):(s.rdT||RD),VCs=s=>s.vcT||VC;
const RDnext=s=>s.rdb&&rbk(s.rdb.b)?rdLabel(rdAdv(s.rdb)):RDs(s);
function rdPick(s,dis){const r=s.rdb||{},b=rbk(r.b),id=s.id;
 let o=`<div class="row" style="margin-top:4px"><select data-rb="b" data-s="${id}" aria-label="자기주도 교재"${dis}><option value="">직접 입력 (교재 목록 밖)</option>${RBK.map((k,j)=>`<option value="${k.id}"${k.id===r.b?' selected':''}>${String(j+1).padStart(2,'0')} ${h(k.name)}${k.cc?` (${k.cc})`:''}</option>`).join('')}</select>`;
 if(b){o+=`<span class="note">${b.t==='u'?'Unit':'회'}</span><input type="number" min="1" max="99" data-rb="i" data-s="${id}" value="${h(r.i||1)}" style="width:70px"${dis}>`;
  o+=b.t==='u'?`<select data-rb="n" data-s="${id}"${dis}>${b.ns.map(n=>`<option value="${n}"${(+r.n||1)===n?' selected':''}>${n}회분 (${n*b.per}지문)</option>`).join('')}</select>`
   :`<select data-rb="n" data-s="${id}"${dis}><option value="h"${r.n!=='f'?' selected':''}>${b.t==='m'?'5지문':'Half'}</option><option value="f"${r.n==='f'?' selected':''}>${b.t==='m'?'1회분 (10지문)':'1회분 (풀모의고사)'}</option></select>${r.n!=='f'?`<select data-rb="h" data-s="${id}"${dis}><option value="0"${!r.h?' selected':''}>${b.t==='m'?'앞 5지문':'1~28번 (듣기 선택)'}</option><option value="1"${r.h?' selected':''}>${b.t==='m'?'뒤 5지문':'29~45번 (장문 선택)'}</option></select>`:''}`}
 o+=`</div>`;
 if(b)o+=`<p class="note" style="margin:4px 0 0">오늘 검사: ${h(rdLabel(r).replace(/^\[[^\]]*\]\s*/,''))} → 다음 과제: ${h(RDnext(s).replace(/^\[[^\]]*\]\s*/,''))} (마감하면 자동으로 넘어가요)</p>`;
 return o}
// 과제 추가(S.en[id].hx): 오늘 과제 검사에서 빠진 과제를 손으로 넣어 오늘 바로 검사 (다음 시간 과제와 무관, 하루 마감 때 비워짐)
const HXc=s=>S.en[s.id]?.hx||[];
// 보카트리 과제(vh)는 과제 검사·과제상태에서 뺌, 테스트란에만 (원장 12/22). 지난 기록 e.vh는 지우지 않음
const HW=s=>[['rd',RDs(s),'자기주도독해'],['vc',VCs(s),'어휘정리'],...HXc(s).map(x=>{const k='x_'+x.id,en=S.en[s.id];if(en)en[k]??={g:'',c:''};return[k,x.t,x.t]})];
const fmtN=n=>Number.isInteger(n)?String(n):String(+n.toFixed(2));

function res(c,v,q){
 if(v===''||v==null)return null;
 if(v==='P')return{pass:true,p:true};
 if(v==='N/A')return{na:true};
 if(c.type==='score'){const n=+v;if(isNaN(n))return null;const pct=Math.round(n/q*100);return{pass:pct>=c.pass,pct,n,q}}
 const r=LET.indexOf(tier(v));if(r<0)return null;return{pass:r<=LET.indexOf(tier(c.min)||'B'),g:v};
}
function rtxt(c,v,q,pr,nr){const r=res(c,v,q);if(!r)return'';if(r.na)return'N/A'+(nr?` (${nr})`:'');if(r.p)return'PASS'+(pr?` (${pr})`:'');return c.type==='score'?`${r.pass?'PASS':'FAIL'} ${r.pct}% [${fmtN(r.n)}/${fmtN(q)}]`:`${r.pass?'PASS':'FAIL'} [${r.g}]`}

// 1차 미통과 뒤 2차(당일 재시험·2차 어휘 정리 등): 재시험 통과 또는 '다음 범위로' 선택이면 통과로 인정
const S2H=['당일 재시험','2차 어휘 정리','오답 노트','기타'];
const s2Ok=(c,s2,q)=>!!s2?.how&&(s2.how==='당일 재시험'?!!res(c,s2.v,q)?.pass:!!s2.go);
const s2Txt=(c,s2,q)=>{if(!s2?.how)return'';const t=s2.how==='당일 재시험'?rtxt(c,s2.v,q):'';return ` → 2차 ${s2.how}${t?' '+t:''}${s2.c?` (${s2.c})`:''}${c.type==='score'&&s2.how!=='당일 재시험'&&s2.go?' · 다음 범위 진행':''}`};
const S2G=['당일 재시험','오답 정리','기타'];
function grS2(s,e,dis){
 const en=e.gr,gv=res(TK().gr,en.v),s2=en.s2||{};
 if(!(gv&&!gv.pass&&!gv.na&&!gv.p)&&!s2.how)return'';
 return`<div class="s2b"><span class="lb"><b>미통과 후 재시험·2차 진행</b> · 결과를 남기면 리포트에 함께 들어가요 (진도는 반 진도대로)</span><div class="row"><span class="seg">${S2G.map(x=>`<button class="${s2.how===x?'on':''}" data-a="s2how" data-s="${s.id}" data-k="gr" data-v="${x}"${dis}>${x}</button>`).join('')}</span></div>`
 +(s2.how==='당일 재시험'?`<div class="row" style="margin-top:6px"><span class="note">재시험 등급</span>${LET.map(x=>`<button class="g${'CDF'.includes(x)?' lo':''}${s2.v===x?' on':''}" data-a="s2g" data-s="${s.id}" data-k="gr" data-v="${x}"${dis}>${x}</button>`).join('')}</div>`:'')
 +(s2.how?`<div class="row" style="margin-top:6px"><input type="text" id="grs2c-${s.id}" data-f="gr.s2.c" data-s="${s.id}" value="${h(s2.c||'')}" placeholder="진행 내용 (예: 틀린 문항 다시 풀고 설명 확인)"${dis}></div>`:'')+`</div>`;
}
const hwMiss=x=>{const tr=tier(x?.g);return tr==='D'||tr==='F'||(x?.g==='N/A'&&!x?.c)};
const HWSTREAK=3;
function calc(s){
 const e=S.en[s.id],T=TK(),ab=e.att==='결석',ex=[],pend=[],out={},miss={};
 for(const k of tracks(s)){
  const c=T[k],st=s[k],en=e[k],step=c.step(st),q=c.type==='score'?c.q(st,en):0;
  let i=st.i,rts=[...(st.rts||[])],f=st.f||0,auto='',fail=false,pn=false,na=false;
  if(ab){if(k==='gr')i=st.i+step;else auto='결석 — 범위 이월'}
  else{
   const r=res(c,en.v,q),s2=en.s2||{},s2ok=c.type==='score'&&r&&!r.pass&&!r.na&&s2Ok(c,s2,q);
   if(r&&!r.pass&&!r.na&&s2.how==='당일 재시험'&&(s2.v===''||s2.v==null)){pend.push(c.short+' 2차 점수');miss[k]=1}
   if(r==null){pend.push(c.short+' 결과');pn=!en.same;miss[k]=1}
   else if(r.na){na=true;auto=`N/A ${en.nr||'미응시'} — 같은 범위 이월`}
   else if(r.pass||s2ok){i=st.i+step;f=0}
   else{fail=true;f++;if(c.pol==='stop'){auto='미통과 — 같은 범위 재시험'}else{i=st.i+step;const kk=c.key(st);if(!rts.includes(kk))rts.push(kk)}}
   for(const ri of(st.rts||[])){const rr=res(c,en.rt?.[ri],c.type==='score'?c.qR(st,ri):0);if(rr==null){pend.push(c.short+' 재시험');miss[k]=1}else if(rr.pass)rts=rts.filter(x=>x!==ri);else ex.push(['재시험 미통과',`${c.short} ${c.labR(st,ri)}`])}
   if(en.same&&!fail)i=st.i;
   // 문법(출제자의 시선)은 미통과·N/A·미입력이어도 반 진도대로 다음 회차 ('같은 범위 유지'를 누를 때만 예외, 원장 12/22)
   if(k==='gr'){i=en.same?st.i:st.i+step;auto='';rts=rts.filter(x=>x!==c.key(st))}
  }
  const o=e.ovr?.[k];
  if(o){i=o.i;rts=o.rts||[]}
  const same=i===st.i&&(!pn||!!o);
  const why=e.ovr?.why||en.why||auto;
  if(same){ex.push(['같은 범위',`${c.short} ${c.lab(st)}${why?' · '+why:''}`]);if(!why){pend.push(c.short+' 이월 사유');miss['why-'+k]=1}}
  if(f>=3)ex.push(['연속 미통과',`${c.short} ${f}회 연속 — 상담 필요`]);
  let b=st.b;
  if(k==='wm'&&o?.b)b=o.b;
  if(k==='wm'&&!ab&&!o&&i>bookDays(st.b)){const nb=nextBook(st.b);if(nb){ex.push(['교재 종료',`${bookOf(st.b).name} 완료 → ${nb.name} Day 1`]);i=1;b=nb.id;rts=[]}else ex.push(['교재 종료',`${bookOf(st.b).name} 완료 — 다음 교재 선택 필요`])}
  if(k!=='wm'&&!ab&&i>c.max(st))ex.push(['교재 종료',`${c.short} ${c.lab(st,c.max(st))} 완료 — 다음 단계 선택 필요`]);
  const cy=i===st.i&&(k!=='wm'||b===st.b)?(st.cy||0)+1:0,rc={};for(const x of rts)rc[x]=(st.rc?.[x]||0)+1;
  out[k]={i,n:step,rts,f,same,why,auto,fail,b,na,cy,rc};
 }
 if(e.att!=='출석'&&!e.mk?.how){pend.push('보충 방식');miss.mk=1}
 if(ab)ex.unshift(['결석','어휘 테스트 이월 · 문법은 다음 회차']);
 else for(const[k,,nm]of HW(s)){const g=e[k].g,tr=tier(g);if(!g){pend.push(nm);miss[k]=1}else if(tr==='D'||tr==='F')ex.push(['과제 부진',`${nm} ${g}`]);else if(g==='N/A')ex.push(['N/A',`${nm} 사유 확인`]);const hs=(s.hwf?.[k]||0)+(g&&hwMiss(e[k])?1:0);if(hs>=HWSTREAK)ex.push(['연속 과제 미완료',`${nm} ${hs}회 연속 — 상담 필요`])}
 const assign=[{key:'a-rd',t:e.rdN||RDnext(s),carry:false},{key:'a-vc',t:VCs(s),carry:false}];
 // 보카트리는 과제에서 빼고 테스트에만 (원장 12/22)
 assign.push({key:'a-gr',t:`[문법] 출제자의 시선 [${s.gr.lv==='gb'?'기본':'실력'} ${out.gr.i}회]${out.gr.same&&out.gr.fail?' 오답 다시 풀기':''}`,carry:out.gr.same});
 const tag=o=>o.same?` (${o.cy}번째 이월${ab||o.na?'':o.fail?' · 재시험':' · 반복'})`:'';
 const tests=[];
 for(const k of tracks(s)){const c=T[k],o=out[k];tests.push({key:k,t:c.test(s[k],o.i,o.b)+tag(o),same:o.same,track:k});for(const x of o.rts)tests.push({key:`rt-${k}-${x}`,t:c.testR(s[k],x)+` (${o.rc[x]}번째 이월)`,same:true})}
 return{e,ex,pend,out,assign,tests,ab,T,miss};
}
const MKOPT={결석:['수요일 보강 수업','수업 영상 시청','개별 클리닉','다음 수업 전 일찍 등원','보충 없음'],지각:['수업 후 남아서 보충','다음 수업 전 일찍 등원','수업 영상 시청','수요일 보강 수업','개별 클리닉','보충 없음'],조퇴:['수업 영상 시청','수요일 보강 수업','개별 클리닉','다음 수업 전 일찍 등원','보충 없음']};
const tm12=t=>{if(!t)return'';const[a,b]=t.split(':').map(Number);return`${a<12?'오전':'오후'} ${a%12||12}:${String(b).padStart(2,'0')}`};
const mkWhen=m=>[m?.when?md(m.when):'',tm12(m?.time)].filter(Boolean).join(' ');
const attTxt=e=>e.att+(e.att==='지각'&&e.mk?.min?` (${e.mk.min}분)`:'')+(e.att==='조퇴'&&e.mk?.min?` (${e.mk.min} 귀가)`:'');
const mkLine=e=>{const m=e.mk||{};if(!m.how||m.how==='보충 없음')return'';return[mkWhen(m),m.how].filter(Boolean).join(' · ')+(m.memo?` (${m.memo})`:'')};
const clsEnd=()=>{const c=(CLASSES||[]).find(x=>x.id===(CID||'main'));return(c&&tOf(c)==='e')?'19:30':'22:00'};
const nextWed=from=>{const d=pd(from);for(let j=1;j<=7;j++){d.setDate(d.getDate()+1);if(d.getDay()===3)return fd(d)}return from};
const mkItems=()=>{
 const L=[];
 for(const s of S.students){const e=S.en[s.id];if(e.att!=='출석'&&e.mk?.how&&e.mk.how!=='보충 없음')L.push({id:`${S.date}_${s.id}`,live:true,sid:s.id,name:s.name,from:S.date,att:attTxt(e),how:e.mk.how,when:e.mk.when||'',time:e.mk.time||'',memo:e.mk.memo||'',vids:e.vids||[],done:!!e.mk.done})}
 for(const x of(S.mk||[]))if(!L.some(y=>y.id===x.id))L.push(x);
 return L;
};
// 선생님 메시지 = 반 공통(버튼으로 켜고 끔) + 개별 작성(추가 버튼). 둘 다 켜면 둘 다 나감 (원장 12/22)
const tmCom=e=>e.tmC??(e.tmM?e.tmM==='c':true);
const tmParts=e=>[e.tmM==='n'?'':(e.tm||'').trim(),tmCom(e)?(S.tmsg||'').trim():''].filter(Boolean);
const tmOf=e=>tmParts(e).join('\n');
// 발송 화면에서 직접 고친 최종 문구가 있으면 그것을 보냄 (e.fin)
const FINED=new Set();
const finMsg=s=>{const f=S.en[s.id]?.fin;return typeof f==='string'&&f.trim()?f:msg(s)};
function msg(s){
 const r=calc(s),e=r.e,T=r.T,L=[];
 L.push('안녕하세요, PIF영어학원 일일 리포트입니다. ',`◆ ${md(S.date)} ${s.name} 학생 `,'＊(등하원 문자 자동발송) ');
 if(e.att!=='출석'){L.push('',`◆ 출결 : ${attTxt(e)}`);const ml=mkLine(e);if(ml&&e.mk?.rep!==false)L.push(`   보충 : ${ml}`)}
 const vd=e.vids||[];if(vd.length)L.push('',`◆ 보충 강의${e.att==='결석'?' (결석한 수업)':''}`,...vidLines(s,vd));
 L.push('','◆ 과제상태  : ');
 HW(s).forEach(([k,n],j)=>L.push(`(${j+1}) ${n} : ${r.ab?'결석':e[k].g==='P'?'PASS'+(e[k].pr?` (${e[k].pr})`:''):e[k].g+(e[k].c?` (${e[k].c})`:'')}`));
 L.push('','◆ 단어 및 리뷰 테스트 : ');let n=1;
 for(const k of tracks(s)){
  const c=T[k],st=s[k],en=e[k],q=c.type==='score'?c.q(st,en):0;
  L.push(`(${n++}) ${c.test(st)} : ${r.ab?(k==='gr'?'결석 (반 진도대로 다음 회차 진행)':'결석 (다음 시간 응시)'):rtxt(c,en.v,q,en.pr,en.nr)+(en.v!=='P'&&en.v!=='N/A'&&en.c?` (${en.c})`:'')+(en.v!=='P'&&en.v!=='N/A'&&res(c,en.v,q)&&!res(c,en.v,q).pass?s2Txt(c,en.s2,q):'')}`);
  for(const ri of(st.rts||[]))L.push(`(${n++}) ${c.short} 재시험 ${c.labR(st,ri)} : ${r.ab?'결석':rtxt(c,en.rt?.[ri],c.type==='score'?c.qR(st,ri):0)}`);
 }
 if(e.note)L.push('',`*피드백 : ${e.note}`);
 L.push('','◆ 수업 내용',S.lesson||'(선생님 작성 전)');
 if(r.ab)L.push('','※ 오늘 결석하여 어휘 테스트는 다음 시간으로 이월되고, 문법(출제자의 시선)은 반 진도에 맞춰 다음 회차로 진행합니다. 과제는 아래대로 해 와 주세요.');
 const tp=tmParts(e);for(const x of tp)L.push('','* '+x);
 L.push('','◆ 다음시간 과제 ',...r.assign.map((a,j)=>`(${j+1}) ${a.t}`),...(e.rdBuy?['',`※ 자기주도독해 교재를 다 끝내서 새 교재가 필요해요.${e.rdN?` (${e.rdN.replace(/^\[[^\]]*\]\s*/,'')})`:''} 구매 후 다음 시간부터 수행해 주세요.${typeof e.rdBuy==='string'?' '+e.rdBuy:''}`]:[]),'','◆ 다음 수업시간 테스트',...r.tests.map((a,j)=>`(${j+1}) ${a.t}`),'','*[PIF영어 학습통합웹] ','https://pif-hub.vercel.app');
 return L.join('\n');
}
const nextDay=s=>{const d=pd(s);for(let j=0;j<14;j++){d.setDate(d.getDate()+1);if(S.cls.days.includes(d.getDay()))return fd(d)}return fd(d)};
const all=()=>S.students.map((s,ix)=>({s,r:calc(s),ix}));
const stageIx=()=>{if(S.stage==='send')return S.students.every(s=>S.en[s.id].sent)?4:3;return S.taDone?2:0};
const col=ix=>SC[ix%SC.length];

function head(){
 const L=CLASSES.length?CLASSES:[{id:'main',name:S?.cls?.name||'반',grp:''}],cur=CID||'main';
 const grps=[...new Set(L.map(c=>c.grp||''))];
 $('clssel').innerHTML=grps.map(g=>{const opts=L.filter(c=>(c.grp||'')===g).map(c=>`<option value="${h(c.id)}"${c.id===cur?' selected':''}>${h(c.name)}</option>`).join('');return g?`<optgroup label="${h(g)}">${opts}</optgroup>`:opts}).join('');
 $('clssel').disabled=local||L.length<2;
 $('sub').innerHTML=S?`${h(md(S.date))} 수업 · <button type="button" class="rlink" id="rosterbtn" aria-haspopup="dialog">학생 ${S.students.length}명 <span aria-hidden="true">›</span></button>${local?' · 미리보기 모드(저장 안 됨)':''}`:(loaded?'저장된 반이 없어요':'불러오는 중…');
 if(S&&location.hash==='#timetable'&&!head._tt){head._tt=1;setTimeout(()=>$('rosterbtn')?.click(),0)}
 const ix=S?stageIx():-1;
 [...$('steps').children].forEach((li,j)=>li.className=j<ix?'done':j===ix?'now':'');
 if(!S){$('stat').innerHTML='';return}
 const A=all(),done=A.filter(x=>!x.r.pend.length).length,exn=A.filter(x=>x.r.ex.length).length,wait=A.filter(x=>x.r.ex.length&&!x.r.e.ok).length,sent=A.filter(x=>x.r.e.sent).length;
 if($('roster')?.open)drawRoster();
 $('stat').innerHTML=`<span><b>${done}/${A.length}</b>입력 완료</span><span><b>${exn}</b>예외</span><span><b>${wait}</b>승인 대기</span><span><b>${sent}/${A.length}</b>발송</span>`;
}
// 학생 카드 머리: 번호·이름을 학생별 색 띠로 구분
const cardHead=(s,ix,right)=>`<div class="sh"><span class="num">${ix+1}</span><span class="name">${h(s.name)}</span><span class="shr">${right||''}</span></div>`;
// 다음 과제·테스트: 이월·반복 줄은 노란색 + 오른쪽 사유 메모
function nextBox(s,r,edit){
 const e=r.e,mk=S.ui?.miss;
 const memo=(x,trackWhy)=>{
  if(trackWhy){const o=r.out[x.track],req=e[x.track].same&&!o.fail&&!r.ab,mm=mk&&r.miss['why-'+x.track];
   return edit?`<input type="text" class="${mm?'missf':''}" id="why-${s.id}-${x.track}" data-f="${x.track}.why" data-s="${s.id}" value="${h(e[x.track].why)}" placeholder="${h(req?'이월 사유 (필수)':'사유 메모 · '+o.auto)}">`:`<em>${h(o.why||'사유 없음')}</em>`}
  const v=e.memo?.[x.key]||'';
  return edit?`<input type="text" id="memo-${s.id}-${x.key}" data-f="memo.${x.key}" data-s="${s.id}" value="${h(v)}" placeholder="이월 사유 메모">`:(v?`<em>${h(v)}</em>`:'');
 };
 const line=(x,j,flag,trackWhy)=>`<li class="${flag?'same':''}"><span>(${j+1}) ${h(x.t)}</span>${flag?memo(x,trackWhy):''}</li>`;
 const rdUI=edit?rdNext(s,e):'';
 return `<div class="next"><b>다음 테스트</b><ul>${r.tests.map((x,j)=>line(x,j,x.same,!!x.track)).join('')}</ul><div style="margin-top:8px"><b>다음 과제</b></div><ul>${r.assign.map((a,j)=>line(a,j,a.carry,false)).join('')}</ul>${rdUI}</div>`;
}
// 자기주도 교재 바꾸기: 다음 시간 과제만 바뀌고(오늘 검사는 그대로), 하루 마감 때 학생 교재로 저장. 교재 목록은 모든 반이 같이 씀 (cfg/rdlib)
let RDL=null;
async function loadRdl(){if(!db||local){RDL=RDL||[RD];return}try{const d=await db.doc('cfg/rdlib').get();RDL=d.exists&&Array.isArray(d.data().list)?d.data().list:[RD]}catch(e){RDL=[RD]}render()}
function saveRdl(){if(!db||local)return;db.doc('cfg/rdlib').set({list:RDL,at:new Date().toISOString()}).catch(()=>toast('교재 목록 저장 실패'))}
function rdNext(s,e){
 if(RDL==null){loadRdl();return''}
 const cur=e.rdN||RDnext(s),L=[...new Set([...RDL,...S.students.filter(x=>!x.rdb).map(RDs)])],id=s.id,op=GRO===id+'rdn'||!!e.rdN||!!e.rdBuy;
 return`<details class="nbd grd rdn" data-gro="${id}rdn"${op?' open':''}><summary><span>자기주도 교재 바꾸기 · 구매 안내${e.rdN?' <span class="bx w">교재 바뀜</span>':''}${e.rdBuy?' <span class="bx w">구매 안내</span>':''}</span><span class="cap"></span></summary>
 <p class="note" style="margin:6px 0">교재를 다 끝낸 학생은 다음 시간 과제를 새 교재로 바꿔요. 오늘 과제 검사는 그대로예요.</p>
 <div class="chips">${L.map(t=>`<button class="chip${cur===t?' on':''}" data-a="rdpick" data-s="${id}" data-v="${h(t)}">${h(t.replace(/^\[[^\]]*\]\s*/,''))}</button>`).join('')}</div>
 <div class="row" style="margin-top:6px"><input type="text" id="rdn-${id}" placeholder="목록에 없으면 직접 입력 (예: [자기주도독해] 수능특강 영어독해 1강)"><button class="btn s" data-a="rdnew" data-s="${id}">이 교재로 + 목록에 저장</button></div>
 <div class="row" style="margin-top:6px"><button class="btn s${e.rdBuy?' on':''}" data-a="rdbuy" data-s="${id}">${e.rdBuy?'✓ 교재 구매 안내 넣음':'교재 구매 안내 넣기'}</button>${e.rdN?`<button class="btn s" data-a="rdreset" data-s="${id}">원래 교재로</button>`:''}<span class="note">리포트 다음시간 과제 아래에 안내 문구가 들어가요</span></div>
 ${L.length>1?`<details class="ggo"><summary>교재 목록 정리</summary><ul class="gel">${RDL.map((t,j)=>`<li><span>${h(t)}</span>${t===RD?'':`<button class="btn s xs" data-a="rddel" data-v="${j}">빼기</button>`}</li>`).join('')}</ul></details>`:''}</details>`;
}
function badges(r){
 return (r.ex.map(x=>`<span class="bx">${h(x[0])}</span>`).join('')+r.pend.map(p=>`<span class="bx p">${h(p)} 미입력</span>`).join(''))||'<span class="bx ok">자동 확정</span>';
}
function gradeRow(sid,k,cur,dis,na){
 const tr=tier(cur),isL=LET.includes(tr),m=isL?cur.slice(1):'';
 let o=LET.map(l=>`<button class="g${'CDF'.includes(l)?' lo':''}${tr===l?' on':''}" data-a="gl" data-s="${sid}" data-k="${k}" data-v="${l}"${dis}>${l}</button>`).join('');
 if(isL&&tr!=='F')o+=`<span class="seg pm">${[['+','+'],['','0'],['-','−']].map(([v,t])=>`<button class="${m===v?'on':''}" data-a="gm" data-s="${sid}" data-k="${k}" data-v="${v}" aria-label="${t==='0'?'기호 없음':t}"${dis}>${t}</button>`).join('')}</span>`;
 o+=`<button class="g ps${cur==='P'?' on':''}" data-a="gl" data-s="${sid}" data-k="${k}" data-v="P"${dis}>PASS</button>`;
 if(na)o+=`<button class="g na${cur==='N/A'?' on':''}" data-a="gl" data-s="${sid}" data-k="${k}" data-v="N/A"${dis}>N/A</button>`;
 return `<div class="row">${o}</div>`;
}
const passWhy=(sid,k,v,dis)=>`<div class="row" style="margin-top:8px"><input type="text" id="pr-${sid}-${k}" data-f="${k}.pr" data-s="${sid}" value="${h(v||'')}" placeholder="PASS 사유 (선택) · 예: 보충수업에서 확인함"${dis}></div>`;
const naWhy=(sid,k,v,dis)=>`<div class="na-box"><span class="lb"><b>N/A 사유</b> · 같은 범위가 다음 시간으로 이월돼요</span><div class="chips">${NAR.map(x=>`<button class="chip${v===x?' on':''}" data-a="nr" data-s="${sid}" data-k="${k}" data-v="${x}"${dis}>${x}</button>`).join('')}</div><div class="row" style="margin-top:6px"><input type="text" id="nr-${sid}-${k}" data-f="${k}.nr" data-s="${sid}" value="${h(NAR.includes(v)?'':v||'')}" placeholder="기타 사유 직접 입력"${dis}></div></div>`;
const nick=s=>{const g=s.name.length>2?s.name.slice(1):s.name,c=g.charCodeAt(g.length-1)-0xAC00;return g+(c>=0&&c<11172&&c%28?'이':'')};
function warm(s,r){
 const e=r.e,nk=nick(s),L=[],T=r.T;
 if(r.ab){L.push(`${nk}가 오늘 결석해서 아쉬웠어요. 놓친 부분은 다음 시간에 꼭 챙길게요.`);return L}
 const nn=x=>x?.na?null:x,w=nn(res(T.wm,e.wm.v,T.wm.q(s.wm,e.wm))),g=nn(res(T.gr,e.gr.v)),v=s.vt?.on?nn(res(T.vt,e.vt.v,T.vt.q(s.vt,e.vt))):null,hw=HW(s).map(([k])=>tier(e[k].g));
 if(w&&!w.p&&w.pass&&w.pct>=95)L.push(`${nk}가 단어 시험을 거의 만점으로 통과했어요. 칭찬 많이 해 주세요!`);
 else if(w&&w.pass)L.push(`${nk}가 단어를 꾸준히 잘 챙기고 있어요.`);
 if(w&&!w.pass)L.push(`이번 단어 범위가 조금 어려웠어요. 다음 시간 재시험 준비를 같이 응원해 주세요.`);
 if(g&&g.pass&&tier(g.g)==='A')L.push(`${nk}가 문법 리뷰에서 서답형까지 정확하게 해냈어요.`);
 if(g&&!g.pass)L.push(`문법은 아직 헷갈리는 부분이 있어서 수업에서 한 번 더 짚어 줄게요.`);
 if(v&&v.pass&&!v.p)L.push(`보카트리 어원 추리를 아주 잘 해내고 있어요.`);
 if(hw.every(x=>x==='A'||x==='P'))L.push(`과제를 정말 성실하게 해 와서 수업 시간에 칭찬했어요.`);
 if(hw.some(x=>x==='D'||x==='F'))L.push(`과제를 끝까지 해 오는 습관을 같이 만들어 가고 있어요. 집에서도 한 번 물어봐 주세요.`);
 L.push(`오늘도 끝까지 집중해서 잘 따라왔어요.`);
 return L;
}
function newBookForm(sid){
 const k=sid||'set';
 return `<div class="nbf"><span class="lb"><b>기타 어휘책 추가</b> · 능률보카, 어휘끝 등</span><div class="row"><input type="text" id="nb-name-${k}" placeholder="교재 이름 (예: 능률보카 어원편)"><input type="text" id="nb-ed-${k}" placeholder="판·연도 (선택)" style="flex:0 1 140px"><input type="number" id="nb-days-${k}" placeholder="Day 수" style="width:96px"><button class="btn r" data-a="addbook" data-s="${sid||''}">추가</button>${sid?`<button class="btn s" data-a="nbclose">취소</button>`:''}</div></div>`;
}
// 피드백: 조교가 학생 카드 안에서 작성 (리포트에서는 과제·리뷰테스트 결과 바로 아래)
function noteBlock(s,r,dis){
 const e=r.e,v=e.note||'',sk=!!e.noteSkip,gid=s.id+'fb',edit=S.ui?.gre?.[gid];
 const auto=warm(s,r),sel=GRSEL?grAll().filter(x=>GRSEL.includes(x.id)&&trOf(x)==='fb'):[];
 const on=t=>v.includes(t)?' on':'';
 const chipsHtml=`<div class="chips grcs">${auto.map(c=>`<button class="chip auto${on(c)}" data-a="warm" data-s="${s.id}" data-v="${h(c)}"${dis||(sk?' disabled':'')}><small class="ctag">자동</small> ${h(c)}</button>`).join('')}${sel.map(x=>`<button class="chip${on(x.t)}${tone(x,'fb')}" data-a="grc" data-s="${s.id}" data-k="fb" data-v="${h(x.id)}"${dis||(sk?' disabled':'')}>${h(x.t)}</button>`).join('')}</div>`;
 const editHtml=`<ul class="gel">${sel.map(x=>`<li><span>${h(x.t)}</span>${grDelBtn(x.id,dis)}</li>`).join('')||'<li class="note">추가한 문구가 없어요. 자동 추천 문구는 결과에 맞춰 저절로 바뀌어요.</li>'}</ul>${grAddForm('ga-'+gid,'fb','',dis)}`;
 const open=GRO===gid;
 return `<div class="blk note-blk"><span class="lb"><b>조교 피드백</b> · ${h(s.name)} 오늘 결과에 한 줄, 선택 · 리포트에서 테스트 결과 바로 아래에 들어가요</span>
 <div class="row"><input type="text" id="note-${s.id}" data-n="1" data-s="${s.id}" value="${h(v)}" placeholder="${sk?'오늘은 피드백 없이 보내요':'직접 쓰거나 아래에서 골라요'}"${dis||(sk?' disabled':'')}></div>
 <div class="fbx">
  <div class="fbb b1"><details class="nbd grd" data-gro="${gid}"${open?' open':''}><summary><span><b>자주 쓰는 문구</b> ${auto.length+sel.length}개</span><span class="cap"></span></summary>${edit?editHtml:chipsHtml}${dis?'':`<div class="gtools"><button class="btn s xs" data-a="gre" data-v="${gid}">${edit?'편집 끝내기':'문구 편집'}</button></div>`}</details></div>
  <div class="row fbsm"><button class="btn s xs" data-a="ainote" data-s="${s.id}"${dis||(sk?' disabled':'')}>AI 피드백 만들기</button><button class="btn s xs${sk?' on':''}" data-a="noteskip" data-s="${s.id}"${dis}>${sk?'Skip 해제':'Skip (피드백 없이)'}</button>${sk?'<span class="note">이 학생은 오늘 피드백 줄 없이 보내요</span>':''}</div>
 </div></div>`;
}
const chTone=c=>{for(const g of['A','B'])if(CH[g]?.includes(c))return' gd';for(const g of['C','D','F'])if(CH[g]?.includes(c))return' bd';return''};
function chips(sid,k,list,cur,dis){
 return `<div class="chips">${list.map(c=>`<button class="chip${cur===c?' on':''}${chTone(c)}" data-a="chip" data-s="${sid}" data-k="${k}" data-v="${h(c)}"${dis}>${h(c)}</button>`).join('')}</div>`;
}
function sameBtn(s,k,r,dis){
 const en=r.e[k],o=r.out[k];
 if(r.ab||o.fail)return'';
 return `<div class="chips"><button class="chip${en.same?' on':''}" data-a="same" data-s="${s.id}" data-k="${k}"${dis}>같은 범위 유지</button></div>`;
}
const mcls=(r,k)=>S.ui?.miss&&r.miss[k]?' miss':'';
// 점수형 테스트(워드마스터·보카트리) 점수 줄
const HXO=new Set();
function hxBlock(s,dis){
 const L=HXc(s);
 if(!L.length&&!HXO.has(s.id))return`<div class="blk hxb"><button class="btn s xs" data-a="hxopen" data-s="${s.id}"${dis}>+ 과제 추가</button> <span class="note">오늘 검사할 과제가 위에 없을 때</span></div>`;
 return`<div class="blk hxb"><span class="lb"><b>+ 과제 추가</b> · 오늘 검사할 과제가 위 목록에 없으면 여기서 넣고 바로 검사해요</span>${L.length?`<ul class="gel">${L.map(x=>`<li><span>${h(x.t)}</span><button class="btn s xs" data-a="hxdel" data-s="${s.id}" data-v="${h(x.id)}"${dis}>빼기</button></li>`).join('')}</ul>`:''}
 <div class="row" style="margin-top:6px"><input type="text" id="hx-${s.id}" placeholder="예: [구문의 지도] Ch 05 Unit 03 (p208~209)"${dis}></div>
 <div class="row" style="margin-top:6px"><button class="btn s" data-a="hxadd" data-s="${s.id}"${dis}>이 학생만 추가</button><button class="btn s" data-a="hxadd" data-s="${s.id}" data-v="all"${dis}>반 전체에 추가</button></div></div>`;
}
function scoreRow(s,k,r,dis){
 const c=r.T[k],st=s[k],en=r.e[k],q=c.q(st,en);
 let o=`<div class="row"><input type="number" inputmode="decimal" step="0.5" min="0" max="${q}" id="${k}-${s.id}" data-f="${k}.v" data-s="${s.id}" value="${h(en.v==='P'||en.v==='N/A'?'':en.v)}" placeholder="점수"${dis||(en.v==='P'||en.v==='N/A'?' disabled':'')}> / <span data-q="${s.id}-${k}">${fmtN(q)}</span><button class="g ps${en.v==='P'?' on':''}" data-a="tp" data-s="${s.id}" data-k="${k}" data-v="P"${dis}>PASS</button><button class="g na${en.v==='N/A'?' on':''}" data-a="tp" data-s="${s.id}" data-k="${k}" data-v="N/A"${dis}>N/A</button> <span class="res" data-r="${s.id}-${k}">${h(en.v==='P'||en.v==='N/A'?'':rtxt(c,en.v,q))}</span></div>${en.v==='P'?passWhy(s.id,k,en.pr,dis):en.v==='N/A'?naWhy(s.id,k,en.nr,dis):''}`;
 const r1=res(c,en.v,q),s2=en.s2||{};
 if(r1&&!r1.pass&&!r1.na&&!r1.p||s2.how){
  const r2=s2.how==='당일 재시험'?res(c,s2.v,q):null;
  o+=`<div class="s2b"><span class="lb"><b>1차 미통과 후 2차 진행</b> · 당일 재시험이나 2차 어휘 정리 등 이어서 한 것을 남겨요</span><div class="row"><span class="seg">${S2H.map(x=>`<button class="${s2.how===x?'on':''}" data-a="s2how" data-s="${s.id}" data-k="${k}" data-v="${x}"${dis}>${x}</button>`).join('')}</span></div>`
  +(s2.how==='당일 재시험'?`<div class="row" style="margin-top:6px"><span class="note">2차 점수</span><input type="number" inputmode="decimal" step="0.5" min="0" max="${q}" id="${k}s2-${s.id}" data-f="${k}.s2.v" data-s="${s.id}" value="${h(s2.v??'')}" placeholder="점수"${dis}> / ${fmtN(q)} <span class="res ${r2?(r2.pass?'pass':'fail'):''}">${r2?(r2.pass?'2차 PASS · 다음 범위로':'2차도 미통과 · 같은 범위'):''}</span></div>`:s2.how?`<div class="row" style="margin-top:6px"><button class="btn s${s2.go?' on':''}" data-a="s2go" data-s="${s.id}" data-k="${k}"${dis}>${s2.go?'✓ 통과로 보고 다음 범위로':'통과로 보고 다음 범위로'}</button><span class="note">${s2.go?'다음 시간에 다음 범위를 봐요':'안 누르면 같은 범위를 다시 봐요'}</span></div>`:'')
  +(s2.how?`<div class="row" style="margin-top:6px"><input type="text" id="${k}s2c-${s.id}" data-f="${k}.s2.c" data-s="${s.id}" value="${h(s2.c||'')}" placeholder="진행 내용 (예: 틀린 단어 3번씩 쓰고 구두 확인)"${dis}></div>`:'')+`</div>`;
 }
 for(const ri of(st.rts||[]))o+=`<div class="row" style="margin-top:8px"><span class="lb" style="margin:0">재시험 ${h(c.labR(st,ri))}${cyB(st.rc?.[ri])}</span><input type="number" inputmode="decimal" step="0.5" id="${k}rt-${s.id}-${ri}" data-f="${k}.rt.${ri}" data-s="${s.id}" value="${h(en.rt?.[ri]??'')}"${dis}> / ${fmtN(c.qR(st,ri))}</div>`;
 return o;
}

function taBox(dis){
 const cur=S.ta?.name||'',sub=isSub(),mk=S.ui?.miss&&!cur;
 return `<section class="card tab${mk?' missc':''}"><span class="lb"><b>오늘 작성 조교</b>${cur?` · ${h(cur)}${sub?' <span class="bx w">대타</span>':''}`:' · 이름을 골라야 제출할 수 있어요'}</span><div class="chips" style="margin-top:0">${(S.cfg.tas||[]).map(t=>`<button class="chip${cur===t.name?' on':''}" data-a="ta" data-v="${h(t.name)}"${dis}>${h(t.name)}${t.role?` <span class="note">${h(t.role)}</span>`:''}</button>`).join('')}</div><div class="row" style="margin-top:8px"><input type="text" id="ta-new" placeholder="명단에 없으면 이름 입력 (대타 등)" value="${h((S.cfg.tas||[]).some(t=>t.name===cur)?'':cur)}"${dis}><button class="btn s" data-a="tanew"${dis}>이 이름으로</button></div></section>`;
}
function setupNote(){return S?.setup?`<section class="card hlnote" style="margin-bottom:12px"><b>지난 일일리포트에서 진도를 불러온 반이에요.</b> 학생 명단은 구글시트, 다음 테스트 범위(워드마스터 Day·문법 회차·보카트리 강)와 개인 과제는 ${h(S.setupFrom||'마지막 일일리포트')}의 '다음 수업' 내용으로 맞춰 두었어요. 한 번 훑어보고 다르면 고쳐 주세요. <button class="btn s" data-a="setupok">다 맞췄어요</button></section>`:''}
function mkBlock(s,r,dis){
 const e=S.en[s.id];if(e.att==='출석')return'';
 const m=e.mk||{},opts=MKOPT[e.att]||MKOPT['결석'];
 return`<div class="blk mkb${mcls(r,'mk')}" data-mk="1"><span class="lb"><b>${h(e.att)} · 보충</b> 방식과 일시를 남기면 리포트와 선생님 리마인드에 들어가요</span>
 ${e.att==='지각'?`<div class="row" style="margin-bottom:8px"><span class="note">늦은 시간</span><input type="number" min="1" inputmode="numeric" id="mkmin-${s.id}" data-mkf="min" data-s="${s.id}" value="${h(m.min||'')}" placeholder="분" style="max-width:90px"${dis}><span class="note">분</span></div>`:''}
 ${e.att==='조퇴'?`<div class="row" style="margin-bottom:8px"><span class="note">귀가 시각</span><input type="time" id="mkmin-${s.id}" data-mkf="min" data-s="${s.id}" value="${h(m.min||'')}"${dis}></div>`:''}
 <div class="chips">${opts.map(o=>`<button class="chip${m.how===o?' on':''}" data-a="mkhow" data-s="${s.id}" data-v="${h(o)}"${dis}>${h(o)}</button>`).join('')}</div>
 ${m.how&&m.how!=='보충 없음'?`<div class="row" style="margin-top:8px"><input type="date" id="mkw-${s.id}" data-mkf="when" data-s="${s.id}" value="${h(m.when||'')}" aria-label="보충 날짜"${dis}><input type="time" id="mkt-${s.id}" data-mkf="time" data-s="${s.id}" value="${h(m.time||'')}" aria-label="보충 시간"${dis}></div>
 <div class="row" style="margin-top:8px"><input type="text" id="mkm-${s.id}" data-mkf="memo" data-s="${s.id}" value="${h(m.memo||'')}" placeholder="메모 (예: 영상 링크 카톡 발송, 테스트 함께 응시)"${dis}></div>
 <label class="note" style="display:flex;gap:6px;align-items:center;margin-top:8px"><input type="checkbox" data-mkrep="1" data-s="${s.id}"${m.rep!==false?' checked':''}${dis}> 학부모 리포트에 보충 안내 넣기</label>`:''}</div>`;
}
// 보충 영상 — 구문의 지도 강의 (유튜브 재생목록에서 자동으로 읽음, /shared/synvid.js)
let SYV=null,SYVE='';
// 통합앱 학생 연결: 이름으로 찾고(같은 이름이 여럿이면 월금/화목으로 좁힘), 그래도 여럿이면 직접 고름(s.hub)
let HUBSTU=null;
let HUBCLS=null;
(async()=>{try{const[r,c]=await Promise.all([window.RP?.sb?.rpc('rp_hub_students'),window.RP?.sb?.rpc('rp_hub_classes')]);if(c&&!c.error)HUBCLS=c.data||[];if(r&&!r.error){HUBSTU=r.data||[];if(S)render()}}catch(er){}})();
const nmK=t=>String(t||'').replace(/\s+/g,'');
const hubCands=s=>(HUBSTU||[]).filter(y=>nmK(y.name)===nmK(s.name));
function hubOf(s){
 if(!HUBSTU||!s)return null;
 if(s.hub){const x=HUBSTU.find(y=>y.id===s.hub);if(x)return x}
 const L=hubCands(s);if(L.length<=1)return L[0]||null;
 const c=(CLASSES||[]).find(x=>x.id===CID),g=((c?.grp||'')+(c?.name||'')).match(/월금|화목/)?.[0];
 const L2=g?L.filter(y=>(y.class_name||'').includes(g)):L;return L2.length===1?L2[0]:null;
}
// 반 기본 편: 연결된 학생들의 편 중 많은 쪽
function clsEd(){const n={beacon:0,compass:0};for(const x of S.students){const h=hubOf(x);if(h)n[h.edition==='compass'?'compass':'beacon']++}return n.compass>n.beacon?'compass':n.beacon?'beacon':''}
// 리포트 반 이름 → 통합앱 반 (파운데이션/인터/예비고1 + 월금/화목) 편이 하나로 정해지면 그 편
const CKW=[[/파운데이션/,/foundation|파운데이션/i],[/인터/,/inter|인터/i],[/프라임|예비고1/,/예비고1|prime|프라임/i]];
function clsEdMap(){const c=(CLASSES||[]).find(x=>x.id===CID);if(!c||!HUBCLS)return'';const nm=c.name||'',g=((c.grp||'')+nm).match(/월금|화목/)?.[0],kw=CKW.find(k=>k[0].test(nm));if(!kw)return'';const eds=[...new Set(HUBCLS.filter(x=>kw[1].test(x.name)&&(!g||x.name.includes(g))).map(x=>x.edition))];return eds.length===1?eds[0]:''}
const edDef=s=>S.ui?.ved?.[s.id]||hubOf(s)?.edition||clsEdMap()||clsEd()||'beacon';
async function syncMk(sid){
 const s=stu(sid),e=S.en[sid],hs=hubOf(s);if(!s||!e||!hs||!window.RP?.sb)return;
 const vids=(e.vids||[]).map(x=>({id:x.id,t:x.t,ed:x.ed||null,unit:x.unit||null}));
 const{error}=await RP.sb.rpc('rp_makeup_set',{p_student:hs.id,p_day:S.date,p_videos:vids,p_reason:e.att==='출석'?'보충':e.att});
 if(error)toast('학습앱 보충 강의 저장 실패: '+(error.message||''));
}
// 리포트 문구: 학습앱과 연결된 학생은 앱에서 보라고 안내(유튜브 링크 없음), 연결 안 된 학생만 링크
function vidLines(s,vd){const hs=hubOf(s);return hs?[...vd.map(x=>`▶ ${x.t}`),'→ PIF 학습통합웹 홈 화면 맨 위 [보충 강의]에서 바로 볼 수 있어요.']:vd.flatMap(x=>[`▶ ${x.t}`,`https://youtu.be/${x.id}`])}
function loadSyv(){if(SYV||SYVE||!window.SYNV)return;SYV='loading';SYNV.load().then(v=>{SYV=v;render()}).catch(er=>{SYV=null;SYVE=er?.message||'네트워크 오류';render()})}
function vidBlock(s,dis){
 const e=S.en[s.id],V=e.vids||[],ab=e.att!=='출석',open=ab||V.length||S.ui?.vo?.[s.id];
 if(!open)return`<div class="blk"><button class="btn s" data-a="vopen" data-s="${s.id}"${dis}>+ 보충 영상 보내기 (구문의 지도 강의)</button></div>`;
 loadSyv();
 const ed=edDef(s),want=e.mk?.how==='수업 영상 시청'&&!V.length,hs=hubOf(s),cands=hubCands(s);
 let o=`<div class="blk vdb"><span class="lb"><b>🎬 보충 강의</b> 고르면 학생 학습앱 홈에 바로 떠요${want?' · <b class="vwant">수업 영상 시청으로 정했어요. 보낼 강의를 골라 주세요</b>':''}</span>`;
 if(HUBSTU)o+=hs?`<div class="vlink ok">📱 ${h(hs.name)} · ${h(hs.class_name)} 학습앱과 연결됨 (${hs.edition==='compass'?'COMPASS':'BEACON'})</div>`
  :`<div class="vlink no">통합앱 학생과 연결되지 않아 학습앱에는 안 떠요. 리포트에는 유튜브 링크로 나가요.${cands.length>1?` <select data-hubpick="${s.id}"${dis}><option value="">같은 이름 학생 고르기</option>${cands.map(y=>`<option value="${h(y.id)}">${h(y.name)} · ${h(y.class_name)}</option>`).join('')}</select>`:''}</div>`;
 if(V.length)o+=`<ul class="vsel">${V.map(x=>`<li><a href="https://youtu.be/${h(x.id)}" target="_blank" rel="noopener">▶ ${h(x.t)}</a><button class="btn s" data-a="vdel" data-s="${s.id}" data-v="${h(x.id)}"${dis} aria-label="이 영상 빼기">✕</button></li>`).join('')}</ul>`;
 o+=`<div class="chips" style="margin-top:6px">${['beacon','compass'].map(k=>`<button class="chip${ed===k?' on':''}" data-a="ved" data-s="${s.id}" data-v="${k}">${k==='beacon'?'BEACON 심화':'COMPASS 기본'}</button>`).join('')}</div>`;
 if(!Array.isArray(SYV)){o+=SYVE?`<p class="note">영상 목록을 불러오지 못했어요 (${h(SYVE)}). <button class="btn s" data-a="vretry">다시 불러오기</button></p>`:`<p class="note">영상 목록 불러오는 중…</p>`}
 else{const L=SYV.filter(x=>x.ed===ed);o+=L.length?`<div class="vgrid">${L.map(x=>{const on=V.some(y=>y.id===x.id);return`<button class="vit${on?' on':''}" data-a="vtog" data-s="${s.id}" data-v="${h(x.id)}"${dis}><b>${on?'✓ ':''}${h(SYNV.code(x)||'영상')}</b><span>${h(x.name)}</span></button>`}).join('')}</div>`:`<p class="note">아직 올라온 ${ed==='beacon'?'BEACON':'COMPASS'} 강의 영상이 없어요.</p>`}
 if(!ab&&!V.length)o+=`<div style="margin-top:8px"><button class="btn s" data-a="vclose" data-s="${s.id}">닫기</button></div>`;
 return o+'</div>';
}
function attBar(){
 const A=S.students.map(x=>({s:x,e:S.en[x.id]})),c=k=>A.filter(x=>x.e.att===k);
 const odd=A.filter(x=>x.e.att!=='출석');
 return`<div class="attbar"><span class="ac ok">출석 <b>${c('출석').length}</b></span><span class="ac lt">지각 <b>${c('지각').length}</b></span><span class="ac el">조퇴 <b>${c('조퇴').length}</b></span><span class="ac ab">결석 <b>${c('결석').length}</b></span>${odd.length?`<span class="an">${odd.map(x=>`${h(x.s.name)} ${h(x.e.att)}${x.e.mk?.how?` → ${h(x.e.mk.how==='보충 없음'?'보충 없음':[mkWhen(x.e.mk),x.e.mk.how].filter(Boolean).join(' '))}`:' → <i>보충 미정</i>'}`).join(' · ')}</span>`:''}</div>`;
}
function vRemind(){
 const L=mkItems(),today=fd(new Date());
 const key=x=>(x.when||'9999')+' '+(x.time||'99');
 const todo=L.filter(x=>!x.done).sort((a,b)=>key(a).localeCompare(key(b))),done=L.filter(x=>x.done);
 const dd=x=>{if(!x.when)return['일시 미정','w'];if(x.when<today)return['지남','r'];if(x.when===today)return['오늘','t'];const n=Math.round((pd(x.when)-pd(today))/864e5);return[n===1?'내일':`D-${n}`,'']};
 const row=x=>{const[l,c]=dd(x);return`<li class="rm${x.done?' dn':''}"><span class="dch ${c}">${h(l)}</span><div class="rmb"><b>${h(x.name)}</b> <span class="note">${h(md(x.from))} ${h(x.att)}</span><div>${h([mkWhen(x),x.how].filter(Boolean).join(' · '))}${x.memo?` <span class="note">· ${h(x.memo)}</span>`:''}</div></div><span class="row"><button class="btn s" data-a="mkcopy" data-v="${h(x.id)}">안내 복사</button><button class="btn s" data-a="mkdone" data-v="${h(x.id)}">${x.done?'되돌리기':'보충 완료'}</button></span></li>`};
 let o=`<section class="card rmd"><div class="top"><div><b>선생님 리마인드 · 결석·지각 보충</b><div class="note">조교가 적은 보충 일정이 모여요. 하루 마감 뒤에도 '보충 완료'를 누를 때까지 남아 있어요.</div></div><span class="cnt">${todo.length}건</span></div>`;
 o+=todo.length?`<ul class="rml">${todo.map(row).join('')}</ul>`:`<p class="note" style="margin:8px 0 0">남은 보충 일정이 없어요.</p>`;
 if(done.length)o+=`<details class="nbd" style="margin-top:10px"><summary><span>완료한 보충 ${done.length}건</span><span class="cap"></span></summary><ul class="rml">${done.map(row).join('')}</ul></details>`;
 return o+`</section>`;
}
function vInput(){
 const lock=false,dis='';
 const A=all(),pend=A.filter(x=>x.r.pend.length),noTA=!S.ta?.name,nMiss=A.reduce((a,x)=>a+Object.keys(x.r.miss).length,0)+(noTA?1:0);
 let o=setupNote()+`<h2>${h(md(S.date))} 결과 입력</h2><p class="lead">점수·등급·코멘트만 고르면 다음 테스트는 자동으로 다음 범위로 넘어가요. 테스트가 이월·반복되면 그 줄이 노란색이 되고 오른쪽에 사유를 적습니다.</p>`+attBar();
 o+=taBox(dis);
 o+=`<div class="missbar${nMiss?'':' done'}"><span>${nMiss?`미완료 <b>${nMiss}</b>곳`:'미완료 없음'}</span>${nMiss?`<button class="btn r" data-a="findmiss">다음 미완료 찾기</button>`:''}${S.ui?.miss?`<button class="btn s" data-a="missoff">빨간 표시 끄기</button>`:''}</div>`;
 o+=`<div class="bar"><button class="btn s" data-a="bulk"${dis}>출석 학생 과제 전원 A+</button></div>`;
 const T=TK();
 for(const{s,r,ix}of A){
  const e=r.e,same=r.tests.some(x=>x.same);
  o+=`<section class="card st${same?' hl':''}" style="--sc:${col(ix)}">${cardHead(s,ix,`<span class="seg inv">${['출석','지각','조퇴','결석'].map(a=>`<button class="${e.att===a?'on':''}" data-a="att" data-s="${s.id}" data-v="${a}"${dis}>${a}</button>`).join('')}</span>`)}<div class="sbody"><div>${badges(r)}</div>`+mkBlock(s,r,dis)+vidBlock(s,dis);
  if(!r.ab){
   const c=T.wm,n=s.wm.n||2;
   o+=`<div class="sec tst"><div class="sech">📝 리뷰 테스트</div>`;
   o+=`<div class="blk${mcls(r,'wm')}" data-mk="1" data-fk="wm" data-s="${s.id}"><span class="lb"><b>${bookOf(s.wm.b).custom?'어휘':'워드마스터'}</b> ${bdg(s.wm.b)} ${h(bookLabel(bookOf(s.wm.b)))} ${h(c.lab(s.wm))} · 통과 ${c.pass}%${cyB(s.wm.cy)}</span>
   <div class="row" style="margin-bottom:8px"><select id="wmb-${s.id}" data-sb="b" data-s="${s.id}" aria-label="어휘 교재"${dis}>${bookOpts(s.wm.b,false)}</select><select id="wmi-${s.id}" data-sb="i" data-s="${s.id}" aria-label="시작 Day"${dis}>${Array.from({length:bookDays(s.wm.b)},(_,j)=>j+1).map(d=>`<option value="${d}"${s.wm.i===d?' selected':''}>Day ${d}부터</option>`).join('')}</select></div>${dis?'':`<details class="nbd"><summary><span>어휘교재 추가</span><span class="cap"></span></summary>${newBookForm(s.id)}</details>`}
   <div class="row" style="margin-bottom:8px"><select id="wmn-${s.id}" data-sw="n" data-s="${s.id}" aria-label="배부 Day 수"${dis}>${[1,2,3,4,5].map(d=>`<option value="${d}"${n===d?' selected':''}>${d}일 배부</option>`).join('')}</select><span class="note">문항 수</span><input type="number" inputmode="decimal" min="1" id="wmq-${s.id}" data-f="wm.q" data-s="${s.id}" value="${h(e.wm.q)}" placeholder="${c.q(s.wm,{})}"${dis}></div>`+scoreRow(s,'wm',r,dis)+grChips(s,e,dis,'wm')+sameBtn(s,'wm',r,dis)+`</div>`;
   const g=T.gr,tp=topic(s.gr.i),gv=res(g,e.gr.v);
   o+=`<div class="blk${mcls(r,'gr')}" data-mk="1" data-fk="gr" data-s="${s.id}"><span class="lb"><b>문법 리뷰테스트</b> 출제자시선 ${h(g.lab(s.gr))} · ${h(tp)} · ${h(g.min)} 이상 통과${cyB(s.gr.cy)}</span><div class="row" style="margin-bottom:8px"><span class="seg">${[['gs','실력'],['gb','기본']].map(([v,t])=>`<button class="${s.gr.lv===v?'on':''}" data-a="grlv" data-s="${s.id}" data-v="${v}"${dis}>${t}</button>`).join('')}</span><select id="gri-${s.id}" data-sg="i" data-s="${s.id}" aria-label="문법 회차"${dis}>${Array.from({length:GMAX},(_,j)=>j+1).map(d=>`<option value="${d}"${s.gr.i===d?' selected':''}>${d}회</option>`).join('')}</select></div>${gradeRow(s.id,'gr',e.gr.v,dis,true)}${grChips(s,e,dis,'gr')}<div class="res ${gv&&!gv.na?(gv.pass?'pass':'fail'):''}" style="margin-top:6px">${gv?(gv.na?'N/A · 이월':gv.p?'PASS 처리':`${h(gv.g)} · ${gv.pass?'PASS':'FAIL'}`):''}</div>${e.gr.v==='P'?passWhy(s.id,'gr',e.gr.pr,dis):e.gr.v==='N/A'?naWhy(s.id,'gr',e.gr.nr,dis):''}${grS2(s,e,dis)}`;
   for(const ri of(s.gr.rts||[]))o+=`<div style="margin-top:8px"><span class="lb">재시험 ${h(g.labR(s.gr,ri))}${cyB(s.gr.rc?.[ri])}</span><div class="row">${LET.map(x=>`<button class="g${['C','D','F'].includes(x)?' lo':''}${e.gr.rt?.[ri]===x?' on':''}" data-a="grt" data-s="${s.id}" data-k="${ri}" data-v="${x}"${dis}>${x}</button>`).join('')}</div></div>`;
   if(gv&&!gv.p&&!gv.na)o+=chips(s.id,'gr',gv.pass?[`${tp} 잘 이해했어요`,'서답형까지 정확해요']:[`${tp} 복습해봅시다`,'서답형 오답을 다시 써 봅시다','오답 노트 정리해 오세요'],e.gr.c,dis);
   o+=(e.gr.v==='P'||e.gr.v==='N/A'?'':`<div class="row" style="margin-top:8px"><input type="text" id="grc-${s.id}" data-f="gr.c" data-s="${s.id}" value="${h(e.gr.c)}" placeholder="코멘트 직접 입력"${dis}></div>`)+sameBtn(s,'gr',r,dis)+`</div>`;
   if(s.vt?.on){
    const v=T.vt;
    o+=`<div class="blk${mcls(r,'vt')}" data-mk="1" data-fk="vt" data-s="${s.id}"><span class="lb"><b>보카트리 리뷰테스트</b> [${h(VTL[s.vt.lv].name)}] ${s.vt.i}강 · 통과 ${v.pass}%${cyB(s.vt.cy)}</span><div class="row" style="margin-bottom:8px"><span class="seg">${VTK.map(l=>`<button class="${s.vt.lv===l?'on':''}" data-a="vtlv" data-s="${s.id}" data-v="${l}"${dis}>${VTL[l].name}</button>`).join('')}</span><select id="vti-${s.id}" data-sv="i" data-s="${s.id}" aria-label="보카트리 강"${dis}>${Array.from({length:v.max(s.vt)},(_,j)=>j+1).map(d=>`<option value="${d}"${s.vt.i===d?' selected':''}>${d}강</option>`).join('')}</select><span class="note">문항 수</span><input type="number" min="1" id="vtq-${s.id}" data-f="vt.q" data-s="${s.id}" value="${h(e.vt.q)}" placeholder="${v.q(s.vt,{})}"${dis}><button class="btn s" data-a="vtoff" data-s="${s.id}"${dis}>보카트리 빼기</button></div>`+scoreRow(s,'vt',r,dis)+sameBtn(s,'vt',r,dis)+`</div>`;
   }else o+=`<div class="blk"><button class="btn s" data-a="vton" data-s="${s.id}"${dis}>+ 보카트리 리뷰테스트·과제 추가</button></div>`;
   o+=`</div><div class="sec hwk"><div class="sech">📚 과제 검사</div>`;
   for(const[k,lab,nm]of HW(s)){
    o+=`<div class="blk${mcls(r,k)}" data-mk="1" data-fk="${k}" data-s="${s.id}"><span class="lb"><b>${nm}</b> 과제${e[k].g&&e[k].g!=='P'?` · <b>${h(e[k].g)}</b>`:''}</span>${k==='rd'||k==='vc'?`<details class="nbd hwd"><summary><span>${h(lab.replace(/^\[[^\]]*\]\s*/,''))}</span><span class="cap"></span></summary>${k==='rd'?rdPick(s,dis):''}${k==='rd'&&s.rdb&&rbk(s.rdb.b)?'':`<div class="row"><input type="text" id="hwt-${k}-${s.id}" data-hwt="${k}" data-s="${s.id}" value="${h(lab)}" aria-label="${nm} 과제 내용"${dis}></div><p class="note" style="margin:4px 0 0">이 학생만 바뀌어요. 비우면 기본 과제로 돌아가요.</p>`}</details>`:''}${gradeRow(s.id,k,e[k].g,dis,true)}${e[k].g==='P'?passWhy(s.id,k,e[k].pr,dis):`<div class="row" style="margin-top:8px"><input type="text" id="${k}c-${s.id}" data-f="${k}.c" data-s="${s.id}" value="${h(e[k].c)}" placeholder="코멘트 직접 입력"${dis}></div>`}${k==='vh'||k.startsWith('x_')?chips(s.id,k,CH[tier(e[k].g)]||[],e[k].c,dis):grChips(s,e,dis,k)}</div>`;
   }
   o+=hxBlock(s,dis)+`</div>`;
  }else o+=`<p class="note" style="margin:10px 0 0">결석 — 어휘 테스트는 다음 시간으로 자동 이월되고, 문법(출제자의 시선)은 반 진도대로 다음 회차로 넘어가요.</p>`;
  const nxo=r.tests.some(x=>x.same)||r.assign.some(x=>x.carry)||S.ui?.nxO?.[s.id];
  o+=noteBlock(s,r,dis)+`<details class="nbd nxd" data-nxo="${h(s.id)}"${nxo?' open':''}><summary><span><b>다음 테스트·과제</b> ${r.tests.length+r.assign.length}개${r.tests.some(x=>x.same)?' · <span class="bx w">이월 있음</span>':''}</span><span class="cap"></span></summary>${nextBox(s,r,!lock)}</details>`+`</div></section>`;
 }
 o+=`<div class="bar tadone"><span class="stt ${S.taDone?'ok':'wip'}">${S.taDone?'완료':'초안 작업 중'}</span><button class="btn r" data-a="tadone"${S.taDone?' disabled':''}>완료</button><button class="btn s" data-a="taedit"${S.taDone?'':' disabled'}>수정</button>${!S.taDone&&(pend.length||noTA)?`<span class="note">${noTA?'작성 조교를 골라 주세요':`입력이 남은 학생 ${pend.length}명: ${h(pend.map(x=>x.s.name).join(', '))}`}</span>`:''}</div>`;
 return o;
}

const toks=s=>(String(s||'').toLowerCase().match(/[a-z]+|[가-힣]{2,}|\d+/g)||[]).filter(x=>!/^\d+$/.test(x));
function rank(q){
 const qt=new Set(toks(q??(S.mat+' '+S.kw)));
 const qs=q?toks(q):[];
 return (S.lib||[]).map((x,ix)=>{let sc=0;for(const w of qs){if((x.mat||'').toLowerCase().includes(w))sc+=2;if(x.text.toLowerCase().includes(w))sc+=1}if(q)return{x,ix,sc};for(const w of toks(x.mat))if(qt.has(w))sc+=2;for(const w of new Set(toks(x.text)))if(qt.has(w))sc+=1;if(x.cls===S.cls.name)sc+=0.5;return{x,ix,sc}}).filter(o=>q==null||o.sc>0.5).sort((a,b)=>b.sc-a.sc||(b.x.date>a.x.date?1:-1));
}
const UNITS=['회차','회','강','과'];
const unitRe=u=>u==='회'?/(\d+)(\s*)회(?!차)/g:new RegExp(`(\\d+)(\\s*)${u}`,'g');
const firstNum=(t,u)=>{const m=[...String(t||'').matchAll(unitRe(u))];return m.length?+m[0][1]:null};
function shiftAll(t,deltas){let o=String(t);for(const u of UNITS){const d=deltas[u];if(!d)continue;o=o.replace(unitRe(u),(m0,n,sp)=>`${+n+d}${sp}${u}`)}return o}
function adapt(x){
 const d={};for(const u of UNITS){const a=firstNum(x.mat,u),b=firstNum(S.mat,u);if(a!=null&&b!=null)d[u]=b-a}
 let t=shiftAll(x.text,d);
 if(S.mat)t=/^\s*\[[^\]]*\]/.test(t)?t.replace(/^\s*\[[^\]]*\]/,`[${S.mat}]`):`[${S.mat}] `+t;
 return t;
}
const nextMat=()=>{const p=(S.lib||[]).find(x=>x.cls===S.cls.name&&x.mat);if(!p)return'';const d={};for(const u of UNITS)d[u]=1;return shiftAll(p.mat,d)};
function libList(){
 const q=(S.ui?.lq||'').trim(),R=q?rank(q):rank().slice(0,3);
 if(!(S.lib||[]).length)return'<p class="note">아직 쌓인 수업내용이 없어요. 하루 마감을 하면 여기에 쌓입니다.</p>';
 if(!R.length)return`<p class="note">'${h(q)}'와 비슷한 지난 수업이 없어요.</p>`;
 const dis='';
 return `<p class="note" style="margin:6px 0">${q?`검색 결과 ${R.length}개`:'오늘 교재·키워드와 가장 비슷한 지난 수업'}</p>`+R.slice(0,8).map(({x,ix})=>`<div class="lib"><div class="note"><b>${h(md(x.date))}</b> · ${h(x.mat||'교재 미입력')}${x.sample?' · 예시':''}</div><div class="ex">${h(x.text)}</div><div class="row"><button class="btn s" data-a="libuse" data-k="${ix}"${dis}>오늘 회차 2줄로 넣기</button><button class="btn s" data-a="libraw" data-k="${ix}"${dis}>원문 그대로</button></div></div>`).join('');
}
let aiCtl=null;
async function getSample(){try{return await window.claude?.use?.('sample')}catch(e){return null}}
const firstTwo=t=>{const m=String(t).match(/^\s*(\[[^\]]*\])\s*/),head=m?m[1]:'',body=m?t.slice(m[0].length):t;const ss=body.split(/(?<=[.!?。])\s+|\n+/).map(x=>x.trim()).filter(Boolean).slice(0,2);return [head,...ss].filter(Boolean).join('\n')};
async function aiLesson(mode,src){
 const sm=await getSample();
 if(!sm){if(src){S.lesson=firstTwo(src);toast('AI를 쓸 수 없어 앞 두 문장만 남겼어요');save();render()}else toast('이 화면에서는 AI 초안을 쓸 수 없어요');return}
 const ex=rank().slice(0,3).map(o=>o.x.text);
 const rule=`- 첫 줄은 [교재·회차]만 대괄호로 쓴다${S.mat?` (오늘: [${S.mat}])`:''}.
- 그 아래 딱 2줄. 1줄째는 오늘 한 것, 2줄째는 다음 시간 또는 집에서 할 것. 각 줄은 한 문장, 45자 안팎.
- 학부모·학생이 같이 보는 단톡방이므로 정중한 '~습니다/~봅시다' 말투. 이모티콘은 과거 예시에 있을 때만 하나까지.
- 주어진 정보에 없는 점수, 일정, 교재 이름은 지어내지 않는다.
- 결과 문단만 출력한다.`;
 const prompt=mode==='short'?`영어학원 일일 리포트의 '수업 내용' 문단을 같은 말투로 짧게 줄여라.
${rule}

[줄일 문단]
${src}`:`너는 중·고등 영어학원 담당 선생님이다. 학부모·학생이 함께 있는 카카오톡 단톡방에 보내는 일일 리포트의 '수업 내용'을 쓴다. [과거 예시]의 말투를 따른다.
${rule}

[오늘 정보]
반: ${S.cls.name}
교재·회차: ${S.mat||'(입력 없음)'}
오늘 포인트: ${S.kw||'(입력 없음)'}

[과거 예시]
${ex.map((t,i)=>`예시 ${i+1}:\n${t}`).join('\n\n')||'(없음)'}`;
 aiCtl?.abort();aiCtl=new AbortController();
 const ta=$('lesson');document.querySelectorAll('[data-a="ai"],[data-a="pat"],[data-a="short"]').forEach(b=>b.disabled=true);
 const bt=document.querySelector(`[data-a="${mode==='short'?'short':'ai'}"]`);if(bt)bt.textContent='쓰는 중…';
 try{
  const r=await sm(prompt,{signal:aiCtl.signal,onText:({text})=>{S.lesson=text;if(ta)ta.value=text}});
  S.lesson=(r.text||'').trim();toast('넣었어요. 읽고 다듬어 주세요');
 }catch(e){if(src)S.lesson=firstTwo(src);if(e?.name!=='AbortError')toast(e?.code==='rate_limited'?'잠시 후 다시 시도해 주세요':e?.code==='not_granted'?'AI 사용이 허용되지 않았어요':'AI가 응답하지 않아 앞 두 문장만 남겼어요')}
 save();render();
}
async function aiNote(sid){
 const s=S.students.find(x=>x.id===sid),r=calc(s),e=r.e,sm=await getSample();
 if(!sm){toast('이 화면에서는 AI 피드백을 쓸 수 없어요');return}
 const T=r.T;
 const facts=r.ab?'오늘 결석':[...tracks(s).map(k=>`${T[k].short}: ${rtxt(T[k],e[k].v,T[k].type==='score'?T[k].q(s[k],e[k]):0,e[k].pr,e[k].nr)||'미입력'}${e[k].c?' / '+e[k].c:''}`),...HW(s).map(([k,,nm])=>`${nm}: ${e[k].g||'미입력'}${e[k].c?' / '+e[k].c:''}`)].join('\n');
 const prompt=`영어학원이 학부모·학생이 함께 있는 단톡방에 보내는 일일 리포트의 '피드백'을 써라. 오늘 과제·테스트 결과 바로 아래에 붙는 문장이다.
- 학생은 '${nick(s)}'라고 부른다.
- 따뜻하고 사람 냄새 나게, 오늘 결과 중 하나를 구체적으로 짚는다. 칭찬은 진심으로, 아쉬운 점은 응원으로 바꿔 말한다.
- 1~2문장, 70자 이내, '~요' 체, 이모티콘 없이. 아래에 없는 사실은 지어내지 않는다.
- 문장만 출력한다.

[오늘 결과]
${facts}`;
 const b=document.querySelector(`[data-a="ainote"][data-s="${sid}"]`);if(b){b.disabled=true;b.textContent='쓰는 중…'}
 const inp=$('note-'+sid);
 try{const res2=await sm(prompt,{onText:({text})=>{if(inp)inp.value=text}});e.note=(res2.text||'').trim()}
 catch(x){toast(x?.code==='rate_limited'?'잠시 후 다시 시도해 주세요':x?.code==='not_granted'?'AI 사용이 허용되지 않았어요':'피드백을 만들지 못했어요')}
 save();render();
}

function tmBlock(s,e,dis){
 const com=(S.tmsg||'').trim(),on=tmCom(e),pv=!!(e.tm||'').trim()||!!S.ui?.tmP?.[s.id];
 // 리포트 순서와 같게: 개별 메시지 위, 공통 메시지 아래
 let o=`<div class="blk tmb"><span class="lb"><b>선생님 메시지</b> · ${h(s.name)}에게 · 개별 메시지 다음에 공통 메시지가 들어가요</span>`;
 o+=pv?`<textarea id="tm-${s.id}" data-tm="1" data-s="${s.id}" placeholder="${h(s.name)} 학생·학부모님께 따로 보낼 말 (예: 이번 주 상담 일정 안내, 칭찬, 부탁 등)" style="min-height:84px;margin-top:4px"${dis}>${h(e.tm||'')}</textarea><div class="row" style="margin-top:4px"><button class="btn s xs" data-a="tmdel" data-s="${s.id}"${dis}>개별 메시지 빼기</button></div>`
  :`<div class="row"><button class="btn s" data-a="tmadd" data-s="${s.id}"${dis}>+ 개별 메시지 추가</button></div>`;
 o+=`<div class="row" style="margin-top:8px"><button class="btn s${on?' on':''}" data-a="tmc" data-s="${s.id}"${dis}>${on?'✓ 공통 메시지':'공통 메시지'}</button>${on?`<span class="note">${com?`공통: ${h(com)}`:'반 공통 메시지가 아직 비어 있어요 (위 수업 내용 칸 맨 아래).'}</span>`:'<span class="note">공통 메시지 안 보냄</span>'}</div>`;
 return o+`</div>`;
}
// ───────── 오늘 확인 필요: 개입이 필요한 학생부터 (미입력 · 발송 전 오류 · 예외) ─────────
const given=n=>{n=String(n||'').trim();return n.length>=3?n.slice(1):n};
function sendCheck(s,r){
 const e=r.e,T=r.T,out=[];
 if(!r.ab&&!(e.note||'').trim()&&!e.noteSkip)out.push('피드백이 비어 있어요');
 const mine=given(s.name),txt=[e.note||'',tmOf(e)].join(' ');
 for(const o of S.students){if(o.id===s.id)continue;const g=given(o.name);if(g.length>=2&&g!==mine&&!mine.includes(g)&&txt.includes(g)){out.push(`피드백·메시지에 다른 학생 이름(${o.name})이 들어 있어요`);break}}
 if(e.tmM==='p'&&!(e.tm||'').trim())out.push('개별 선생님 메시지가 비어 있어요');
 for(const k of tracks(s)){const c=T[k],st=s[k],en=e[k];if(c.type!=='score')continue;
  const chk=(v,q,lab)=>{if(v===''||v==null||v==='P'||v==='N/A')return;const n=+v;if(isNaN(n))out.push(`${lab} 점수가 숫자가 아니에요 (${v})`);else if(n<0||n>q)out.push(`${lab} 점수 ${v}점이 문항 수 ${q}개를 벗어나요`)};
  if(r.ab){if(en.v!==''&&en.v!=null)out.push(`결석인데 ${c.short} 점수가 입력돼 있어요`);continue}
  chk(en.v,c.q(st,en),c.short);for(const ri of(st.rts||[]))chk(en.rt?.[ri],c.qR(st,ri),c.short+' 재시험');
 }
 return out;
}
// 기준(원장 12/21 완화안): 과제 3회 연속 미완료, 단어 등 테스트는 재시험 미통과·3회 연속 미통과만 '먼저 볼 학생'
const IVW={'연속 미통과':3,'재시험 미통과':3,'연속 과제 미완료':3,'과제 부진':1,'같은 범위':1,'결석':1,'N/A':1,'교재 종료':1};
function todayItems(){
 return all().map(x=>{const it=[];
  if(x.r.pend.length)it.push({w:3,c:'miss',t:x.r.pend.join(', ')});
  for(const m of sendCheck(x.s,x.r))it.push({w:3,c:'err',t:m});
  for(const[k,v]of x.r.ex)it.push({w:IVW[k]??1,c:'ex',t:`${k} · ${v}`});
  it.sort((a,b)=>b.w-a.w);
  return{...x,it,w:it.reduce((a,b)=>Math.max(a,b.w),0)};
 });
}
function todayPanel(){
 const L=todayItems(),need=L.filter(x=>x.w>=2).sort((a,b)=>b.w-a.w||b.it.length-a.it.length||a.ix-b.ix),ok=L.filter(x=>x.w<2),cls=[];
 if(!S.lesson.trim())cls.push('수업 내용이 비어 있어요 (모든 학생 리포트에 "선생님 작성 전"으로 나가요)');
 const lab={miss:'미입력',err:'발송 전 오류',ex:'확인'};
 let o=`<section class="card tdp"><div class="top"><div><b>오늘 확인 필요 · ${need.length}명</b><div class="note">미입력, 발송 전 오류, 연속 미통과처럼 선생님이 먼저 봐야 할 학생부터 보여요. 이름을 누르면 그 학생 카드로 가요.</div></div></div>`;
 if(cls.length)o+=`<div class="tdc">${cls.map(t=>`<div><span class="bx w">반 공통</span>${h(t)}</div>`).join('')}</div>`;
 o+=need.length?`<ol class="tdl">${need.map(x=>`<li style="--sc:${col(x.ix)}"><button type="button" class="tdn" data-a="goto" data-v="${h(x.s.id)}">${x.ix+1}. ${h(x.s.name)}</button><div>${x.it.filter(i=>i.w>=2||x.it.length<=3).slice(0,6).map(i=>`<div class="tdi ${i.c}"><span class="bx${i.c==='ex'?'':' w'}">${lab[i.c]}</span>${h(i.t)}</div>`).join('')}</div></li>`).join('')}</ol>`:`<p class="note" style="margin:8px 0 0">먼저 볼 학생이 없어요.</p>`;
 if(ok.length)o+=`<details class="nbd"><summary><span>정상 진행 ${ok.length}명</span><span class="cap"></span></summary><div class="chips">${ok.map(x=>`<button type="button" class="chip" data-a="goto" data-v="${h(x.s.id)}">${h(x.s.name)}${x.it.length?' · '+h(x.it[0].t):''}</button>`).join('')}</div></details>`;
 return o+'</section>';
}

function vReview(){
 const A=all(),exs=A.filter(x=>x.r.ex.length);
 const can=true,dis='',sd='';
 let o=`<h2>선생님 확인</h2>${S.ta?.name?`<p class="note" style="margin:0 0 6px">작성 조교: <b>${h(S.ta.name)}</b>${isSub()?' <span class="bx w">대타</span>':''}</p>`:''}<p class="lead">학생마다 카드가 나뉘어 있어요. 예외 학생을 하나씩 또는 맨 아래 '모두 승인'으로 승인하고, 선생님 메시지는 공통으로 쓰거나 학생별로 따로 씁니다.</p>`;
 o+=`<div class="live"><b>조교 입력</b> <span class="stt ${S.taDone?'ok':'wip'}">${S.taDone?'완료':'초안 작업 중'}</span>${S.ta?.name?` <span class="note">${h(S.ta.name)}</span>`:''}${S.stage==='send'?' <span class="note">· 최종 컨펌 완료</span>':''}</div>`;
 o+=attBar()+todayPanel();
 const nm=nextMat();
 o+=`<section class="card"><span class="lb"><b>수업 내용</b> · 반 공통, 반당 1회 <button class="btn s xs" data-a="golog">📅 지난 리포트 보기</button></span>
 <div class="row"><input type="text" id="mat" data-m="mat" value="${h(S.mat)}" placeholder="오늘 교재·회차"${sd}></div>
 ${nm&&nm!==S.mat?`<div class="chips"><button class="chip" data-a="nextmat" data-v="${h(nm)}"${sd}>지난 교재 다음 회차: ${h(nm)}</button></div>`:''}
 <div class="row" style="margin-top:8px"><input type="text" id="kw" data-m="kw" value="${h(S.kw)}" placeholder="오늘 포인트 키워드 (예: 관계사 심화, 요약문, 유형별 교재 배부)"${sd}></div>
 <div class="bar" style="margin:10px 0"><button class="btn r" data-a="ai"${sd}>AI 2줄 초안</button><button class="btn s" data-a="pat"${sd}>지난 수업 → 오늘 회차 2줄</button><button class="btn s" data-a="short"${sd}>지금 글 2줄로 줄이기</button></div>
 ${abBlock(sd)}
 <textarea id="lesson" data-l="1" placeholder="AI 초안이나 지난 수업 패턴으로 시작하면 빨라요"${sd}>${h(S.lesson)}</textarea>
 <div class="bar" style="margin:8px 0 0"><button class="btn s" data-a="tmpl"${sd}>2줄 틀 넣기</button><span class="note" id="cnt">${S.lesson.length}자 · 교재 줄 + 2줄 권장</span></div>
 <div class="blk"><details class="nbd" data-gro="lib"${S.ui?.gro?.lib||S.ui?.lq?' open':''}><summary><span><b>지난 수업내용 검색·추천</b></span><span class="cap"></span></summary><input type="search" id="lq" data-lq="1" value="${h(S.ui?.lq||'')}" placeholder="교재명, 문법 단원, 유형으로 검색" style="width:100%"><div id="libres">${libList()}</div></details></div>
 <div class="blk tmcom"><span class="lb"><b>선생님 메시지 · 반 공통</b> (수업 내용 맨 아래에 들어가요) · 선택. 비워 두면 공통 메시지는 나가지 않아요</span><textarea id="tmsg" data-tmsg="1" placeholder="예: 다음 주 화요일은 휴강입니다. 보강 일정은 따로 안내드릴게요." style="min-height:90px"${sd}>${h(S.tmsg||'')}</textarea><p class="note" style="margin:6px 0 0">학생 카드에서 '+ 개별 메시지 추가'로 학생마다 따로 쓸 수 있어요. 리포트에는 개별 메시지 다음에 공통 메시지가 들어가요. 공통을 빼려면 학생 카드에서 '✓ 공통 메시지'를 눌러 꺼요.</p></div>
 </section>`;
 o+=`<h2 style="font-size:18px;margin-top:24px">학생별 확인 · 예외 ${exs.length}명</h2>`;
 const T=TK();
 for(const{s,r,ix}of A){
  const e=r.e,ed=S.ui?.edit===s.id,hasEx=r.ex.length>0;
  const right=hasEx?(e.ok?'<span class="bx ok">승인됨</span>':'<span class="bx w">승인 대기</span>'):'<span class="bx ok">자동 확정</span>';
  o+=`<section class="card st${r.tests.some(x=>x.same)?' hl':''}" id="st-${h(s.id)}" style="--sc:${col(ix)}">${cardHead(s,ix,right)}<div class="sbody">`;
  {const sc=sendCheck(s,r);if(sc.length)o+=`<div class="tdx">${sc.map(t=>`<div><span class="bx w">발송 전 오류</span>${h(t)}</div>`).join('')}</div>`}
  if(hasEx)o+=`<div>${r.ex.map(x=>`<div class="note"><span class="bx">${h(x[0])}</span>${h(x[1])}</div>`).join('')}</div>`;
  {const nxo=r.tests.some(x=>x.same)||r.assign.some(x=>x.carry)||S.ui?.nxO?.[s.id];o+=`<details class="nbd nxd" data-nxo="${h(s.id)}"${nxo?' open':''}><summary><span><b>다음 테스트·과제</b> ${r.tests.length+r.assign.length}개${r.tests.some(x=>x.same)?' · <span class="bx w">이월 있음</span>':''}</span><span class="cap"></span></summary>${nextBox(s,r,false)}</details>`}
  if(ed){
   o+=`<div class="blk"><span class="lb"><b>다음 테스트 직접 정하기</b></span><div class="row">워드마스터 <select id="ov-${s.id}-wmb" data-o="wmb" data-s="${s.id}">${bookOpts(r.out.wm.b,false)}</select><select id="ov-${s.id}-wm" data-o="wm" data-s="${s.id}">${Array.from({length:bookDays(r.out.wm.b)},(_,j)=>j+1).map(j=>`<option value="${j}"${r.out.wm.i===j?' selected':''}>${h(T.wm.lab(s.wm,j))}</option>`).join('')}</select></div><div class="row" style="margin-top:8px">문법 <select id="ov-${s.id}-gr" data-o="gr" data-s="${s.id}">${Array.from({length:GMAX},(_,j)=>j+1).map(j=>`<option value="${j}"${r.out.gr.i===j?' selected':''}>${h(T.gr.lab(s.gr,j))}</option>`).join('')}</select>${s.vt?.on?` 보카트리 <select id="ov-${s.id}-vt" data-o="vt" data-s="${s.id}">${Array.from({length:T.vt.max(s.vt)},(_,j)=>j+1).map(j=>`<option value="${j}"${r.out.vt.i===j?' selected':''}>${h(T.vt.lab(s.vt,j))}</option>`).join('')}</select>`:''}</div><div class="why"><span class="lb"><b>변경 사유</b></span><input type="text" id="ovw-${s.id}" data-ow="1" data-s="${s.id}" value="${h(e.ovr?.why||'')}" placeholder="예: 학부모 요청으로 한 회차 더 복습"></div><div class="bar" style="margin-top:8px"><button class="btn s" data-a="unovr" data-s="${s.id}">자동 계산으로 되돌리기</button><button class="btn s" data-a="edit" data-s="">닫기</button></div></div>`;
  }
  o+=waBlock(s,e,sd);
  // 조교 피드백: 선생님도 여기서 채우거나 고칠 수 있음 (원장 12/22)
  o+=`<div class="blk"><span class="lb"><b>조교 피드백</b>${e.note?'':' · 비어 있어요. 선생님이 바로 채울 수 있어요'}</span><div class="row"><input type="text" id="rnote-${s.id}" data-n="1" data-s="${s.id}" value="${h(e.note||'')}" placeholder="${e.noteSkip?'Skip 처리됨 · 쓰면 리포트에 들어가요':'피드백 한 줄 (리포트에서 테스트 결과 바로 아래에 들어가요)'}"${dis}></div></div>`+tmBlock(s,e,sd);
  o+=`<div class="bar" style="margin:12px 0 0">${hasEx?`<button class="btn${e.ok?' s':''}" data-a="ok" data-s="${s.id}"${dis}>${e.ok?'승인 취소':'승인'}</button>`:''}<button class="btn s" data-a="edit" data-s="${s.id}"${dis}>다음 범위 수정</button></div></div></section>`;
 }
 const waiting=exs.filter(x=>!x.r.e.ok).length,miss=A.filter(x=>x.r.pend.length).length;
 const why=!S.lesson.trim()?'수업 내용을 써 주세요':waiting?`승인 대기 ${waiting}명`:miss?`입력 누락 ${miss}명`:'';
 if(exs.length)o+=`<section class="card okall"><div class="top"><div><b>예외 학생 모두 승인</b><div class="note">${waiting?`승인 대기 ${waiting}명: ${h(exs.filter(x=>!x.r.e.ok).map(x=>x.s.name).join(', '))}`:'모두 승인했어요'}</div></div>${waiting?`<button class="btn r" data-a="okall"${dis}>모두 승인 (${waiting}명)</button>`:`<button class="btn s" data-a="okall" data-v="undo"${dis}>모두 승인 취소</button>`}</div></section>`;
 o+=`<div class="bar" style="margin-top:16px"><button class="btn s" data-a="back"${dis}>조교에게 수정 요청</button>${S.stage==='send'?`<button class="btn s" data-a="unconfirm">컨펌 취소</button><span class="note">컨펌 완료 · 발송 탭이 열려 있어요</span>`:`<button class="btn r" data-a="confirm"${why?' disabled':''}>최종 컨펌 → 발송 열기</button><span class="note">${h(why)}</span>`}</div>`;
 return o;
}

function vSend(){
 const A=all(),open=S.stage==='send',sent=A.filter(x=>x.r.e.sent).length;
 let o=`<h2>발송</h2><p class="lead">학생별 문구를 복사해 학부모·학생·학원 단톡방에 붙여 넣고 '발송 완료'를 눌러 주세요. <button class="btn s xs" data-a="golog">📅 지난 리포트 보기</button></p>`;
 if(!open)o+=`<div class="lock">선생님 최종 컨펌 후에 복사·발송이 열려요. 아래는 지금 상태의 미리보기입니다.</div>`;
 o+=todayPanel();
 for(const{s,r,ix}of A){const sc=sendCheck(s,r).concat(r.pend.map(p=>p+' 미입력'));o+=`<section class="card st" id="st-${h(s.id)}" style="--sc:${col(ix)}">${cardHead(s,ix,`<button class="btn s inv" data-a="copy" data-s="${s.id}"${open?'':' style="opacity:.55"'}>복사</button><button class="btn inv2" data-a="sent" data-s="${s.id}"${open?'':' style="opacity:.55"'}>${r.e.sent?'✓ 발송 완료':'발송 완료 표시'}</button>`)}<div class="sbody">${sc.length?`<div class="tdx">${sc.map(t=>`<div><span class="bx w">발송 전 확인</span>${h(t)}</div>`).join('')}</div>`:''}${open&&FINED.has(s.id)?`<textarea class="msg fin" id="fin-${s.id}" data-fin="1" data-s="${s.id}" style="min-height:420px;width:100%">${h(finMsg(s))}</textarea><div class="row" style="margin-top:6px"><button class="btn s" data-a="finok" data-s="${s.id}">수정 끝</button>${r.e.fin?`<button class="btn s" data-a="finreset" data-s="${s.id}">자동 문구로 되돌리기</button>`:''}<span class="note">고친 문구가 그대로 복사·기록돼요</span></div>`:`${r.e.fin?'<div class="note"><span class="bx w">직접 수정됨</span> 앞 탭에서 바꾼 내용은 반영되지 않아요. 반영하려면 \'자동 문구로 되돌리기\'를 눌러요.</div>':''}<pre class="msg">${h(finMsg(s))}</pre>${open?`<div class="row" style="margin-top:6px"><button class="btn s" data-a="finedit" data-s="${s.id}">✎ 최종 문구 수정</button>${r.e.fin?`<button class="btn s" data-a="finreset" data-s="${s.id}">자동 문구로 되돌리기</button>`:''}</div>`:''}`}</div></section>`}
 o+=`<section class="card"><div class="top"><div><b>하루 마감 · 다음 수업 준비</b><div class="note">마감하면 오늘 리포트가 기록에 남고, 학생별 진도가 다음 범위로 넘어가며 ${h(md(nextDay(S.date)))} 수업이 열립니다.</div></div>`;
 if(ask==='close')o+=`<span class="row"><button class="btn r" data-a="close2">마감하기</button><button class="btn s" data-a="cancel">취소</button></span>`;
 else o+=`<button class="btn r" data-a="close"${open?'':' disabled'}>하루 마감</button>`;
 o+=`</div>${open&&sent<A.length?`<p class="note" style="margin:8px 0 0">아직 ${A.length-sent}명에게 보내지 않았어요.</p>`:''}</section>`;
 return o+vRemind();
}

// ───────── 단어 시험지 자동 출제 (Day 선택 → 학생마다 무작위) ─────────
// 단어 데이터: 자산 JSON {book, days:{day:[{no,w,m,ex?,exk?}]}} / 어원 지침: 자산 JSON(어원지침.json, 전체 교재 공통)
const FONT_IDS={R:'bf17c015d4ce0a38eba30cc102face96',S:'a69d1384295296b81079a6b0008e46a2',B:'95e6a29bf47218af018974ea5f40e0b7'};
let WORDS={},ROOTMAP={},wordsLoaded=false;
async function loadWords(){
 if(!db||wordsLoaded)return;
 try{
  // cfg/wmdata = {words:{book:assetId}, roots:assetId} — 단어·어원 데이터는 파일(자산)로 보관
  const c=await db.doc('cfg/wmdata').get(),cfg=c.exists?c.data():{},W={};
  for(const[b,id]of Object.entries(cfg.words||{})){try{const j=await (await fetch('/_blob/'+id)).json();W[b]={};for(const[d,ws]of Object.entries(j.days||{}))W[b][+d]=ws}catch(e){}}
  WORDS=W;ROOTMAP={};
  if(cfg.roots){try{const g=await (await fetch('/_blob/'+cfg.roots)).json();for(const r of(g['어근']||[]))for(const w of(r['단어']||[]))ROOTMAP[w]={em:r['이모지']||'',root:r['어근'],m:r['뜻'],ex:r['예']||''}}catch(e){}}
  wordsLoaded=true;if(tab==='tests')render();
 }catch(e){wordsLoaded=true}
}
const wmDays=(b,i,n)=>{const d=[];for(let j=0;j<n;j++){const w=WORDS[b]?.[i+j];if(!w?.length)return null;d.push(i+j)}return d};
const canGen=(b,i,n)=>!!wmDays(b,i,n);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// 학생 1명분 문제 고르기: total 30(1일) 40(2일 이상). 예문 10 고정, 나머지는 영한·한영 반씩. 날짜별로 고르게.
function pickWords(book,days,total){
 const pools=days.map(d=>(WORDS[book][d]||[]).map(w=>({...w,day:d})));
 const nC=Math.min(10,pools.flat().filter(w=>w.ex).length),nAB=total-nC,nA=Math.ceil(nAB/2),nB=nAB-nA;
 const even=(lists,need)=>{const out=[],L=lists.map(shuffle);let k=0;while(out.length<need&&L.some(l=>l.length)){const l=L[k%L.length];if(l.length)out.push(l.shift());k++}return out};
 const C=even(pools.map(p=>p.filter(w=>w.ex)),nC),used=new Set(C.map(w=>w.day+'-'+w.no));
 const AB=even(pools.map(p=>p.filter(w=>!used.has(w.day+'-'+w.no))),nA+nB);
 const sAB=shuffle(AB);return{A:sAB.slice(0,nA),B:sAB.slice(nA,nA+nB),C:shuffle(C)};
}
const shortM=(m,lim=17)=>{const first=String(m).split(';')[0].trim(),it=first.split(/,\s*/).filter(Boolean);let o=it[0]||m;for(const x of it.slice(1)){if(o.length+2+x.length>lim)break;o+=', '+x}if(o.length>lim)o=o.replace(/\s*\([^)]*\)\s*$/,'').trim();if(o.length>lim)o=o.replace(/\([^)]*\)\s*/g,'').trim();return o||first};
// ── PDF 그리기 ──
const C_INK=[0.114,0.141,0.2],C_RED=[0.878,0.322,0.357],C_GRAY=[0.353,0.384,0.455],C_LIGHT=[0.788,0.804,0.839],C_PINK=[0.992,0.925,0.929],C_MUTE=[0.42,0.45,0.52];
async function needFontkit(){if(!window.fontkit){try{await loadScript('https://cdn.jsdelivr.net/npm/@pdf-lib/fontkit@1.1.1/dist/fontkit.umd.min.js')}catch(e){await loadScript('/_blob/509b3a0a75e7868c5906b7359827f1c6')}}return window.fontkit}
const fontBytes={};
// 이름·날짜용 필기체 (나눔손글씨 펜, OFL)
const HAND_URL='/report/fonts/NanumPenScript-Regular.ttf';
let handBytes=null;const getHand=()=>handBytes??=fetch(HAND_URL).then(r=>{if(!r.ok)throw new Error('필기체 폰트를 불러오지 못했어요');return r.arrayBuffer()});
let handFace=null;const loadHandFace=()=>handFace??=getHand().then(async b=>{const ff=new FontFace('PIFHand',b);await ff.load();document.fonts.add(ff);return ff});
async function getFont(k){return fontBytes[k]??=fetch('/_blob/'+FONT_IDS[k]).then(r=>{if(!r.ok)throw new Error('폰트를 불러오지 못했어요');return r.arrayBuffer()})}
async function emojiPng(ch){
 const cv=document.createElement('canvas');cv.width=cv.height=96;const cx=cv.getContext('2d');
 cx.font='76px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';cx.textBaseline='middle';cx.textAlign='center';cx.fillText(ch,48,52);
 const b=await new Promise(r=>cv.toBlob(r,'image/png'));return new Uint8Array(await b.arrayBuffer());
}
async function makeWmKit(out){
 const {rgb}=window.PDFLib;const fk=await needFontkit();out.registerFontkit(fk);
 const [r,s,b]=await Promise.all(['R','S','B'].map(getFont));
 const F={R:await out.embedFont(r,{subset:true}),S:await out.embedFont(s,{subset:true}),B:await out.embedFont(b,{subset:true})};
 const em={};
 const col=a=>rgb(a[0],a[1],a[2]);
 const W=(f,sz,t)=>F[f].widthOfTextAtSize(t,sz);
 const fit=(f,sz,t,max,min=6.5)=>{let z=sz;while(z>min&&W(f,z,t)>max)z-=0.25;return z};
 const T=(pg,t,x,y,f,sz,c=C_INK)=>{pg.drawText(t,{x,y,size:sz,font:F[f],color:col(c)});return W(f,sz,t)};
 const L=(pg,x1,y1,x2,y2,c=C_LIGHT,th=0.7)=>pg.drawLine({start:{x:x1,y:y1},end:{x:x2,y:y2},thickness:th,color:col(c)});
 const E=async(pg,ch,x,y,sz)=>{em[ch]??=await out.embedPng(await emojiPng(ch));pg.drawImage(em[ch],{x,y:y-sz*0.18,width:sz,height:sz})};
 const hp={};const HI=async(pg,t,x,y,hgt,c)=>{const k=t+c;hp[k]??=await textPng(t,c,true).then(async p=>({e:await out.embedPng(p.bytes),ar:p.ar}));const {e,ar}=hp[k];pg.drawImage(e,{x,y,width:hgt*ar,height:hgt});return hgt*ar};
 return{F,W,fit,T,L,E,col,HI};
}
const PW=595.28,PH=841.89,MX=37,MT=34;
function secHead(K,pg,y,tag,name,desc,cnt){
 const {T,W,col}=K;
 pg.drawRectangle({x:MX,y:y-3.5,width:W('B',9.5,tag)+10,height:15,color:col(C_INK)});T(pg,tag,MX+5,y,'B',9.5,[1,1,1]);
 let x=MX+W('B',9.5,tag)+16;x+=T(pg,name,x,y,'B',11)+7;T(pg,desc,x,y+0.5,'R',8.2,C_GRAY);
 const c=cnt+'문항';T(pg,c,PW-MX-W('S',8.2,c),y+0.5,'S',8.2,C_RED);
}
function foot(K,pg,txt,right){const {T,W}=K;T(pg,txt,PW/2-W('R',7.2,txt)/2-40,22,'R',7.2,[0.54,0.57,0.63]);T(pg,right,PW/2+W('R',7.2,txt)/2-30,22,'R',7.2,[0.54,0.57,0.63])}
// 학생 1명분 시험지(2쪽)를 out에 추가하고 정답 데이터를 돌려줌
async function drawWmTest(K,out,o){
 const {T,W,L,fit,E,col}=K,{book,days,total,name,date,re,set}=o,{A,B,C}=set;
 const bk=bookOf(book),lab=days.length===1?`Day ${days[0]}`:`Day ${days[0]}–${days.at(-1)}`,ft=`PIF영어 · 워드마스터 ${bk.name} · ${lab}`;
 // 1쪽
 let pg=out.addPage([PW,PH]);let y=PH-MT-8;
 T(pg,`WORD MASTER · ${bk.name}`,MX,y,'B',7.8,C_RED);y-=24;
 const tw=T(pg,lab,MX,y,'B',21);T(pg,'Review Test',MX+tw+6,y,'S',11,C_GRAY);y-=15;
 T(pg,`영한 ${A.length} · 한영 ${B.length} · 예문 ${C.length}  |  빈칸의 첫 글자를 보고 알맞은 단어를 쓰세요.`,MX,y,'R',8.4,C_GRAY);
 // 이름 상자
 const bx=PW-MX-210,bw=210,rh=21.5,by=PH-MT-4-rh*3;
 pg.drawRectangle({x:bx,y:by,width:bw,height:rh*3,borderColor:col(C_INK),borderWidth:1});
 for(let j=1;j<3;j++)L(pg,bx,by+rh*j,bx+bw,by+rh*j,C_LIGHT,0.6);L(pg,bx+42,by,bx+42,by+rh*3,C_LIGHT,0.6);
 ['이름','날짜','점수'].forEach((t,j)=>{const yy=by+rh*(2-j)+7;T(pg,t,bx+21-W('S',8.6,t)/2,yy,'S',8.6,C_GRAY)});
 const nw=name?await K.HI(pg,name,bx+50,by+rh*2+1.5,rh-3,'#1b2a4a'):0;
 if(re)T(pg,'재시험',bx+50+nw+7,by+rh*2+6.5,'B',10.5,[0.76,0.09,0.36]);
 await K.HI(pg,date,bx+50,by+rh+1.5,rh-3,'#1b2a4a');const sc=`/ ${total}`;T(pg,sc,bx+bw-10-W('S',9,sc),by+7,'S',9,[0.54,0.57,0.63]);
 y=by-9;pg.drawLine({start:{x:MX,y},end:{x:PW-MX,y},thickness:2.2,color:col(C_INK)});
 const rowH=total>=40?33:(total>=30?45:38),colW=(PW-2*MX-20)/2;
 let n=0;
 const grid=(list,draw)=>{const half=Math.ceil(list.length/2);for(let i=0;i<half;i++){[list[i],list[half+i]].forEach((w,c)=>{if(!w)return;const x=MX+c*(colW+20),num=(c?half+i:i)+1+n;draw(w,x,y-rowH*(i+1)+6,num);L(pg,x,y-rowH*(i+1)+2.5,x+colW,y-rowH*(i+1)+2.5)})}y-=rowH*half;n+=list.length};
 y-=22;secHead(K,pg,y,'A','영어 → 우리말','뜻을 쓰세요',A.length);y-=4;
 grid(A,(w,x,yy,num)=>{T(pg,String(num),x,yy,'B',8.2,C_RED);T(pg,w.w,x+20,yy,'B',fit('B',11.2,w.w,colW-24))});
 y-=30;secHead(K,pg,y,'B','우리말 → 영어','첫 글자로 시작하는 단어를 쓰세요',B.length);y-=4;
 grid(B,(w,x,yy,num)=>{T(pg,String(num),x,yy,'B',8.2,C_RED);const m=shortM(w.m),hx=x+colW-82;T(pg,m,x+20,yy,'R',fit('R',10,m,hx-x-26,7));T(pg,w.w[0],hx,yy,'B',11);L(pg,hx+W('B',11,w.w[0])+1.5,yy-1.5,x+colW,yy-1.5,C_INK,0.9)});
 foot(K,pg,ft,`${total}문항`);
 // 2쪽: 예문
 pg=out.addPage([PW,PH]);y=PH-MT-12;
 secHead(K,pg,y,'C','예문 빈칸','문맥에 맞게 형태를 바꿔 쓰세요 (첫 글자 제시)',C.length);y-=10;
 const exH=Math.min(66,(y-70)/Math.max(1,C.length)),forms=[];
 for(const[j,w]of C.entries()){
  const top=y-exH*j,mm=String(w.ex).match(/\{([^}]+)\}/),form=mm?mm[1]:w.w;forms.push(form);
  const pre=mm?w.ex.slice(0,mm.index):w.ex,post=mm?w.ex.slice(mm.index+mm[0].length):'';
  T(pg,String(n+j+1),MX,top-17,'B',8.2,C_RED);
  // 문장: 단어 단위 줄바꿈, 빈칸은 앞뒤 단어와 붙여 둠
  const sz=11.2,maxW=PW-2*MX-22,bw2=Math.max(46,Math.min(112,form.length*7+12));
  const pw=pre.trim()?pre.trim().split(/\s+/):[],qw=post.trim()?post.trim().split(/\s+/):[];
  const glueL=pre&&!pre.endsWith(' ')?'':' ';
  const toks=[...pw.slice(0,-1).map(t=>({t})),{blank:true,before:pw.at(-1)||'',after:(post.startsWith(' ')||!qw.length)?'':qw[0],gap:post.startsWith(' ')},...(post.startsWith(' ')?qw:qw.slice(1)).map(t=>({t}))];
  if(toks[toks.length-1]&&!toks[toks.length-1].blank&&toks.length>1){const a=toks[toks.length-2],b2=toks[toks.length-1];if(!a.blank&&b2.t.length<14){a.t=a.t+'\u00a0'+b2.t;toks.pop()}}
  const tokW=k=>k.blank?(k.before?W('R',sz,k.before+' '):0)+W('B',sz,form[0])+bw2+(k.after?W('R',sz,k.after):0)+(k.gap&&k.after?W('R',sz,' '):0):W('R',sz,k.t.replace('\u00a0',' '));
  const lines=[[]];let lw=0;const sp=W('R',sz,' ');
  for(const k of toks){const w2=tokW(k);if(lines.at(-1).length&&lw+sp+w2>maxW){lines.push([]);lw=0}lw+=(lines.at(-1).length?sp:0)+w2;lines.at(-1).push(k)}
  let ly=top-17;
  for(const ln of lines){let x=MX+22;for(const[q,k]of ln.entries()){if(q)x+=sp;if(k.blank){if(k.before)x+=T(pg,k.before+' ',x,ly,'R',sz);x+=T(pg,form[0],x,ly,'B',sz);L(pg,x+1,ly-2,x+bw2,ly-2,C_INK,0.9);x+=bw2+1;if(k.after){if(k.gap)x+=sp;x+=T(pg,k.after,x,ly,'R',sz)}}else x+=T(pg,k.t.replace('\u00a0',' '),x,ly,'R',sz)}ly-=17}
  // 해석 + 어원 배지
  const ky=ly+3,rt=ROOTMAP[w.w];let bwid=0;
  if(rt){
   const parts=[[rt.root,'B',C_RED,8.6],[' = '+rt.m,'S',C_INK,8.4]];if(rt.ex)parts.push([' ('+rt.ex+')','R',[0.54,0.57,0.63],7.6]);
   const eW=rt.em?11:0;bwid=parts.reduce((a,p)=>a+W(p[1],p[3],p[0]),0)+eW+12;
   const bx2=PW-MX-bwid;pg.drawRectangle({x:bx2,y:ky-3.8,width:bwid,height:13.5,color:col(C_PINK)});
   let x=bx2+6;if(rt.em){await E(pg,rt.em,x,ky,9.5);x+=eW}for(const p of parts)x+=T(pg,p[0],x,ky,p[1],p[3],p[2]);
  }
  const ko=w.exk||'';T(pg,ko,MX+22,ky,'R',fit('R',8.6,ko,PW-2*MX-22-bwid-10,6.8),C_MUTE);
  L(pg,MX,top-exH+4,PW-MX,top-exH+4);
 }
 const ny=y-exH*C.length-6;pg.drawRectangle({x:MX,y:ny-2,width:2,height:11,color:col(C_RED)});T(pg,'예문형은 문장 속 형태(시제·복수형 등)까지 맞아야 정답입니다.',MX+7,ny,'R',8,C_GRAY);
 foot(K,pg,ft,`${total}문항`);
 return{lab,name,A,B,C,forms,re};
}
// 정답지 1쪽 (학생별 문제가 달라서 학생마다 1쪽)
function drawWmAnswer(K,out,a,bookName){
 const {T,W,L,fit}=K;const pg=out.addPage([PW,PH]);let y=PH-MT-8;
 T(pg,`WORD MASTER · ${bookName} · 정답`,MX,y,'B',7.8,C_RED);y-=20;
 const tt=`${a.lab} · ${a.name}${a.re?' (재시험)':''}`;T(pg,tt,MX,y,'B',15);
 const rh=19,colW=(PW-2*MX-20)/2;let n=0;
 const row=(x,yy,w,num,q,qf,ans,af,qw)=>{T(pg,String(num),x,yy,'B',8,C_RED);const qz=fit(qf,9.4,q,qw);T(pg,q,x+18,yy,qf,qz,qf==='R'?C_GRAY:C_INK);const az=fit(af,9.6,ans,w-qw-26,6.6);T(pg,ans,x+w-W(af,az,ans),yy,af,az);L(pg,x,yy-5,x+w,yy-5,[0.85,0.86,0.89],0.5)};
 y-=24;secHead(K,pg,y,'A','영어 → 우리말','뜻 중 하나 이상 쓰면 정답',a.A.length);y-=6;
 for(const w of a.A){n++;y-=rh;T(pg,String(n),MX,y,'B',8,C_RED);T(pg,w.w,MX+18,y,'B',fit('B',9.6,w.w,92));T(pg,w.m,MX+118,y,'S',fit('S',9.2,w.m,PW-2*MX-120,6.4));L(pg,MX,y-5,PW-MX,y-5,[0.85,0.86,0.89],0.5)}
 const two=(list,qf,af,qtxt,atxt)=>{const half=Math.ceil(list.length/2);for(let i=0;i<half;i++){[list[i],list[half+i]].forEach((w,c)=>{if(!w)return;row(MX+c*(colW+20),y-rh*(i+1),colW,n+(c?half+i:i)+1,qtxt(w),qf,atxt(w),af,colW*0.55)})}y-=rh*half;n+=list.length};
 y-=24;secHead(K,pg,y,'B','우리말 → 영어','',a.B.length);y-=6;two(a.B,'R','B',w=>shortM(w.m),w=>w.w);
 y-=24;secHead(K,pg,y,'C','예문 빈칸','기본형 → 문장 속 형태',a.C.length);y-=6;two(a.C.map((w,j)=>({...w,f:a.forms[j]})),'R','B',w=>w.w+' →',w=>w.f);
}

// ───────── 학생별 표지 · 목차 (양면 1장: 앞=목차·점수, 뒤=오답 정리) ─────────
const hex3=h=>{const n=parseInt(h.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]};
const mix=(c,t)=>c.map(v=>v+(1-v)*t);
const KCOL={wm:hex3('#e0525b'),gr:hex3('#2f6fd6'),vt:hex3('#1f8a5b')};
const KTAG={wm:'WORD MASTER',gr:'GRAMMAR',vt:'VOCATREE'};
function rr(pg,x,yTop,w,hh,r,o){
 const p=`M ${r} 0 H ${w-r} Q ${w} 0 ${w} ${r} V ${hh-r} Q ${w} ${hh} ${w-r} ${hh} H ${r} Q 0 ${hh} 0 ${hh-r} V ${r} Q 0 0 ${r} 0 Z`;
 pg.drawSvgPath(p,{x,y:yTop,...o});
}
function coverItem(j){
 const T=TK(),d=j.doc,s=j.s,k=j.k,st=s[k];
 if(k==='wm'){
  const n=d.gen?d.n:(d.to-d.from+1),i=d.gen?d.i:d.from;
  const total=d.gen?(j.re?T.wm.qR({...st,n},`${i}-${n}`):T.wm.q({...st,n},S.en[s.id]?.wm)):T.wm.q(st,j.re?{}:S.en[s.id]?.wm);
  return{k,title:`워드마스터 ${bookOf(d.gen?d.book:st.b).name}`,range:wl(i,n),q:total,crit:`${T.wm.pass}% 이상 통과`,score:'score'};
 }
 if(k==='gr')return{k,title:`문법 출제자의 시선 ${st.lv==='gb'?'기본':'실력'}`,range:glab(st.lv,d.no),q:0,crit:`${T.gr.min} 이상 통과 · 등급 평가`,score:'grade'};
 return{k,title:`보카트리 ${VTL[st.lv]?.name||''}`,range:`${d.no}강`,q:T.vt.q(st,j.re?{}:S.en[s.id]?.vt),crit:`${T.vt.pass}% 이상 통과`,score:'score'};
}
function drawCover(K,out,o){
 const {T,W,L,fit,col}=K,{rgb}=window.PDFLib;
 const sc=hex3(o.color),pale=mix(sc,0.9),INK=C_INK,GR=C_GRAY;
 // ── 앞면
 let pg=out.addPage([PW,PH]);
 pg.drawRectangle({x:0,y:PH-14,width:PW,height:14,color:col(sc)});
 let y=PH-58;
 T(pg,o.re?'PIF ENGLISH · RETEST PACK':'PIF ENGLISH · DAILY TEST PACK',MX,y,'B',8.5,sc);
 const dt=o.date,dw=W('B',22,dt);T(pg,dt,PW-MX-dw,y-26,'B',22,INK);
 const sub=`${o.cls}${o.ta?' · '+o.ta:''}`;T(pg,sub,PW-MX-W('R',9,sub),y-42,'R',9,GR);
 y-=40;
 const nz=fit('B',38,o.name,PW-MX*2-dw-90,20);const nw=T(pg,o.name,MX,y,'B',nz,INK);
 T(pg,o.re?'재시험':'학생',MX+nw+8,y+2,'S',14,o.re?C_RED:GR);
 y-=26;
 const tot=o.items.length,pages=o.items.reduce((a,x)=>Math.max(a,x.page+x.pages-1),2);
 T(pg,`오늘 볼 시험 ${tot}개  ·  이 묶음 ${pages}쪽(${pages/2}장)`,MX,y,'S',10.5,GR);
 y-=20;L(pg,MX,y,PW-MX,y,C_LIGHT,0.8);
 // CONTENTS
 y-=30;
 pg.drawRectangle({x:MX,y:y-4,width:W('B',9,'CONTENTS')+12,height:16,color:col(INK)});T(pg,'CONTENTS',MX+6,y,'B',9,[1,1,1]);
 T(pg,'오늘의 시험 순서',MX+W('B',9,'CONTENTS')+20,y,'B',13,INK);
 y-=16;
 const cw=PW-MX*2,chh=o.items.length>4?66:76;
 for(const[ix,it]of o.items.entries()){
  const kc=KCOL[it.k],top=PH-(y);// svg origin는 위쪽 기준
  rr(pg,MX,y,cw,chh,12,{color:col(mix(kc,0.93)),borderColor:col(mix(kc,0.6)),borderWidth:0.8});
  // 번호 원
  const cx=MX+26,cy=y-chh/2;pg.drawCircle({x:cx,y:cy,size:15,color:col(kc)});
  const ns=String(ix+1);T(pg,ns,cx-W('B',14,ns)/2,cy-5,'B',14,[1,1,1]);
  let x=MX+52,ty=y-22;
  const tag=KTAG[it.k];pg.drawRectangle({x,y:ty-3,width:W('B',7,tag)+10,height:12,color:col(kc)});T(pg,tag,x+5,ty,'B',7,[1,1,1]);
  let tx=x+W('B',7,tag)+16;
  if(it.re){const rw=W('B',7.5,'재시험')+10;pg.drawRectangle({x:tx,y:ty-3,width:rw,height:12,color:col(C_RED)});T(pg,'재시험',tx+5,ty,'B',7.5,[1,1,1]);tx+=rw+6}
  T(pg,it.title,tx,ty,'S',9.5,GR);
  const rz=fit('B',19,it.range,250,11);T(pg,it.range,x,ty-25,'B',rz,INK);
  T(pg,`${it.q?it.q+'문항 · ':''}${it.crit}`,x,ty-40,'R',8.6,GR);
  // 점수 칸
  const bx=MX+cw-196,bw=120,bh=34,by=cy+bh/2;
  rr(pg,bx,by,bw,bh,8,{color:col([1,1,1]),borderColor:col(mix(kc,0.45)),borderWidth:0.9});
  T(pg,it.score==='grade'?'등급':'점수',bx+9,cy-3.5,'S',8.5,GR);
  if(it.q){const qq=`/ ${it.q}`;T(pg,qq,bx+bw-9-W('B',11,qq),cy-4,'B',11,INK)}
  // 통과·재시험 체크
  const ck=(lx,ly,t)=>{rr(pg,lx,ly+9,10,10,2.5,{borderColor:col(GR),borderWidth:0.9});T(pg,t,lx+14,ly+0.5,'R',8,GR)};
  ck(bx+bw+12,cy+5,'통과');ck(bx+bw+12,cy-11,'재시험');
  // 쪽 번호
  const pp=`${it.page}쪽`;T(pg,pp,PW-MX-12-W('B',11,pp),y-17,'B',11,kc);
  y-=chh+10;
 }
 // 과제 확인
 y-=12;
 T(pg,'과제 확인',MX,y,'B',12,INK);T(pg,'해당 등급에 ○ 표시',MX+W('B',12,'과제 확인')+8,y+1,'R',8.5,GR);
 y-=10;
 for(const[, lab]of o.hw){
  y-=24;L(pg,MX,y-7,PW-MX,y-7,mix(C_LIGHT,0.4),0.6);
  T(pg,fit('S',10,lab,250)===10?lab:lab,MX+4,y,'S',fit('S',10,lab,250),INK);
  const gs=['A+','A','B','C','D','F'];let gx=PW-MX-gs.length*34;
  for(const g of gs){pg.drawCircle({x:gx+12,y:y+3.5,size:11,borderColor:col(C_LIGHT),borderWidth:0.8});T(pg,g,gx+12-W('S',8.5,g)/2,y,'S',8.5,GR);gx+=34}
 }
 // 조교 메모
 y-=36;
 const mh=Math.max(70,y-70);
 T(pg,'조교 메모',MX,y,'B',12,INK);T(pg,'피드백에 쓸 내용을 적어 두세요',MX+W('B',12,'조교 메모')+8,y+1,'R',8.5,GR);
 y-=10;rr(pg,MX,y,cw,mh,10,{color:col(pale),borderColor:col(mix(sc,0.7)),borderWidth:0.7});
 for(let ly=y-26;ly>y-mh+8;ly-=22)L(pg,MX+14,ly,PW-MX-14,ly,mix(sc,0.75),0.5);
 const tip='시험이 끝나면 이 표지를 맨 위에 두고 함께 제출하세요.';T(pg,tip,PW/2-W('R',8,tip)/2,34,'R',8,GR);
 // ── 뒷면: 오답 정리
 pg=out.addPage([PW,PH]);
 pg.drawRectangle({x:0,y:PH-14,width:PW,height:14,color:col(sc)});
 y=PH-58;T(pg,'WRONG ANSWER NOTE',MX,y,'B',8.5,sc);
 y-=28;const t2='오답 정리';T(pg,t2,MX,y,'B',22,INK);T(pg,o.name,MX+W('B',22,t2)+10,y+1,'S',12,GR);
 y-=18;T(pg,'틀린 문제를 옮겨 적고 바른 답과 헷갈린 이유를 한 줄로 정리해요.',MX,y,'R',9.5,GR);
 y-=24;
 const c1=MX,c2=MX+70,c3=MX+250,c4=MX+400;
 pg.drawRectangle({x:MX,y:y-8,width:cw,height:24,color:col(pale)});
 T(pg,'시험·번호',c1+8,y,'S',9,INK);T(pg,'내가 쓴 답 / 문제',c2+8,y,'S',9,INK);T(pg,'바른 답',c3+8,y,'S',9,INK);T(pg,'헷갈린 이유',c4+8,y,'S',9,INK);
 y-=8;const yTop=y;
 let rows=0;for(let ly=y-26;ly>60;ly-=26){L(pg,MX,ly,PW-MX,ly,C_LIGHT,0.6);rows++}
 const yBot=yTop-rows*26;
 for(const cx2 of[c2,c3,c4])L(pg,cx2,yTop,cx2,yBot,mix(C_LIGHT,0.3),0.5);
 L(pg,MX,yTop,PW-MX,yTop,mix(sc,0.5),0.9);
}

// 채점 기록표 (1쪽, 파트별) — 선생님용
const ANSM=()=>S.gen?.ansMode||(S.gen?.ans?'teacher':'none');
// 정답지: 학생별 배부용 / 선생님용 통합 — 둘 다 고를 수 있음
// 학생별 배부용 정답지는 기본으로 켬 (원장 12/22). 정답지는 시험지 뒤에 학생별로 새 종이에서 따로 나옴
const ANS_S=()=>S.gen?.ansS??true;
const ANS_T=()=>false; // 선생님용 통합은 쪽수가 많아 뺌
function drawScoreSheet(K,out,o){
 const {T,W,L,fit,col}=K,NAVY=[0.07,0.13,0.27],GOLD=[0.98,0.78,0.25],GR=C_GRAY,cw=PW-MX*2;
 const pg=out.addPage([PW,PH]);
 pg.drawRectangle({x:0,y:PH-108,width:PW,height:108,color:col(NAVY)});
 pg.drawRectangle({x:0,y:PH-111,width:PW,height:3,color:col(GOLD)});
 let y=PH-44;
 T(pg,'PIF ENGLISH · SCORE SHEET',MX,y,'B',8.5,GOLD);
 T(pg,'채점 기록표',MX,y-40,'B',30,[1,1,1]);
 const pill='교사용';const pw=W('B',9,pill)+16;pg.drawRectangle({x:MX+W('B',30,'채점 기록표')+12,y:y-36,width:pw,height:18,color:col(C_RED)});T(pg,pill,MX+W('B',30,'채점 기록표')+20,y-31,'B',9,[1,1,1]);
 const dt=o.date;T(pg,dt,PW-MX-W('B',20,dt),y-22,'B',20,[1,1,1]);
 const sub=`${o.cls} · ${o.kind}`;T(pg,sub,PW-MX-W('R',9,sub),y-38,'R',9,[0.75,0.8,0.9]);
 y=PH-134;
 const nRows=o.parts.reduce((a,p)=>a+p.rows.length,0),avail=y-56-o.parts.length*46;
 const rH=Math.max(15,Math.min(26,avail/Math.max(nRows,1)));
 const c1=MX+12,c2=MX+128,c3=MX+330,c4=MX+418,c5=MX+470;
 for(const p of o.parts){
  const kc=KCOL[p.k];
  y-=4;pg.drawRectangle({x:MX,y:y-16,width:cw,height:24,color:col(mix(kc,0.88))});pg.drawRectangle({x:MX,y:y-16,width:5,height:24,color:col(kc)});
  const tag=KTAG[p.k];pg.drawRectangle({x:MX+14,y:y-9,width:W('B',7,tag)+10,height:12,color:col(kc)});T(pg,tag,MX+19,y-6,'B',7,[1,1,1]);
  T(pg,p.title,MX+30+W('B',7,tag),y-6.5,'B',11,C_INK);
  T(pg,p.crit,PW-MX-10-W('R',8.5,p.crit),y-6,'R',8.5,GR);
  y-=22;
  T(pg,'학생',c1,y-8,'S',8,GR);T(pg,'범위',c2,y-8,'S',8,GR);T(pg,p.score==='grade'?'등급':'점수',c3,y-8,'S',8,GR);T(pg,'통과',c4,y-8,'S',8,GR);T(pg,'재시험',c5,y-8,'S',8,GR);
  y-=12;L(pg,MX,y,PW-MX,y,mix(kc,0.5),0.8);
  for(const r of p.rows){
   const yb=y-rH,ym=yb+rH/2-3.5;
   pg.drawCircle({x:c1+3,y:ym+3.5,size:3,color:col(hex3(r.color))});
   T(pg,r.name,c1+11,ym,'S',fit('S',10,r.name,c2-c1-18),C_INK);
   const lab=r.lab+(r.re?' (재시험)':'');T(pg,lab,c2,ym,'R',fit('R',9.3,lab,c3-c2-12),r.re?C_RED:C_INK);
   if(r.q){const qq=`/ ${r.q}`;T(pg,qq,c4-18-W('R',9,qq),ym,'R',9,GR)}
   for(const cx of[c4,c5])pg.drawRectangle({x:cx+4,y:yb+rH/2-5,width:10,height:10,borderColor:col(GR),borderWidth:0.8});
   L(pg,MX,yb,PW-MX,yb,C_LIGHT,0.5);y=yb;
  }
  y-=14;
 }
 const tip='채점이 끝나면 이 표를 보고 조교 입력에 점수를 넣어 주세요.';T(pg,tip,PW/2-W('R',8,tip)/2,28,'R',8,GR);
}
// 학생별 정답지 시작 쪽 오른쪽 위: '학생 배부용' 캡슐 + 이름
async function ansTag(out,page,name,color,stampFn){
 const {rgb}=window.PDFLib,sz=page.getSize(),c=hex3(color),C=rgb(c[0],c[1],c[2]),Wt=rgb(1,1,1);
 const hgt=22,lab='학생 배부용',w1=lab.length*12.5+22,w2=Math.max(48,name.length*13+22),w=w1+w2,x=sz.width-w-14,y=sz.height-hgt-8,r=hgt/2;
 const cap=(x0,ww,o)=>page.drawSvgPath(`M ${r} 0 H ${ww-r} A ${r} ${r} 0 0 1 ${ww-r} ${hgt} H ${r} A ${r} ${r} 0 0 1 ${r} 0 Z`,{x:x0,y:y+hgt,...o});
 cap(x,w,{color:Wt,borderColor:C,borderWidth:1.4});
 cap(x+w1,w2,{color:C});
 await stampFn(page,lab,[x+6,y+2,hgt-3],color);
 await stampFn(page,name,[x+w1+6,y+2,hgt-3],'#ffffff');
}

// ───────── 시험지 은행 · 출제 ─────────
// bank/{kind}_{no}: kind gs(문법 실력) gb(문법 기본) vf ve vs(보카트리) wm(워드마스터·어휘책: book, from, to)
const KIND={gs:'출제자의 시선 실력',gb:'출제자의 시선 기본',hs:'출제자의 시선 실력 과제용',hb:'출제자의 시선 기본 과제용',vf:'보카트리 Fundamental',ve:'보카트리 Essential',vs:'보카트리 Spectrum',wm:'워드마스터·어휘책'};
function bankFor(s,k,i,re){
 if(k==='gr'){const d=BANK[`${s.gr.lv||'gs'}_${i}`];return d?[d]:[]}
 if(k==='vt'){const d=BANK[`v${s.vt.lv}_${i}`];return d?[d]:[]}
 const nn=s.wm.n||2;if(canGen(s.wm.b,i,nn))return[{gen:true,key:`gen_${s.wm.b}_${i}_${nn}`,book:s.wm.b,i,n:nn}];
 const a=i,b=i+nn-1,W=Object.values(BANK).filter(d=>d.kind==='wm'&&d.book===s.wm.b);
 // 범위가 딱 맞는 시험지(A형·B형)가 있으면 그것 하나, 재시험은 B형 우선
 const ex=W.filter(d=>d.from===a&&d.to===b);
 if(ex.length){const want=re?'B':'A';return [ex.find(d=>(d.ver||'A')===want)||ex[0]]}
 return W.filter(d=>d.from<=b&&d.to>=a&&(!d.ver||d.ver==='A')).sort((x,y)=>x.from-y.from);
}
// 재시험 대상 범위: 같은 범위 반복(why) → 현재 범위, 병행형 재시험(rts) → 그 범위
function retestRanges(s,k){
 const st=s[k],T=TK()[k],L=[];
 if(st.why)L.push({i:st.i,lab:T.lab(st)});
 for(const x of(st.rts||[]))L.push({i:k==='wm'?rk(x).i:+x,lab:T.labR(st,x),n:k==='wm'?rk(x).n:1});
 return L;
}
const genInc=(sid,k)=>S.gen?.inc?.[sid]?.[k]!==false;
const genRt=(s,k)=>{const v=S.gen?.rt?.[s.id]?.[k];return v===undefined?retestRanges(s,k).length>0:v};
// 미리 출제: 0=오늘, 1=다음 수업, 2=다다음 수업 (그 사이 모두 통과한다고 보고 범위를 당김)
const AH=()=>+(S.gen?.ahead||0);
const atI=(s,k)=>{const st=s[k],c=TK()[k];return Math.min(st.i+c.step(st)*AH(),c.max(st)||9999)};
const genDate=()=>{let d=S.date;for(let n=0;n<AH();n++)d=nextDay(d);return d};
const AHL=['오늘','다음 수업','다다음 수업'];
// 오늘 시험 종류(범위가 같은 시험지는 하나로) — 여분 출력용
function todayTypes(){
 const T=TK(),m=new Map();
 for(const[ix,s]of S.students.entries())for(const k of tracks(s)){
  if(!genInc(s.id,k))continue;const ai=atI(s,k),docs=bankFor(s,k,ai);if(!docs.length)continue;
  const key=k+':'+docs.map(d=>d.key).join('+');if(m.has(key))continue;
  const st=s[k],name=k==='wm'?`${bookOf(st.b).custom?'어휘':'워드마스터'} ${bookOf(st.b).name}`:k==='gr'?'문법 출제자의 시선':'보카트리';
  m.set(key,{key,k,s,docs,lab:`${name} ${T[k].lab(st,ai)}${k==='wm'?` · ${fmtN(T.wm.q(st,S.en[s.id]?.wm||{}))}문항`:''}`});
 }
 return[...m.values()];
}
// 출제자의 시선 과제용: 기본은 다음 회차(오늘 결과가 들어오면 그 결과대로), 조교가 바꿀 수 있음
function hwDef(s){const st=s.gr,en=S.en[s.id]?.gr;if(AH())return Math.min(atI(s,'gr')+1,GMAX);if(en&&en.v!=null&&en.v!==''){try{return calc(s).out.gr.i}catch(e){}}return Math.min(st.i+1,GMAX)}
const hwOf=s=>{const v=S.gen?.hw?.[s.id]||{};return{on:v.on!==false,i:+v.i||hwDef(s)}};
const hwDoc=(s,i)=>BANK[`${s.gr.lv==='gb'?'hb':'hs'}_${i}`];
const spOf=key=>S.gen?.sp?.[key]||{on:false,n:1};
function vSpare(){
 const ty=todayTypes();
 const on=ty.filter(t=>spOf(t.key).on),cnt=on.reduce((n,t)=>n+spOf(t.key).n,0);
 return `<details class="blk spd" id="spd"${S.ui?.spOpen?' open':''}><summary><b>여분시험지 출력</b>${cnt?` <span class="bx p">${on.length}종 ${cnt}부</span>`:''}<span class="cap"></span></summary><p class="note" style="margin:6px 0 0">이름 칸은 비우고 날짜만 넣어요 · 당일 재시험·선생님 확인용</p>
 ${ty.length?ty.map(t=>{const v=spOf(t.key);return `<div class="row" style="justify-content:space-between;flex-wrap:nowrap;gap:10px;padding:5px 0"><label class="ck" style="flex:1">${''}<input type="checkbox" id="sp-${h(t.key)}" data-sp="${h(t.key)}"${v.on?' checked':''}> ${h(t.lab)}</label><span class="spn"><input type="number" inputmode="numeric" min="1" max="30" id="spn-${h(t.key)}" data-spn="${h(t.key)}" value="${v.n||1}" aria-label="여분 매수">부</span></div>`}).join(''):'<p class="note" style="margin:6px 0 0">오늘 출제할 시험지가 정해지면 여기에 종류가 나와요.</p>'}</details>`;
}
// 시험지 출제 첫 화면: 신규 학생 추가 (진도는 직접 기입)
function addStuCard(){
 // 평소엔 버튼만, 누르면 펼침 (원장 12/22)
 if(!S.ui?.nsOpen)return `<div class="bar" id="nscard" style="margin:0 0 12px"><button class="btn s" data-a="nsopen">+ 신규 학생 추가</button></div>`;
 const u=S.ui?.ns||{},f0=S.students[0],bk=u.b||f0?.wm.b||'hc',wn=+(u.wn||f0?.wm.n||2),gl=u.gl||f0?.gr.lv||'gs',vl=u.vl??'';
 const num=(id,k,v,max,ph)=>`<input type="number" inputmode="numeric" min="1" max="${max}" id="${id}" data-ns="${k}" value="${h(v??'')}" placeholder="${ph}" style="width:76px">`;
 return `<section class="card" id="nscard"><span class="lb" style="display:flex;justify-content:space-between;gap:8px"><span><b>신규 학생 추가</b> · 시작 진도를 직접 적어 주세요. 추가한 뒤에도 아래 카드에서 바로 고칠 수 있어요</span><button class="btn s xs" data-a="nsclose">닫기</button></span>
 <div class="row"><input type="text" id="ns-name" data-ns="name" value="${h(u.name||'')}" placeholder="이름" style="flex:1;min-width:90px"><input type="text" id="ns-sch" data-ns="sch" value="${h(u.sch||'')}" placeholder="학교·학년 (선택) 예: 배명중1" style="flex:1.4;min-width:130px"></div>
 <div class="row" style="margin-top:8px"><span class="note" style="min-width:48px">단어</span><select id="ns-b" data-ns="b" aria-label="어휘 교재">${bookOpts(bk,false)}</select><span style="white-space:nowrap">Day ${num('ns-wi','wi',u.wi,bookDays(bk),'1')}</span><select id="ns-wn" data-ns="wn" aria-label="배부 Day 수">${[1,2,3,4,5].map(d=>`<option value="${d}"${wn===d?' selected':''}>${d}일 배부</option>`).join('')}</select></div>
 <div class="row" style="margin-top:8px"><span class="note" style="min-width:48px">문법</span><select id="ns-gl" data-ns="gl" aria-label="출제자의 시선 단계"><option value="gs"${gl==='gs'?' selected':''}>출제자의 시선 실력</option><option value="gb"${gl==='gb'?' selected':''}>출제자의 시선 기본</option></select><span style="white-space:nowrap">${num('ns-gi','gi',u.gi,GMAX,'1')} 회</span></div>
 <div class="row" style="margin-top:8px"><span class="note" style="min-width:48px">보카트리</span><select id="ns-vl" data-ns="vl" aria-label="보카트리 단계"><option value=""${vl===''?' selected':''}>안 함</option>${VTK.map(l=>`<option value="${l}"${vl===l?' selected':''}>${h(VTL[l].name)}</option>`).join('')}</select>${vl?`<span style="white-space:nowrap">${num('ns-vi','vi',u.vi,TK().vt.max({lv:vl}),'1')} 강</span>`:''}</div>
 <div class="bar" style="margin:10px 0 0"><button class="btn r s" data-a="addstu">+ 학생 추가</button></div></section>`;
}
// 휴강: 수업 날짜만 다음 수업일로 옮김 (마감 안 함 → 테스트·과제·진도 그대로). 되돌리기 가능 (원장 12/25)
function holRow(){
 const H=S.hol||[];
 return `<div class="row hol" style="margin:0 0 10px"><label class="ck"><input type="checkbox" data-a="holon"${busy?' disabled':''}> <b>${h(md(S.date))} 휴강</b> · 진도 그대로 다음 수업(${h(md(nextDay(S.date)))})으로 넘기기</label>${H.length?`<span class="note">휴강 처리: ${H.map(d=>h(md(d))).join(', ')}</span><button class="btn s xs" data-a="holundo">되돌리기</button>`:''}</div>`;
}
function vTests(){
 const T=TK(),nb=Object.keys(BANK).length;
 let o=`<h2>${h(md(genDate()))} 시험지 출제${AH()?` <span class="bx p">${AHL[AH()]} 미리 출제</span>`:''}</h2><p class="lead">학생마다 ${AH()?AHL[AH()]:'오늘'} 범위의 시험지를 찾아 이름과 날짜를 넣고, 한 파일로 묶어 저장해요. 정답 페이지는 빼고 학생용만 묶습니다.</p>`;
 if(!bankLoaded)o+=`<div class="lock">시험지 목록을 불러오는 중이에요…</div>`;
 o+=`<section class="card"><div class="row" style="margin-bottom:10px"><b style="font-size:15px">출제 대상</b><span class="seg">${AHL.map((t,n)=>`<button class="${AH()===n?'on':''}" data-a="ahead" data-v="${n}">${t}${n?` <small>${h(md((()=>{let d=S.date;for(let x=0;x<n;x++)d=nextDay(d);return d})()).replace(/ \(.\)/,''))}</small>`:''}</button>`).join('')}</span></div>
 ${holRow()}
 ${AH()?`<p class="note hlnote">${AHL[AH()]} 시험지는 그 사이 테스트를 모두 <b>통과</b>한다고 보고 범위를 미리 당겨서 만들어요. 미통과·결석이 생기면 그 학생 것은 다시 뽑아야 해요. 재시험지는 오늘 기준으로만 만들 수 있어요.</p>`:''}<div class="row"><span class="lb" style="margin:0"><b>정답지</b></span><label class="ck"><input type="checkbox" id="ans-s" data-gen="ansS"${ANS_S()?' checked':''}> 학생별 배부용</label><label class="ck"><input type="checkbox" id="gen-cover" data-gen="cover"${S.gen?.cover!==false?' checked':''}> 테스트표지</label><span class="seg">${[['student','학생별로 묶기'],['kind','종류별로 묶기']].map(([v,t])=>`<button class="${(S.gen?.order||'student')===v?'on':''}" data-a="genorder" data-v="${v}">${t}</button>`).join('')}</span></div>
 ${vSpare()}<p class="note" style="margin:8px 0 0">양면 인쇄 기준으로 시험지마다 짝수 쪽에서 끝나도록 빈 쪽을 넣어요. 시험지가 바뀌면 항상 새 종이에서 시작합니다.</p>
 <div class="bar" style="margin:12px 0 0"><button class="btn r" data-a="gen" data-v="today"${busy?' disabled':''}>${AHL[AH()]} 시험지 PDF 만들기</button><button class="btn" data-a="gen" data-v="retest"${busy||AH()?' disabled':''}>재시험지 PDF 만들기</button><button class="btn" data-a="gen" data-v="spare"${busy?' disabled':''}>여분만 만들기</button><button class="btn hwb" data-a="gen" data-v="hw"${busy?' disabled':''}>[문법] 과제배부 (출제자의 시선)</button><span class="note" id="genmsg">${busy?'만드는 중…':`등록된 시험지 ${nb}개`}</span></div></section>`;
 o+=addStuCard();
 for(const[ix,s]of S.students.entries()){
  const da=S.ui?.delAsk===s.id,delB=da?`<span class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn s" data-a="delstu" data-s="${s.id}" style="color:#c0392b;border-color:#e6b0aa">정말 빼기</button><button class="btn s" data-a="delno">취소</button></span>`:`<button class="btn s" data-a="delask" data-s="${s.id}" aria-label="${h(s.name)} 명단에서 빼기">빼기</button>`;
  o+=`<section class="card st" style="--sc:${col(ix)}">${cardHead(s,ix,(S.en[s.id]?.att==='결석'?'<span class="bx">오늘 결석 표시</span> ':'')+delB)}<div class="sbody gl">`;
  for(const k of tracks(s)){
   const st=s[k],c=T[k],ai=atI(s,k),docs=bankFor(s,k,ai),rr=AH()?[]:retestRanges(s,k);
   const rtDocs=rr.flatMap(x=>k==='wm'?bankFor({...s,wm:{...s.wm,n:x.n||s.wm.n}},k,x.i):bankFor(s,k,x.i));
   const name=k==='wm'?`${bookOf(st.b).custom?'어휘':'워드마스터'} ${bookOf(st.b).name}`:k==='gr'?'문법 출제자의 시선':'보카트리';
   const ed=k==='wm'?`<div class="row ged"><select id="twb-${s.id}" data-sb="b" data-s="${s.id}" aria-label="어휘 교재">${bookOpts(st.b,false)}</select><select id="twi-${s.id}" data-sb="i" data-s="${s.id}" aria-label="단어 Day">${Array.from({length:bookDays(st.b)},(_,j)=>j+1).map(d=>`<option value="${d}"${st.i===d?' selected':''}>${AH()?'오늘 ':''}Day ${d}부터</option>`).join('')}</select><select id="twn-${s.id}" data-sw="n" data-s="${s.id}" aria-label="배부 Day 수">${[1,2,3,4,5].map(d=>`<option value="${d}"${(st.n||2)===d?' selected':''}>${d}일 배부</option>`).join('')}</select></div>`
    :k==='gr'?`<div class="row ged"><span class="seg">${[['gs','실력'],['gb','기본']].map(([v,t])=>`<button class="${st.lv===v?'on':''}" data-a="grlv" data-s="${s.id}" data-v="${v}">${t}</button>`).join('')}</span><select id="tgi-${s.id}" data-sg="i" data-s="${s.id}" aria-label="문법 회차">${Array.from({length:GMAX},(_,j)=>j+1).map(d=>`<option value="${d}"${st.i===d?' selected':''}>${AH()?'오늘 ':''}${d}회</option>`).join('')}</select></div>`
    :`<div class="row ged"><select id="tvi-${s.id}" data-sv="i" data-s="${s.id}" aria-label="보카트리 강">${Array.from({length:c.max(st)},(_,j)=>j+1).map(d=>`<option value="${d}"${st.i===d?' selected':''}>${AH()?'오늘 ':''}${h(VTL[st.lv]?.name||'')} ${d}강</option>`).join('')}</select></div>`;
   o+=`<div class="gi${st.why||(st.rts||[]).length?' hl':''}"><div class="gn"><b>${h(name)}</b> ${h(c.lab(st,ai))}${k==='wm'?` · ${fmtN(c.q(st,{}))}문항`:''}${cyB(st.cy)} ${docs.length?(docs[0].gen?`<span class="ok">✓ 자동 출제</span>`:`<span class="ok">✓ 시험지</span>`):'<span class="no">파일 없음</span>'}${rr.length?`<div class="note">재시험 대상: ${h(rr.map(x=>x.lab).join(', '))}${st.why?' · '+h(st.why):''}${rtDocs.length?'':' · 파일 없음'}</div>`:''}${ed}</div><label class="ck"><input type="checkbox" id="inc-${s.id}-${k}" data-inc="${k}" data-s="${s.id}"${genInc(s.id,k)?' checked':''}> 출제</label><label class="ck"><input type="checkbox" id="rt-${s.id}-${k}" data-rtc="${k}" data-s="${s.id}"${genRt(s,k)?' checked':''}> 재시험</label></div>`;
   if(k==='gr'){const v=hwOf(s),hd=hwDoc(s,v.i);o+=`<div class="gi hw"><div class="gn"><b>과제용</b> 출제자의 시선 ${st.lv==='gb'?'기본':'실력'} <span class="spn"><input type="number" inputmode="numeric" min="1" max="${GMAX}" id="hwi-${s.id}" data-hwi="${s.id}" value="${v.i}" aria-label="과제 회차">회</span> ${hd?'<span class="ok">✓ 과제지</span>':'<span class="no">파일 없음</span>'}<div class="note">다음 수업 과제로 배부 · 과제지 PDF에 답지까지 함께 묶여요</div></div><label class="ck"><input type="checkbox" id="hwc-${s.id}" data-hwc="${s.id}"${v.on?' checked':''}> 배부</label></div>`}
  }
  o+=`</div></section>`;
 }
 o+=vBookLib()+vBank();
 return o;
}
// ───────── 교재 목록 + 교재 기반 AI 리포트 (원장 12/22) ─────────
// 교재 PDF는 비공개 저장소(report-files), 글자는 쪽별 JSON으로 따로 저장해 AI가 그 회차 쪽만 읽음. API 키는 서버(rp-ai)에만 있음.
const BCAT={gr:'문법',sy:'구문',rd:'독해',ts:'추가 프린트물(TEST)'};
let TXB={},bookTxt={},ABB=null;
async function loadBooks(){if(!db)return;try{const q=await db.collection('book').get();const B={};for(const d of q.docs)B[d.id]={...d.data(),id:d.id};TXB=B;if(tab==='tests'||tab==='review')later()}catch(e){}}
const p2=n=>String(+n).padStart(2,'0');
// 쪽마다 머리글에서 회차를 찾음: 'Ch 05 · Unit 03'(구문의 지도), 'ROUND 01'(FINAL READING), 없으면 Day·Lesson·Unit·회
function bookUnits(pages){
 const flat=pages.map(t=>t.replace(/\s+/g,'')),sch=[
  f=>{const m=f.match(/(?:Ch|CHAPTER)0?(\d{1,2})(?!\d)[^]{0,90}?Unit0?(\d{1,2})(?!\d)/i);return m&&`Ch${p2(m[1])} Unit${p2(m[2])}`},
  f=>{const m=f.match(/ROUND0?(\d{1,2})(?!\d)/i);return m&&`Round ${p2(m[1])}`},
  f=>{const m=f.match(/(?:DAY|LESSON|UNIT)0?(\d{1,3})(?!\d)/i)||f.match(/(\d{1,3})회(?:차)?/);return m&&`${/회/.test(m[0])?'':m[0].replace(/[\d]/g,'').replace(/^./,c=>c.toUpperCase()).replace(/(?<=.).+/,s=>s.toLowerCase())+' '}${p2(m[1])}${/회/.test(m[0])?'회':''}`}];
 for(const fn of sch){
  const M=new Map();
  flat.forEach((f,i)=>{const k=fn(f);if(!k)return;const u=M.get(k)||{k,t:'',pg:[]};
   if(!u.t){const mm=pages[i].match(/Unit\s*0?\d{1,2}\s*[.|:]\s*([^·|]{2,60}?)(?=\s{2,}|\s*[·|(]|$)/);if(mm)u.t=mm[1].trim().slice(0,40)}
   u.pg.push(i+1);M.set(k,u)});
  if([...M.values()].reduce((a,u)=>a+u.pg.length,0)<3)continue;
  const U=[...M.values()].sort((a,b)=>a.k.localeCompare(b.k,'en',{numeric:true}));
  // 차례(목차)의 'Unit 03 | 제목 100' 줄로 제목을 붙임 (쪽 번호가 그 회차 쪽에 들어 있으면)
  for(const t of pages.slice(0,12))for(const m of t.matchAll(/Unit\s*0?\d{1,2}\s*\|\s*(.+?)\s+(\d{1,3})(?=\s|$)/g)){const u=U.find(x=>x.pg.includes(+m[2]));if(u)u.t=m[1].trim().slice(0,40)}
  for(const u of U){const w=u.t.split(' ');if(w.filter(x=>x.length===1).length>w.length*0.6)u.t=u.t.replace(/(?<=[가-힣]) (?=[가-힣])/g,'')}
  return U;
 }
 return[];
}
async function registerBook(f,name,cat,um){
 const as=await window.claude?.use?.('assets').catch(()=>null);if(!as||!db)throw new Error('이 화면에서는 교재를 올릴 수 없어요 (편집 권한 필요)');
 const buf=await f.arrayBuffer(),lib=await needPdfJs(),doc=await lib.getDocument({data:buf.slice(0)}).promise,pages=[];
 for(let i=1;i<=doc.numPages;i++){if(i%5===1)um(`글자 읽는 중… ${i}/${doc.numPages}쪽`);const tc=await (await doc.getPage(i)).getTextContent();pages.push(tc.items.map(x=>x.str).join(' ').replace(/\s+/g,' ').trim())}
 if(pages.join('').length<100)throw new Error('글자를 읽을 수 없는 PDF예요 (사진으로 스캔한 파일)');
 um('글자 저장 중…');const tx=await as.upload(new Blob([JSON.stringify({pages})],{type:'application/json'}),{type:'application/json'});
 let pdf=null;um('PDF 원본 올리는 중… (큰 파일은 1분쯤 걸려요)');try{pdf=(await as.upload(new Blob([buf],{type:'application/pdf'}),{type:'application/pdf'})).id}catch(e){}
 const id='b'+Date.now().toString(36),d={name:(name||f.name.replace(/\.pdf$/i,'')).trim().slice(0,80),cat,txt:tx.id,pdf,p:pages.length,units:bookUnits(pages),file:f.name.slice(0,120),at:Date.now()};
 await db.doc('book/'+id).set(d);TXB[id]={...d,id};bookTxt[id]=pages;return TXB[id];
}
async function bookPages(bk){if(bookTxt[bk.id])return bookTxt[bk.id];const r=await fetch('/_blob/'+bk.txt);if(!r.ok)throw new Error('교재 글자를 불러오지 못했어요');return bookTxt[bk.id]=(await r.json()).pages||[]}
const parsePg=s=>{const o=[];for(const m of String(s||'').matchAll(/(\d+)\s*(?:[-~]\s*(\d+))?/g)){const a=+m[1],b=m[2]?+m[2]:a;for(let i=Math.min(a,b);i<=Math.max(a,b)&&o.length<80;i++)o.push(i)}return o};
function rowPages(bk,u1,u2,pg){
 const U=bk.units||[];
 if(u1==='pg'||!U.length){const P=parsePg(pg);return P.length?P:(U.length?[]:Array.from({length:Math.min(bk.p,40)},(_,i)=>i+1))}
 let a=+u1||0,b=u2===''||u2==null?a:+u2;if(b<a)[a,b]=[b,a];
 return U.slice(a,b+1).flatMap(u=>u.pg);
}
function rowLabel(bk,u1,u2,pg){
 const U=bk.units||[];
 if(u1==='pg'||!U.length){const P=parsePg(pg);return P.length?`${bk.name} p.${P[0]}${P.length>1?'-'+P.at(-1):''}`:bk.name}
 let a=+u1||0,b=u2===''||u2==null?a:+u2;if(b<a)[a,b]=[b,a];
 return `${bk.name} ${U[a]?.k||''}${b>a&&U[b]?' ~ '+U[b].k:''}`;
}
async function bookText(bk,pg,cap,nums){const P=await bookPages(bk);let o='';
 // 오답 분석: 틀린 번호가 나오는 쪽(문제·해설)을 먼저 담고 남는 자리에 나머지 쪽
 if(nums?.length){const re=new RegExp(`(^|[^\\d])0?(${nums.join('|')})(\\s*[.)번]|\\s+[가-힣])`),hit=pg.filter(n=>re.test(P[n-1]||''));pg=[...hit,...pg.filter(n=>!hit.includes(n))]}
 for(const n of pg){const t=P[n-1];if(!t)continue;o+=`\n[p.${n}] ${t}`;if(o.length>cap)break}return o.slice(0,cap)}
function bkSel(sel,attr){let o=`<option value="">교재 고르기</option>`;for(const[c,t]of Object.entries(BCAT)){const L=Object.values(TXB).filter(b=>b.cat===c).sort((a,b)=>a.name.localeCompare(b.name));if(L.length)o+=`<optgroup label="${h(t)}">${L.map(b=>`<option value="${h(b.id)}"${b.id===sel?' selected':''}>${h(b.name)}</option>`).join('')}</optgroup>`}return `<select ${attr}>${o}</select>`}
function unSel(bk,sel,attr,blank){const U=bk?.units||[];if(!U.length)return'';return `<select ${attr}>${blank?`<option value=""${sel===''||sel==null?' selected':''}>${h(blank)}</option>`:''}${U.map((u,i)=>`<option value="${i}"${sel!==''&&sel!=null&&+sel===i?' selected':''}>${h(u.k)}${u.t?' · '+h(u.t.length>16?u.t.slice(0,16)+'…':u.t):''}</option>`).join('')}${blank?'':`<option value="pg"${sel==='pg'?' selected':''}>쪽 직접 입력</option>`}</select>`}
const STYLE=`- 학부모와 학생이 함께 읽는 카카오톡 리포트다. 다정하면서도 전문적인 존댓말(~했습니다, ~해 볼게요)을 쓰고, ^^ ! ~ :) 를 자연스럽게 1~3번 섞는다. 이모지와 마크다운(**, #, -, 번호 목록)은 쓰지 않는다.
- [교재 원문]에 없는 점수, 일정, 사실은 지어내지 않는다. 교재에 실제로 나온 문법 용어·구문·문제 유형을 구체적으로 짚는다.
- 결과 글만 출력한다. 인사말이나 설명을 앞뒤에 붙이지 않는다.`;
async function aiBookLesson(){
 const rows=(S.ab||[]).filter(r=>TXB[r.b]);
 if(!rows.length){toast('오늘 쓴 교재를 먼저 골라 주세요');return}
 const sm=await getSample();if(!sm){toast('이 화면에서는 AI를 쓸 수 없어요');return}
 ABB='lesson';render();
 try{
  const per=Math.floor(48000/rows.length),parts=[];
  for(const r of rows){const bk=TXB[r.b],pg=rowPages(bk,r.u1,r.u2,r.pg);if(!pg.length)throw new Error(`${bk.name}: 회차나 쪽을 골라 주세요`);parts.push({lab:rowLabel(bk,r.u1,r.u2,r.pg),cat:BCAT[bk.cat],tx:await bookText(bk,pg,per)})}
  const prompt=`너는 중·고등 영어학원 PIF영어의 담당 선생님이다. 일일 리포트의 '수업 내용'을 쓴다. 이 글은 반 학생 모두의 리포트에 똑같이 들어간다.
아래 [교재 원문]은 오늘 반 전체가 실제로 수업한 교재 쪽에서 뽑은 글이다. 원문을 분석해 오늘 무엇을 배웠는지 정리하라.
- 교재마다 한 줄씩 쓴다. 줄은 [과목]으로 시작한다(예: [구문], [독해], [문법], [테스트]).
- 각 줄은 1~3문장: 어느 단원·회차에서 무엇을 배웠는지 교재 용어로 구체적으로 쓰고, 왜 중요한지나 수업에서 어떻게 점검했는지를 덧붙인다.
- 전체 400자 안팎.
[원장님이 쓴 예시 · 이 말투와 형식을 따른다]
[구문] Ch. 5 분사구문 Unit 04 'with 분사구문'을 학습했습니다. 분사구문은 고등 내신 문법과 서술형 영작, 독해 전반에 걸쳐 매우 중요한 핵심 구문입니다. 이에 단순한 개념 이해에 그치지 않고, 지속적인 테스트를 통해 문법적 이해도와 서술형 적용 능력을 꼼꼼하게 점검하며 부족한 부분을 보완해 나가고 있습니다.
[독해] 6회 짝수 문제풀이를 진행했습니다 :)
${STYLE}
${S.kw?`\n[선생님이 꼭 넣고 싶은 말] ${S.kw}\n`:''}${(S.abm||'').trim()?`[선생님 메모] ${S.abm.trim()}\n`:''}
${parts.map((p,i)=>`[교재 원문 ${i+1}: ${p.cat} · ${p.lab}]${p.tx}`).join('\n\n')}`;
  const res=await sm(prompt,{big:true}),t=(res?.text||'').trim();
  if(!t)throw new Error('AI가 빈 답을 줬어요');
  if(S.lesson.trim())S.ui.lessonPrev=S.lesson;
  S.lesson=t;if(!S.mat.trim())S.mat=parts.map(p=>p.lab).join(' / ');save();toast('수업 내용을 썼어요. 읽어 보고 고쳐 주세요');
 }catch(e){toast(e?.message?.length<80?e.message:'AI 작성에 실패했어요. 잠시 뒤 다시 눌러 주세요')}
 ABB=null;render();
}
async function aiWrong(sid){
 const s=stu(sid),e=S.en[sid],w=e.wa||{},bk=TXB[w.b];
 if(!bk){toast('교재나 테스트지를 골라 주세요');return}
 const nums=String(w.n||'').match(/\d+/g);if(!nums){toast('틀린 문항 번호를 써 주세요 (예: 3, 7, 12)');return}
 const pg=rowPages(bk,w.u,'',w.pg);if(!pg.length){toast('회차나 쪽을 골라 주세요');return}
 const sm=await getSample();if(!sm){toast('이 화면에서는 AI를 쓸 수 없어요');return}
 ABB='wa:'+sid;render();
 try{
  const lab=rowLabel(bk,w.u,'',w.pg),tx=await bookText(bk,pg,48000,nums);
  const prompt=`너는 중·고등 영어학원 PIF영어의 담당 선생님이다. 한 학생의 오답 문항을 분석해 일일 리포트의 '개별 메시지'를 쓴다.
[학생] ${given(s.name)} (부를 때는 '${given(s.name)}'이처럼 이름만, 또는 '${s.name} 학생')
[교재] ${BCAT[bk.cat]} · ${lab}
[틀린 문항 번호] ${nums.join(', ')}
- [교재 원문]에서 번호로 각 문항을 찾는다(문제와 정답·해설이 함께 있을 수 있다). 문항마다 무엇을 묻는 문제였는지(유형·문법 포인트)와 어디서 헷갈렸을지를 짧게 짚는다.
- 틀린 문항들에 공통된 약점을 1~2가지로 묶어 보완점을 말한다.
- 바로 해 볼 수 있는 구체적인 학습 방법을 2~3가지 제안한다(예: 해당 개념 쪽 다시 보기, 오답 문장 끊어 읽기, 비슷한 유형 다시 풀기).
- 원문에서 찾지 못한 번호는 지어내지 말고 '교재에서 다시 확인해 볼게요'라고만 쓴다.
- 한 문단, 250자 안팎. 학생을 탓하지 말고 나아진 점을 먼저 인정한 뒤 보완점을 말한다.
[원장님이 쓴 개별 메시지 예시 · 이 말투를 따른다]
분사구문 시제와 형태가 현재 다소 헷갈리는 부분이 있지만, 많이 향상되었습니다. 조금만 정리해놓으면 완성될 것 같습니다 :)
${STYLE}

[교재 원문: ${lab}]${tx}`;
  const res=await sm(prompt,{big:true}),t=(res?.text||'').trim();
  if(!t)throw new Error('AI가 빈 답을 줬어요');
  e.tm=(e.tm||'').trim()?`${e.tm.trim()}\n\n${t}`:t;if(e.tmM==='n')e.tmM='';S.ui.tmP??={};S.ui.tmP[sid]=true;
  save();toast(`${s.name} 개별 메시지에 오답 분석을 넣었어요`);
 }catch(x){toast(x?.message?.length<80?x.message:'AI 분석에 실패했어요. 잠시 뒤 다시 눌러 주세요')}
 ABB=null;render();
}
// 선생님 확인 · 수업 내용 카드 안: 오늘 쓴 교재와 회차
function abBlock(sd){
 const rows=S.ab?.length?S.ab:[{b:'',u1:'',u2:'',pg:''}],L=Object.values(TXB);
 let o=`<div class="blk abk"><span class="lb"><b>📘 교재로 AI 작성</b> · 오늘 쓴 교재와 회차를 고르면 AI가 그 쪽의 실제 내용을 읽고 수업 내용을 써요 (모든 학생 리포트에 공통)</span>`;
 if(!L.length)return o+`<p class="note" style="margin:4px 0 0">교재 목록이 비어 있어요. '시험지 출제' 탭 아래 <b>교재 목록</b>에서 PDF를 먼저 올려 주세요.</p></div>`;
 rows.forEach((r,i)=>{const bk=TXB[r.b];
  o+=`<div class="row" style="margin-top:6px">${bkSel(r.b,`data-ab="b" data-i="${i}"${sd}`)}${bk?(bk.units?.length?`${unSel(bk,r.u1??'0',`data-ab="u1" data-i="${i}"${sd}`)}${r.u1==='pg'?'':`<span class="note">~</span>${unSel(bk,r.u2??'',`data-ab="u2" data-i="${i}"${sd}`,'(한 회차만)')}`}`:''):''}${bk&&(r.u1==='pg'||!bk.units?.length)?`<input type="text" data-ab="pg" data-i="${i}" value="${h(r.pg||'')}" placeholder="쪽 (예: 12-18)" style="width:130px"${sd}>`:''}${rows.length>1||r.b?`<button class="btn s xs" data-a="abdel" data-v="${i}"${sd}>빼기</button>`:''}</div>`});
 o+=`<div class="row" style="margin-top:6px"><button class="btn s xs" data-a="abadd"${sd}>+ 교재 추가</button><input type="text" data-abm="1" value="${h(S.abm||'')}" placeholder="수업 메모 (선택, 예: 요약문 유형 집중, 2번 지문은 숙제)" style="flex:1;min-width:200px"${sd}></div>`;
 o+=`<div class="bar" style="margin:8px 0 0"><button class="btn r" data-a="abai"${ABB||sd?' disabled':''}>${ABB==='lesson'?'AI가 교재 읽는 중… (30초쯤)':'AI로 수업 내용 쓰기'}</button>${S.ui?.lessonPrev?`<button class="btn s" data-a="abundo"${sd}>이전 글로 되돌리기</button>`:''}<span class="note">AI 글은 아래 칸에 들어가요. 읽어 보고 고친 뒤 컨펌하세요.</span></div>`;
 return o+'</div>';
}
// 선생님 확인 · 학생 카드: 오답 분석
function waBlock(s,e,sd){
 const w=e.wa||{},bk=TXB[w.b],L=Object.values(TXB),run=ABB==='wa:'+s.id;
 let o=`<div class="blk wab"><details class="nbd"${w.b||S.ui?.waO?.[s.id]?' open':''} data-wao="${h(s.id)}"><summary><span><b>🔎 오답 분석 (AI)</b> · 틀린 번호를 넣으면 보완점과 학습 방법을 개별 메시지에 써요</span><span class="cap"></span></summary>`;
 if(!L.length)o+=`<p class="note">교재 목록이 비어 있어요. 아래에서 테스트지를 바로 올리거나 '시험지 출제' 탭의 교재 목록에서 올려 주세요.</p>`;
 else o+=`<div class="row" style="margin-top:6px">${bkSel(w.b,`data-wa="b" data-s="${s.id}"${sd}`)}${bk?unSel(bk,w.u??'0',`data-wa="u" data-s="${s.id}"${sd}`):''}${bk&&(w.u==='pg'||!bk.units?.length)?`<input type="text" data-wa="pg" data-s="${s.id}" value="${h(w.pg||'')}" placeholder="쪽 (예: 3-4, 비우면 처음 40쪽)" style="width:170px"${sd}>`:''}</div>
 <div class="row" style="margin-top:6px"><input type="text" data-wa="n" data-s="${s.id}" value="${h(w.n||'')}" placeholder="틀린 문항 번호 (예: 3, 7, 12)" style="flex:1;min-width:180px"${sd}><button class="btn r" data-a="waai" data-s="${s.id}"${ABB||sd?' disabled':''}>${run?'분석 중…':'AI 분석 → 개별 메시지'}</button></div>`;
 o+=`<div class="row" style="margin-top:8px"><span class="note">목록에 없는 테스트지:</span><input type="file" id="waf-${s.id}" accept="application/pdf"><button class="btn s xs" data-a="waup" data-s="${s.id}"${busy||sd?' disabled':''}>올리고 고르기</button><span class="note" id="wamsg-${s.id}"></span></div>`;
 return o+'</details></div>';
}
// 시험지 출제 탭: 교재 목록
function vBookLib(){
 const L=Object.values(TXB),ru=S.ui?.bk||{};
 let o=`<section class="card" id="booklib"><h2 style="font-size:18px;margin:0 0 6px">교재 목록 · AI 리포트용</h2><p class="note" style="margin:0 0 12px">교재 PDF를 한 번 올려 두면, 선생님 확인 탭에서 당일 교재와 회차를 골라 AI가 실제 내용을 읽고 수업 내용과 학생별 오답 분석을 써요. 파일은 로그인한 직원만 볼 수 있어요. 올릴 때 글자를 읽느라 큰 교재는 1~2분 걸려요.</p>
 <div class="row"><select id="bk-cat" data-bk="cat">${Object.entries(BCAT).map(([k,t])=>`<option value="${k}"${(ru.cat||'sy')===k?' selected':''}>${h(t)}</option>`).join('')}</select><input type="text" id="bk-name" placeholder="교재 이름 (비우면 파일 이름)" style="flex:1;min-width:200px"></div>
 <div class="row" style="margin-top:8px"><input type="file" id="bk-file" accept="application/pdf"><button class="btn r" data-a="bkup"${busy?' disabled':''}>교재 등록</button></div><p class="note" id="bkmsg" style="margin:8px 0 0"></p>`;
 for(const[c,t]of Object.entries(BCAT)){const B=L.filter(b=>b.cat===c).sort((a,b)=>a.name.localeCompare(b.name));if(!B.length)continue;
  o+=`<div class="blk"><b>${h(t)}</b>${B.map(b=>`<div class="row" style="margin-top:6px;justify-content:space-between"><span>${h(b.name)} <span class="note">${b.p}쪽 · ${b.units?.length?`회차 ${b.units.length}개 자동 인식 (${h(b.units[0].k)} ~ ${h(b.units.at(-1).k)})`:'회차 인식 안 됨 · 쪽으로 골라요'}</span></span><span class="row">${S.ui?.bkDel===b.id?`<button class="btn r xs" data-a="bkdel2" data-v="${h(b.id)}">정말 삭제</button><button class="btn s xs" data-a="bkdel0">취소</button>`:`<button class="btn s xs" data-a="bkdel" data-v="${h(b.id)}">삭제</button>`}</span></div>`).join('')}</div>`}
 if(!L.length)o+=`<p class="note">아직 등록한 교재가 없어요.</p>`;
 return o+'</section>';
}
// 시험지 등록(워드마스터 등) + 등록 현황
function vBank(){
 const cnt={};for(const d of Object.values(BANK))if(!d.hub)cnt[d.kind]=(cnt[d.kind]||0)+1;
 const wm=Object.values(BANK).filter(d=>d.kind==='wm').sort((a,b)=>(a.book>b.book?1:a.book<b.book?-1:a.from-b.from));
 const kindOpts=[...allBooks().map(k=>[`wm:${k.id}`,`어휘 · ${bookLabel(k)}`]),['gs','문법 · 출제자의 시선 실력'],['gb','문법 · 출제자의 시선 기본'],['hs','문법 · 출제자의 시선 실력 과제용'],['hb','문법 · 출제자의 시선 기본 과제용'],['vf','보카트리 Fundamental'],['ve','보카트리 Essential'],['vs','보카트리 Spectrum']];
 const ru=S.ui?.up||{};
 return `<section class="card"><h2 style="font-size:18px;margin:0 0 6px">시험지 등록</h2><p class="note" style="margin:0 0 12px">워드마스터 리뷰테스트처럼 아직 없는 시험지를 PDF로 올려요. 여러 개를 한 번에 고르면 파일 이름의 숫자(Day·회·강)로 범위를 자동으로 잡습니다. 이름 칸은 PDF의 '이름' 글자 옆을 찾아 쓰고, 못 찾으면 오른쪽 위에 씁니다.</p>
 <div class="row"><select id="up-kind" data-up="kind">${kindOpts.map(([v,t])=>`<option value="${h(v)}"${ru.kind===v?' selected':''}>${h(t)}</option>`).join('')}</select><span class="note">한 파일 범위</span><input type="number" id="up-span" data-up="span" value="${h(ru.span||1)}" style="width:72px" min="1"><span class="note">Day·회·강</span></div>
 <div class="row" style="margin-top:8px"><input type="file" id="up-files" accept="application/pdf" multiple><button class="btn r" data-a="upload"${busy?' disabled':''}>등록</button></div>
 <p class="note" id="upmsg" style="margin:8px 0 0"></p>
 <div class="blk"><b>등록 현황</b><div class="row" style="margin-top:6px">${Object.entries(KIND).map(([k,t])=>`<span class="bx p">${h(t)} ${cnt[k]||0}개</span>`).join('')}</div>
</div></section>`;
}
// 시험지 등록에 없는 출제자의 시선 회차는 학습앱 학습지(hub-files, 정답 포함본)를 바로 씀 (원장 12/30: 40회 이후 '파일 없음')
function hubGram(){for(let n=1;n<=GMAX;n++)for(const[lv,ks]of[['b',['gb','hb']],['s',['gs','hs']]]){const f=`gram-${lv}${String(n).padStart(2,'0')}`;for(const k of ks){const key=`${k}_${n}`;if(!BANK[key])BANK[key]={kind:k,no:n,key,hub:f,p:0,a:0}}}}
async function loadBank(){
 if(!db)return;
 loadWords();loadBooks();
 try{const q=await db.collection('bank').get();const B={};for(const d of q.docs){const x=d.data();B[d.id]={...x,key:d.id}}BANK=B;hubGram();bankLoaded=true;if(tab==='tests')render()}catch(e){bankLoaded=true}
}
// 라이브러리는 필요할 때만 불러옴
const libP={};
async function mvExport(){
 const m=t=>{const e=$('mvmsg');if(e)e.textContent=t};
 if(!db){toast('저장소가 연결되지 않았어요');return}
 try{
  m('문서 모으는 중…');const docs={};
  for(const c of['app','cls','ent','tel','cfg','bank','log']){try{const q=await db.collection(c).get();for(const d of q.docs)docs[c+'/'+d.id]=d.data()}catch(e){}}
  const ids=new Set(Object.values(FONT_IDS));for(const x of JSON.stringify(docs).matchAll(/"([0-9a-f]{32})"/g))ids.add(x[1]);
  await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
  const z=new JSZip(),man={};let n=0;
  for(const id of ids){n++;if(n%10===0)m(`파일 담는 중… ${n}/${ids.size}`);try{const r=await fetch('/_blob/'+id);if(!r.ok)continue;const b=await r.blob();man[id]=b.type||r.headers.get('content-type')||'application/octet-stream';z.file('files/'+id,b)}catch(e){}}
  z.file('docs.json',JSON.stringify(docs));z.file('manifest.json',JSON.stringify(man));
  m('파일로 묶는 중…');const blob=await z.generateAsync({type:'blob',compression:'STORE'});
  const dl=await window.claude?.use?.('downloads').catch(()=>null);
  if(!dl){m('이 화면에서는 파일 저장을 쓸 수 없어요');return}
  await dl.save({filename:'PIF_일일리포트_통합앱이전.zip',data:blob});
  m(`받았어요 · 문서 ${Object.keys(docs).length}개, 파일 ${Object.keys(man).length}개 (${Math.round(blob.size/1e6)}MB)`);
 }catch(e){m('만들지 못했어요: '+(e?.message||e))}
}
function loadScript(src){return libP[src]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete libP[src];no(new Error('load'))};document.head.appendChild(s)})}
async function needPdfLib(){if(!window.PDFLib)await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js');return window.PDFLib}
async function needPdfJs(){if(!window.pdfjsLib){await loadScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'}return window.pdfjsLib}
// 이름·날짜를 그림으로 만들어 PDF에 붙임 (한글 글꼴 문제 없이)
async function textPng(text,color,hand){
 let fnt='700 64px "Noto Sans KR", sans-serif',hk=1.3;
 if(hand){try{await loadHandFace();fnt='64px "PIFHand", "Noto Sans KR", sans-serif';hk=1.12}catch(e){hand=false}}
 if(!hand)try{await document.fonts.load('700 64px "Noto Sans KR"')}catch(e){}
 const px=64,cv=document.createElement('canvas'),cx=cv.getContext('2d');cx.font=fnt;
 const w=Math.ceil(cx.measureText(text).width)+8;cv.width=w;cv.height=Math.ceil(px*hk);
 cx.font=fnt;cx.fillStyle=color||'#111';cx.textBaseline='middle';cx.fillText(text,4,cv.height/2);
 const b=await new Promise(r=>cv.toBlob(r,'image/png'));return{bytes:new Uint8Array(await b.arrayBuffer()),ar:cv.width/cv.height};
}
const setMsg=t=>{const m=$('genmsg');if(m)m.textContent=t};
async function genPack(mode){
 if(busy)return;
 const jobs=[],missing=[],T=TK();
 for(const[ix,s]of S.students.entries())for(const k of tracks(s)){
  if(mode==='spare')continue;
  if(mode==='hw'){if(k!=='gr')continue;const v=hwOf(s);if(!v.on)continue;const d=hwDoc(s,v.i);if(!d){missing.push(`${s.name} 과제 ${glab(s.gr.lv,v.i)}`);continue}jobs.push({s,ix,k,doc:d,re:false,hw:true});continue}
  if(mode==='today'){if(!genInc(s.id,k))continue;const ai=atI(s,k),d=bankFor(s,k,ai);if(!d.length)missing.push(`${s.name} ${T[k].short} ${T[k].lab(s[k],ai)}`);for(const doc of d)jobs.push({s,ix,k,doc,re:false})}
  else{if(!genRt(s,k))continue;const rr=retestRanges(s,k);const rng=rr.length?rr:[{i:s[k].i,lab:T[k].lab(s[k])}];for(const x of rng){const d=k==='wm'?bankFor({...s,wm:{...s.wm,n:x.n||s.wm.n}},k,x.i,true):bankFor(s,k,x.i,true);if(!d.length)missing.push(`${s.name} ${T[k].short} ${x.lab}`);for(const doc of d)jobs.push({s,ix,k,doc,re:true})}}
 }
 if(mode==='today'||mode==='spare')for(const t of todayTypes()){const v=spOf(t.key);if(!v.on)continue;for(let c=1;c<=v.n;c++)for(const doc of t.docs)jobs.push({s:t.s,ix:9999,k:t.k,doc,re:false,spare:c})}
 if(!jobs.length&&mode==='hw'){toast(missing.length?'과제지 파일이 없어요: '+missing.slice(0,3).join(', '):'배부할 과제지를 골라 주세요');return}
 if(!jobs.length&&mode==='spare'){toast('여분으로 뽑을 시험지를 골라 주세요');return}
 if(!jobs.length){toast(missing.length?'등록된 시험지가 없어요: '+missing.slice(0,3).join(', '):'출제할 시험지를 골라 주세요');return}
 const ord=['wm','gr','vt'];
 if((S.gen?.order||'student')==='kind')jobs.sort((a,b)=>ord.indexOf(a.k)-ord.indexOf(b.k)||a.ix-b.ix);
 busy=true;render();
 try{
  setMsg('PDF 도구를 불러오는 중…');
  const {PDFDocument}=await needPdfLib();
  const out=await PDFDocument.create(),src={},img={};
  const getSrc=async d=>{if(src[d.key])return src[d.key];setMsg(`시험지 불러오는 중… ${Object.keys(src).length+1}`);const r=await fetch(d.hub?'/_hubfile/'+d.hub:'/_blob/'+d.id);if(!r.ok)throw new Error(`${d.key} 파일을 열 수 없어요 (${r.status})`);const buf=await r.arrayBuffer();if(d.hub&&!d.a){const inf=await inspectPdf(buf);d.p=inf.p;d.a=inf.a}return src[d.key]=await PDFDocument.load(buf,{ignoreEncryption:true})};
  const stamp=async(page,text,at,color,dx,hand)=>{const key=text+color+(hand?'~h':'');img[key]??=await textPng(text,color,hand).then(async p=>({e:await out.embedPng(p.bytes),ar:p.ar}));const {e,ar}=img[key];const hgt=Math.max(hand?15:12,at[2]*(hand?0.82:0.62)),x=at[0]+5+(dx||0),y=at[1]+Math.max(0,(at[2]-hgt)/2);page.drawImage(e,{x,y,width:hgt*ar,height:hgt});return hgt*ar};
  const dateTxt=md(genDate()).replace(/ \(.\)/,'');
  let n=0,K=null;const answers=[];
  // 양면 인쇄: 시험지마다 짝수 쪽에서 끝나게 빈 쪽을 채움 → 다음 시험지는 항상 새 종이 앞면
  const pad=()=>{const c=out.getPageCount();if(c%2){const z=out.getPage(c-1).getSize();out.addPage([z.width,z.height])}};
  const useCover=(mode==='today'||mode==='retest')&&(S.gen?.order||'student')==='student'&&S.gen?.cover!==false;
  let lastSid=null;
  for(const j of jobs){
   n++;setMsg(`${n}/${jobs.length} · ${j.spare?'여분 '+j.spare:j.s.name}`);
   if(useCover&&!j.spare&&j.s.id!==lastSid){
    lastSid=j.s.id;
    if(!K){setMsg('글꼴을 불러오는 중…');K=await makeWmKit(out)}
    const grp=jobs.filter(x=>!x.spare&&x.s.id===j.s.id),items=[];let pg=3;
    for(const x of grp){let np=2;if(!x.doc.gen){const sd=await getSrc(x.doc),pc=sd.getPageCount();np=Math.min(pc,x.doc.a&&x.doc.a>0?x.doc.a:pc)}const it=coverItem(x);it.re=x.re;it.page=pg;it.pages=np+np%2;items.push(it);pg+=it.pages}
    drawCover(K,out,{name:j.s.name,color:col(j.ix),cls:S.cls.name,ta:S.ta?.name?`작성 ${S.ta.name}`:'',date:md(genDate()),re:mode==='retest',items,hw:mode==='retest'?[]:HW(j.s)});
   }
   if(j.doc.gen){
    if(!K){setMsg('글꼴을 불러오는 중…');K=await makeWmKit(out)}
    const d=j.doc,days=wmDays(d.book,d.i,d.n),st={...j.s.wm,n:d.n},total=j.re?TK().wm.qR(st,`${d.i}-${d.n}`):TK().wm.q(st,j.re?{}:S.en[j.s.id]?.wm);
    const a=await drawWmTest(K,out,{book:d.book,days,total,name:j.spare?'':j.s.name,date:dateTxt,re:j.re,set:pickWords(d.book,days,total)});
    if(j.spare)a.name=`여분 ${j.spare}`;
    a.bk=bookOf(d.book).name;j.ans=a;answers.push(a);pad();continue;
   }
   const d=j.doc,sd=await getSrc(d),pc=sd.getPageCount(),end=Math.min(pc,d.a&&d.a>0?d.a:pc);
   const pages=await out.copyPages(sd,[...Array(end).keys()]);
   pages.forEach(p=>out.addPage(p));
   const p0=pages[0],sz=p0.getSize(),nm=d.nm||[sz.width-170,sz.height-34,16];
   if(!j.spare){const w=await stamp(p0,j.s.name,nm,'#1b2a4a',0,true);if(j.re)await stamp(p0,'재시험',nm,'#c2185b',w+6)}
   if(d.dt&&!j.hw)await stamp(p0,dateTxt,d.dt,'#1b2a4a',0,true);
   pad();
   if(j.hw&&end<pc){const ap=await out.copyPages(sd,[...Array(pc-end).keys()].map(x=>x+end));ap.forEach(p=>out.addPage(p));await ansTag(out,ap[0],j.s.name,col(j.ix),stamp);pad()}
  }
  const AS=mode!=='hw'&&ANS_S(),AT=mode!=='hw'&&ANS_T();
  if(AS||AT){
   pad();
   if(S.gen?.cover!==false){
    if(!K){setMsg('글꼴을 불러오는 중…');K=await makeWmKit(out)}
    const T=TK(),parts=[];
    for(const k of['wm','gr','vt']){const js=jobs.filter(j=>!j.spare&&j.k===k);if(!js.length)continue;const it0=coverItem(js[0]);
     parts.push({k,title:k==='wm'?'워드마스터':k==='gr'?'문법 출제자의 시선':'보카트리',crit:it0.crit,score:it0.score,rows:js.map(j=>{const it=coverItem(j);return{name:j.s.name,color:col(j.ix),lab:`${k==='wm'?it.title.replace('워드마스터 ','')+' ':k==='vt'?it.title.replace('보카트리 ','')+' ':''}${it.range}`,q:it.q,re:j.re}})})}
    drawScoreSheet(K,out,{cls:S.cls.name,date:md(genDate()),kind:mode==='retest'?'재시험':(AH()?AHL[AH()]+' 시험':'오늘 시험'),parts});pad();
   }
   const bankAns=async(d,first,s,ix)=>{const sd=await getSrc(d),pc=sd.getPageCount();if(!(d.a>0&&d.a<pc))return 0;const pages=await out.copyPages(sd,[...Array(pc-d.a).keys()].map(x=>x+d.a));pages.forEach(p=>out.addPage(p));if(first&&s)await ansTag(out,pages[0],s.name,col(ix),stamp);return pages.length};
   const book=bookOf(jobs.find(j=>j.doc.gen)?.doc.book).name;
   if(AT){
    // 선생님용 통합: 워드마스터 학생별 정답 + 문법·보카트리는 회차별 한 부씩
    for(const a of answers)drawWmAnswer(K,out,a,a.bk||book);
    pad();const seen=new Set();
    for(const j of jobs){const d=j.doc;if(d.gen||seen.has(d.key))continue;seen.add(d.key);if(await bankAns(d))pad()}
   }
   if(AS){
    // 학생별 배부용: 학생마다 자기 정답만 모아 새 종이에서 시작
    let sid=null;
    for(const j of jobs){
     if(j.spare)continue;
     const first=j.s.id!==sid;if(first){pad();sid=j.s.id}
     setMsg(`정답지 · ${j.s.name}`);
     if(j.doc.gen){if(j.ans){drawWmAnswer(K,out,j.ans,j.ans.bk||book);if(first)await ansTag(out,out.getPage(out.getPageCount()-1),j.s.name,col(j.ix),stamp)}}
     else await bankAns(j.doc,first,j.s,j.ix);
    }
    pad();
    const sp=jobs.filter(j=>j.spare);
    if(sp.length&&!AT){const seen=new Set();for(const j of sp){if(j.doc.gen){if(j.ans)drawWmAnswer(K,out,j.ans,j.ans.bk||book)}else if(!seen.has(j.doc.key)){seen.add(j.doc.key);await bankAns(j.doc)}}pad()}
   }
  }
  setMsg('파일로 묶는 중…');
  const bytes=await out.save();
  const fname=`${genDate()}_${S.cls.name}_${{today:'시험지',retest:'재시험지',spare:'여분시험지',hw:'과제지_출제자의시선'}[mode]}.pdf`.replace(/[\\/:*?"<>|]/g,'');
  const dl=await window.claude?.use?.('downloads').catch(()=>null);
  if(!dl){setMsg('이 화면에서는 파일 저장을 쓸 수 없어요');toast('파일 저장을 쓸 수 없는 화면이에요');}
  else{try{await dl.save({filename:fname,data:new Blob([bytes],{type:'application/pdf'})});const ns=jobs.filter(j=>j.spare).length;setMsg(`${mode==='hw'?'과제지 ':''}${jobs.length-ns?`학생 ${jobs.length-ns}부`:''}${ns&&jobs.length-ns?' · ':''}${ns?`여분 ${ns}부`:''} · ${out.getPageCount()}쪽(양면 ${out.getPageCount()/2}장) 저장${missing.length?` · 파일 없음 ${missing.length}건`:''}`)}catch(e){setMsg(e?.code==='declined'?'저장을 취소했어요':'저장하지 못했어요: '+(e?.message||e?.code||''))}}
  if(missing.length)toast('파일이 없는 시험지: '+missing.slice(0,3).join(', ')+(missing.length>3?' 외':''));
 }catch(e){setMsg('만들지 못했어요: '+(e?.message||e));toast('시험지를 만들지 못했어요')}
 busy=false;const m=$('genmsg')?.textContent;render();if(m)setMsg(m);
}
// 업로드한 PDF에서 이름 칸과 정답 페이지를 찾음
async function inspectPdf(buf){
 const info={p:0,a:0,nm:null,dt:null};
 try{
  const lib=await needPdfJs(),doc=await lib.getDocument({data:buf.slice(0)}).promise;info.p=doc.numPages;info.a=doc.numPages;
  for(let i=1;i<=doc.numPages;i++){
   const pg=await doc.getPage(i),tc=await pg.getTextContent(),txt=tc.items.map(x=>x.str).join(' ');
   if(i===1)for(const it of tc.items){const s=it.str.replace(/\s/g,'');const x=it.transform[4],y=it.transform[5],hh=Math.abs(it.transform[3])||12;if(s.startsWith('이름')&&!info.nm)info.nm=[x+(it.width||hh*2),y-hh*0.25,hh*1.4];if(s.startsWith('날짜')&&!info.dt)info.dt=[x+(it.width||hh*2),y-hh*0.25,hh*1.4]}
   const flat=txt.replace(/\s/g,'');
   if(i>1&&i-1>=doc.numPages/2-0.5&&(flat.includes('정답및해설')||/(^|\s)정답(\s|$)/.test(txt))){info.a=i-1;break}
  }
 }catch(e){}
 if(!info.p){try{const {PDFDocument}=await needPdfLib();const d=await PDFDocument.load(buf.slice(0),{ignoreEncryption:true});info.p=info.a=d.getPageCount()}catch(e){}}
 return info;
}
async function uploadFiles(){
 const files=[...($('up-files')?.files||[])],kind=$('up-kind')?.value||'',span=Math.max(1,+($('up-span')?.value)||1);
 if(!files.length){toast('PDF 파일을 골라 주세요');return}
 const as=await window.claude?.use?.('assets').catch(()=>null);
 if(!as||!db){toast('이 화면에서는 시험지를 올릴 수 없어요 (편집 권한 필요)');return}
 busy=true;const um=t=>{const m=$('upmsg');if(m)m.textContent=t};
 let ok=0;const fail=[];
 for(const[ix,f]of files.entries()){
  um(`${ix+1}/${files.length} · ${f.name} 올리는 중…`);
  const nums=(f.name.match(/\d+/g)||[]).map(Number).filter(x=>x>0&&x<400);
  const dayM=f.name.match(/(?:day|DAY|Day)\s*0*(\d+)(?:\s*[-~_]\s*0*(\d+))?/),from=dayM?+dayM[1]:(nums.at(-1)??(ix+1)),to=dayM&&dayM[2]?+dayM[2]:from+span-1;
  try{
   const buf=await f.arrayBuffer(),info=await inspectPdf(buf);
   const up=await as.upload(new Blob([buf],{type:'application/pdf'}),{type:'application/pdf'});
   let key,doc;
   if(kind.startsWith('wm:')){const b=kind.slice(3);key=`wm_${b}_${from}_${to}`;doc={kind:'wm',book:b,from,to,no:from}}
   else{key=`${kind}_${from}`;doc={kind,no:from}}
   Object.assign(doc,{id:up.id,p:info.p,a:info.a,nm:info.nm,dt:info.dt,file:f.name.slice(0,120)});
   await db.doc('bank/'+key).set(doc);BANK[key]={...doc,key};ok++;
  }catch(e){fail.push(f.name+(e?.code?` (${e.code})`:''))}
 }
 busy=false;render();
 const m=$('upmsg');if(m)m.textContent=`${ok}개 등록${fail.length?` · 실패 ${fail.length}개: ${fail.slice(0,3).join(', ')}`:''}`;
}

// ───────── 학생별 기록 · 추이 (진도·기록 탭) ─────────
const GNUM=v=>{if(!v||v==='P'||v==='N/A')return null;const b={A:4,B:3,C:2,D:1,F:0}[v[0]];if(b==null)return null;return b+(v[1]==='+'?0.3:v[1]==='-'?-0.3:0)};
let DEMO=null;
function demoLogs(){
 if(DEMO&&DEMO.cls===S.cls.name&&DEMO.n===S.students.length)return DEMO.L;
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const dates=[];let d=pd(S.date);while(dates.length<24){d.setDate(d.getDate()-1);if(S.cls.days.includes(d.getDay()))dates.unshift(fd(d))}
 const T=TK(),FB=['단어 시험 전에 스스로 한 번 더 확인하는 습관이 생겼어요.','문법 오답을 끝까지 다시 풀어 왔어요.','예문 빈칸에서 철자 실수가 조금 있었어요.','오늘 집중력이 정말 좋았어요.','과제를 꼼꼼하게 해 와서 칭찬했어요.','지난 시간 틀린 유형을 다시 물어봐서 같이 정리했어요.'];
 const skill=S.students.map((_,i)=>[0.92,0.8,0.68,0.86,0.74][i%5]);
 const prog=S.students.map(s=>({wm:Math.max(1,s.wm.i-24*(s.wm.n||2)),gr:Math.max(1,s.gr.i-20),vt:Math.max(1,(s.vt?.i||1)-14)}));
 const L=dates.map((date,di)=>({date,cls:S.cls.name,ta:'예시',demo:true,items:[],stats:S.students.map((s,si)=>{
  const sk=skill[si]+(di/24)*0.06,att=rnd()<0.05?'결석':rnd()<0.04?'조퇴':'출석',ab=att==='결석';
  const g=()=>{const x=rnd()*0.35+sk;return x>1.05?'A+':x>0.95?'A':x>0.85?'B':x>0.75?'C':x>0.65?'D':'F'};
  const hw={};for(const[k,,nm]of HW(s))hw[k]={nm,g:ab?'':g(),t:''};
  const tests={},p=prog[si];
  for(const k of tracks(s)){
   const st=s[k],c=T[k];
   if(ab){tests[k]={lab:c.test({...st,i:p[k]}),i:p[k],v:'N/A',na:true,nr:'결석',pass:null,pct:null};continue}
   if(c.type==='score'){const q=c.q(st,{}),pct=Math.round(Math.min(100,Math.max(30,(sk+(rnd()-0.45)*0.3)*100))),pass=pct>=c.pass;
    tests[k]={lab:c.test({...st,i:p[k]}),i:p[k],v:Math.round(q*pct/100),q,pct,pass,fail:!pass};if(pass)p[k]+=c.step(st)}
   else{const x=sk+(rnd()-0.45)*0.35,v=x>1?'A+':x>0.92?'A':x>0.84?'B+':x>0.76?'B':x>0.68?'C+':x>0.6?'C':'D',pass=tier(v)<=tier(c.min);
    tests[k]={lab:c.test({...st,i:p[k]}),i:p[k],v,pass,fail:!pass};if(pass)p[k]+=1}
  }
  const fb=rnd()<0.55?FB[Math.floor(rnd()*FB.length)]:'';
  return{id:s.id,name:s.name,att,hw,tests,ex:[],note:!!fb,tm:false,_fb:fb};
 })}));
 for(const r of L)r.items=r.stats.map(x=>({name:x.name,text:x._fb?`*피드백 : ${x._fb}`:''}));
 DEMO={cls:S.cls.name,n:S.students.length,L};return L;
}
function trendData(){
 const real=(local?(S.logLocal||[]):logs).filter(d=>d.cls===S.cls.name&&d.stats?.length);
 const demo=S.ui?.ldemo??(real.length<3);
 return{L:(demo?demoLogs():real).slice().sort((a,b)=>a.date<b.date?-1:1),demo,real:real.length};
}
function spark(pts,o){
 // pts: [{d,y,pass,na,lab}] y in 0..1
 const W=320,H=118,px=24,py=12,n=pts.length;if(!n)return'<p class="note">기록이 없어요.</p>';
 const X=i=>n===1?W/2:px+(W-px*2)*i/(n-1),Y=v=>py+(H-py*2-14)*(1-v);
 const line=pts.map((p,i)=>p.y==null?null:[X(i),Y(p.y)]).filter(Boolean);
 let s=`<svg viewBox="0 0 ${W} ${H}" class="spark" role="img" aria-label="${h(o.aria)}">`;
 for(const g of o.grid)s+=`<line x1="${px}" x2="${W-px}" y1="${Y(g.y)}" y2="${Y(g.y)}" class="${g.c||'gl'}"/><text x="${W-px+3}" y="${Y(g.y)+3}" class="gt">${h(g.t)}</text>`;
 if(line.length>1)s+=`<polyline points="${line.map(p=>p.join(',')).join(' ')}" class="pl"/>`;
 pts.forEach((p,i)=>{if(p.y==null){s+=`<text x="${X(i)}" y="${H-18}" class="na" text-anchor="middle">·</text>`;return}s+=`<circle cx="${X(i)}" cy="${Y(p.y)}" r="3.4" class="${p.pass?'ok':'no'}"><title>${h(p.lab)}</title></circle>`});
 const f=pts[0]?.d,l=pts.at(-1)?.d;s+=`<text x="${px}" y="${H-2}" class="gt">${h(md(f).replace(/ \(.\)/,''))}</text><text x="${W-px}" y="${H-2}" class="gt" text-anchor="end">${h(md(l).replace(/ \(.\)/,''))}</text></svg>`;
 return s;
}
function vTrend(){
 if(!S.students.length)return'';
 const {L:all,demo,real}=trendData(),sid=S.ui?.ls&&S.students.some(s=>s.id===S.ui.ls)?S.ui.ls:S.students[0].id,per=S.ui?.lp||'month';
 const s=S.students.find(x=>x.id===sid),ix=S.students.indexOf(s);
 const cut=per==='week'?(()=>{const d=pd(S.date);d.setDate(d.getDate()-6);return fd(d)})():per==='month'?(()=>{const d=pd(S.date);d.setDate(d.getDate()-29);return fd(d)})():'0000';
 const rows=all.filter(d=>d.date>=cut).map(d=>({d,x:d.stats.find(t=>t.id===sid)||d.stats.find(t=>t.name===s.name)})).filter(r=>r.x);
 let o=`<h2 style="font-size:18px;margin-top:20px">학생별 기록</h2><p class="lead">컨펌·마감할 때 자동 저장된 기록으로 과제 성실도와 테스트 추이를 보여 줘요.</p>`;
 if(demo)o+=`<p class="note hlnote">${real?`실제 기록이 아직 ${real}회뿐이라 `:''}<b>예시 기록</b>(가상 24회 수업)으로 보여 주고 있어요. 실제 기록이 3회 이상 쌓이면 자동으로 실제 기록으로 바뀌어요.${real?` <button class="btn s" data-a="ldemo" data-v="0">실제 기록 보기</button>`:''}</p>`;
 else if(real)o+=`<p class="note"><button class="btn s" data-a="ldemo" data-v="1">예시 기록으로 보기</button></p>`;
 o+=`<section class="card"><div class="chips" style="margin-bottom:10px">${S.students.map((t,i)=>`<button class="chip${t.id===sid?' on':''}" style="--sc:${col(i)}" data-a="lstu" data-v="${t.id}">${h(t.name)}</button>`).join('')}</div>
 <span class="seg">${[['week','이번 주'],['month','이번 달'],['all','전체']].map(([k,t])=>`<button class="${per===k?'on':''}" data-a="lper" data-v="${k}">${t}</button>`).join('')}</span>`;
 if(!rows.length){return o+`<p class="note" style="margin-top:12px">이 기간에 ${h(s.name)} 학생 기록이 없어요.</p></section>`}
 // 요약
 const n=rows.length,att=rows.filter(r=>r.x.att!=='결석').length;
 const hwG=rows.flatMap(r=>Object.values(r.x.hw||{}).map(v=>v.g).filter(Boolean));
 const hwA=hwG.filter(g=>g[0]==='A'||g==='P').length,hwDF=hwG.filter(g=>g[0]==='D'||g[0]==='F').length;
 const tk=rows.flatMap(r=>Object.values(r.x.tests||{}).filter(t=>!t.na&&t.pass!=null));
 const tp=tk.filter(t=>t.pass).length,rtN=rows.reduce((a,r)=>a+Object.values(r.x.tests||{}).reduce((b,t)=>b+(t.rt?.length||0),0),0),naN=rows.reduce((a,r)=>a+Object.values(r.x.tests||{}).filter(t=>t.na).length,0);
 const pc=(a,b)=>b?Math.round(a/b*100):0;
 const tile=(lab,val,sub,cls='')=>`<div class="tile ${cls}"><span>${lab}</span><b>${val}</b><em>${sub}</em></div>`;
 o+=`<div class="tiles">${tile('출석',pc(att,n)+'%',`${att}/${n}회`)}${tile('과제 A 이상',pc(hwA,hwG.length)+'%',`D·F ${hwDF}회`,hwDF>=3?'warn':'')}${tile('테스트 통과',pc(tp,tk.length)+'%',`${tp}/${tk.length}회`,pc(tp,tk.length)<70&&tk.length?'warn':'')}${tile('재시험·N/A',`${rtN}·${naN}`,'회')}</div>`;
 // 그래프
 const T=TK();
 for(const k of tracks(s)){
  const c=T[k],pts=rows.map(r=>{const t=r.x.tests?.[k];if(!t)return null;const y=t.na?null:c.type==='score'?(t.pct!=null?t.pct/100:null):(GNUM(t.v)!=null?GNUM(t.v)/4.3:null);return{d:r.d.date,y,pass:!!t.pass,lab:`${md(r.d.date)} ${t.lab||''} ${t.na?'N/A '+(t.nr||''):c.type==='score'?(t.pct??'')+'%':t.v}`}}).filter(Boolean);
  const pk=pts.filter(p=>p.y!=null),pp=pk.filter(p=>p.pass).length;
  const grid=c.type==='score'?[{y:1,t:'100'},{y:c.pass/100,t:c.pass+'%',c:'gp'},{y:0.5,t:'50'}]:[{y:4.3/4.3,t:'A+'},{y:3/4.3,t:'B'},{y:GNUM(c.min)/4.3,t:c.min,c:'gp'},{y:1/4.3,t:'D'}];
  const last=rows.at(-1).x.tests?.[k];
  o+=`<div class="tr"><div class="trh"><b>${h(c.short)}</b><span class="note">${pk.length}회 응시 · 통과 ${pp}회${last?.lab?` · 최근 ${h(last.lab.replace(/^\[[^\]]+\]\s*/,''))}`:''}</span></div>${spark(pts,{aria:`${c.short} 추이`,grid})}</div>`;
 }
 o+=`<p class="note" style="margin:4px 0 0"><span class="dot ok"></span> 통과 <span class="dot no"></span> 미통과 · 점선은 통과 기준 · 아래 점은 N/A</p>`;
 // 최근 기록 표
 o+=`<div class="blk"><b>날짜별 기록</b><div class="tbw"><table class="tlog"><thead><tr><th>날짜</th><th>출결</th><th>과제</th>${tracks(s).map(k=>`<th>${h(T[k].short)}</th>`).join('')}</tr></thead><tbody>${rows.slice().reverse().slice(0,30).map(({d,x})=>`<tr><td>${h(md(d.date).replace(/ \(.\)/,''))}</td><td class="${x.att==='결석'?'no':''}">${h(x.att||'')}</td><td>${Object.values(x.hw||{}).map(v=>`<span class="hg hg${h((v.g||'-')[0])}">${h(v.g||'-')}</span>`).join('')}</td>${tracks(s).map(k=>{const t=x.tests?.[k];if(!t)return'<td>-</td>';const v=t.na?`N/A${t.nr?' ('+t.nr+')':''}`:T[k].type==='score'?`${t.v}${t.q?'/'+t.q:''}`:t.v;return`<td class="${t.na?'mu':t.pass?'ok':'no'}">${h(String(v))}${t.rt?.length?' <small>재</small>':''}</td>`}).join('')}</tr>`).join('')}</tbody></table></div></div>`;
 // 피드백 모음
 const fbs=rows.map(({d})=>{const it=(d.items||[]).find(i=>i.name===s.name);const m=it?.text?.match(/\*피드백 : (.+)/);return m?[d.date,m[1]]:null}).filter(Boolean).reverse();
 o+=`<div class="blk"><b>조교 피드백 모음</b> <span class="note">상담 전에 훑어보기 좋아요</span>${fbs.length?`<ul class="fbl">${fbs.slice(0,12).map(([dt,t])=>`<li><span>${h(md(dt).replace(/ \(.\)/,''))}</span>${h(t)}</li>`).join('')}</ul>`:'<p class="note">이 기간 피드백이 없어요.</p>'}</div>`;
 return o+`</section>`;
}

// 지난 리포트 달력: 이 반이 마감한 날을 누르면 그날 보낸 최종 문구(발송 전 완성본)를 봄 (원장 12/29)
let LCM=null,LCD=null;
function logCal(){
 const L=(local?(S.logLocal||[]):logs).filter(d=>d.cls===S.cls.name),byD={};for(const d of L)byD[d.date]=d;
 const last=L.map(d=>d.date).sort().at(-1);
 LCM??=(last||S.date).slice(0,7);if(LCD&&!byD[LCD])LCD=null;LCD??=last||null;
 const [y,m]=LCM.split('-').map(Number),first=new Date(y,m-1,1),days=new Date(y,m,0).getDate(),pm=fd(new Date(y,m-2,1)).slice(0,7),nm=fd(new Date(y,m,1)).slice(0,7);
 let o=`<section class="card" id="logcal"><div class="top" style="align-items:center"><div><b>📅 지난 리포트</b><div class="note">이 반이 마감한 날에 점이 있어요. 날짜를 누르면 그날 학부모님께 보낸 최종 문구를 볼 수 있어요.</div></div><div class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn s xs" data-a="lcm" data-v="${pm}">‹</button><b style="min-width:84px;text-align:center">${y}년 ${m}월</b><button class="btn s xs" data-a="lcm" data-v="${nm}">›</button></div></div>`;
 o+=`<div class="lcal">${['일','월','화','수','목','금','토'].map(w=>`<span class="lw">${w}</span>`).join('')}${'<span></span>'.repeat(first.getDay())}`;
 for(let d=1;d<=days;d++){const k=`${LCM}-${String(d).padStart(2,'0')}`,has=!!byD[k];o+=has?`<button type="button" class="ld has${k===LCD?' on':''}" data-a="lcd" data-v="${k}">${d}</button>`:`<span class="ld${k===S.date?' today':''}">${d}</span>`}
 o+=`</div>`;
 if(!L.length)o+=`<p class="note" style="margin:8px 0 0">아직 마감한 날이 없어요. 발송 탭에서 하루 마감을 하면 여기에 쌓입니다.</p>`;
 const d=LCD&&byD[LCD];
 if(d){o+=`<div class="blk"><b>${h(md(d.date))} · ${h(d.cls)}</b>${d.ta?` <span class="note">작성 ${h(d.ta)}${d.sub?' (대타)':''}</span>`:''}${d.final?'':' <span class="bx w">마감 전 기록</span>'}`;
  (d.items||[]).forEach((x,i)=>{o+=`<details class="nbd lrep"><summary><span><b>${h(x.name)}</b></span><span class="cap"></span></summary><pre class="msg">${h(x.text)}</pre><div class="row"><button class="btn s xs" data-a="lcopy" data-v="${i}">이 문구 복사</button></div></details>`});
  o+='</div>'}
 return o+'</section>';
}
function vLog(){
 const mw=Math.max(...S.students.map(s=>BOOKS.findIndex(k=>k.id===s.wm.b)*100+s.wm.i)),mg=Math.max(...S.students.map(s=>s.gr.i));
 let o=`<h2>진도 현황</h2><p class="lead">반에서 가장 앞선 학생과의 차이를 보여 줘요. 워드마스터는 Day, 문법은 회차 기준이에요.</p><section class="card"><div class="pg">`;
 for(const s of S.students){
  const wv=BOOKS.findIndex(k=>k.id===s.wm.b)*100+s.wm.i,dw=mw-wv>=100?0:mw-wv,dg=mg-s.gr.i,ob=mw-wv>=100;
  o+=`<b>${h(s.name)}</b><div><div class="note" style="font-size:13px">${bdg(s.wm.b)} ${h(bookOf(s.wm.b).name)} Day ${s.wm.i}/${bookDays(s.wm.b)} · 문법 ${h(glab(s.gr.lv,s.gr.i))}${s.vt?.on?` · 보카트리 ${h(VTL[s.vt.lv].name)} ${s.vt.i}강`:''}</div><div class="track"><i style="width:${Math.min(100,(s.wm.i-1)/bookDays(s.wm.b)*100)}%"></i></div><div class="track b" style="margin-top:4px"><i style="width:${Math.min(100,(s.gr.i-1)/GMAX*100)}%"></i></div></div><span class="note">${ob?'교재 단계 다름':dw||dg?[dw?`Day ${dw}`:'',dg?`${dg}회`:''].filter(Boolean).join(' · ')+' 지연':'정상'}</span>`;
 }
 o+=`</div><p class="note" style="margin:10px 0 0">위 막대 워드마스터(학생별 교재 기준), 아래 막대 문법 리뷰 ${GMAX}회까지</p></section>${vTrend()}`+logCal();
 return o;
}

function vSet(){
 const c=S.cfg;
 return `<h2>설정</h2><p class="lead">원장님이 정한 기준이에요. 바꾸면 다음 계산부터 바로 적용됩니다.</p>${grcSet()}${location.host.includes('claude')||!location.host.includes('pif-hub')?`<section class="card" id="mvcard"><div class="top"><div><b>통합앱으로 옮기기</b><div class="note">반·학생·진도·연락처·시험지·단어 데이터를 파일 하나(.zip)로 받아요. 통합앱의 <b>pif-hub.vercel.app/report/import.html</b>에서 이 파일을 올리면 통합앱으로 옮겨져요. PC에서 해 주세요. 파일에 연락처가 들어 있으니 옮긴 뒤에는 지워 주세요.</div></div><button class="btn r" data-a="mvexport">이전 파일 받기</button></div><div class="note" id="mvmsg" style="margin-top:8px"></div></section>`:''}<section class="card">
 <span class="lb"><b>반 이름</b></span><input type="text" id="set-name" data-c="name" value="${h(S.cls.name)}">
 <div class="blk"><span class="lb"><b>수업 날짜</b> (오늘 다룰 수업)</span><input type="date" id="set-date" data-c="date" value="${h(S.date)}"></div>
 <div class="blk"><span class="lb"><b>수업 요일</b></span>${[1,2,3,4,5,6].map(d=>`<label class="ck"><input type="checkbox" id="set-d${d}" data-c="day" value="${d}"${S.cls.days.includes(d)?' checked':''}> ${W[d]}</label>`).join('')}</div>
 <div class="blk"><span class="lb"><b>조교 명단</b> · 근무에 요일을 적으면(예: 월금반, 화목반, 수 주1회) 그 요일 수업에 자동으로 골라져요. 근무 요일이 아닌 날 쓰면 '대타'로 표시돼요.</span>${(S.cfg.tas||[]).map(t=>`<div class="row" style="margin:6px 0"><input type="text" id="tas-n-${h(t.id)}" data-tas="${h(t.id)}" data-tf="name" value="${h(t.name)}" style="flex:1 1 120px"><input type="text" id="tas-r-${h(t.id)}" data-tas="${h(t.id)}" data-tf="role" value="${h(t.role||'')}" placeholder="근무 (예: 월금반)" style="flex:1 1 120px"><button class="btn s" data-a="tadel" data-k="${h(t.id)}">삭제</button></div>`).join('')}<div class="row" style="margin-top:8px"><input type="text" id="tas-name" placeholder="새 조교 이름" style="flex:1 1 120px"><input type="text" id="tas-role" placeholder="근무 (예: 화목반)" style="flex:1 1 120px"><button class="btn r" data-a="taadd">추가</button></div></div>
 <div class="blk"><span class="lb"><b>워드마스터 통과 기준</b></span><div class="row"><input type="number" id="set-wmPass" data-c="wmPass" value="${h(c.wmPass)}"> %</div></div>
 <div class="blk"><span class="lb"><b>어휘 교재</b> · 워드마스터는 교재가 끝나면 다음 단계 Day 1로 자동 제안</span>${allBooks().map(k=>`<div class="row" style="margin:6px 0">${bdg(k.id)}${k.custom?`<input type="text" id="cbn-${h(k.id)}" data-cb="${h(k.id)}" data-bf="name" value="${h(k.name)}" style="flex:1 1 140px">`:`<span style="flex:1 1 120px">${h(k.name)}${k.ok?'':' <span class="note">(Day 수 확인 필요)</span>'}</span>`}<input type="text" id="bed-${h(k.id)}" ${k.custom?`data-cb="${h(k.id)}"`:`data-bm="${h(k.id)}"`} data-bf="ed" value="${h(k.ed||'')}" placeholder="판·연도" style="flex:0 1 110px"><input type="number" id="bd-${h(k.id)}" ${k.custom?`data-cb="${h(k.id)}"`:`data-bm="${h(k.id)}"`} data-bf="days" value="${k.days}" style="width:80px"> Day${k.custom?`<button class="btn s" data-a="delbook" data-k="${h(k.id)}">삭제</button>`:''}</div>`).join('')}<p class="note" style="margin:6px 0">구버전·신버전은 '판·연도'에 적고, Day 수가 다르면 함께 고치세요.</p>${newBookForm('')}</div>
 <div class="blk"><span class="lb"><b>워드마스터 기본 문항 수</b> (학생 카드에서 그날만 바꿀 수 있어요)</span><div class="row"><span class="note">1일 배부</span><input type="number" id="set-q1" data-c="q1" value="${h(c.q1)}"><span class="note">2일 이상</span><input type="number" id="set-q2" data-c="q2" value="${h(c.q2)}"></div></div>
 <div class="blk"><span class="lb"><b>문법 리뷰테스트 통과 최저 등급</b> (객관식+서답형 종합 등급)</span><select id="set-grMin" data-c="grMin">${['A','B','C','D'].map(g=>`<option value="${g}"${tier(c.grMin)===g?' selected':''}>${g}등급(+/− 포함) 이상</option>`).join('')}</select></div>
 <div class="blk"><span class="lb"><b>보카트리 리뷰테스트</b></span><div class="row">${VTK.map(l=>`<span class="note">${VTL[l].name}</span><input type="number" id="set-vtQ-${l}" data-vq="${l}" value="${h(c.vtQ?.[l]??VTL[l].q)}">`).join('')}<span class="note">문항 · 통과</span><input type="number" id="set-vtPass" data-c="vtPass" value="${h(c.vtPass)}"> %</div></div>
 ${[['wmPol','워드마스터'],['grPol','문법 리뷰'],['vtPol','보카트리']].map(([k,n])=>`<div class="blk"><span class="lb"><b>${n} 미통과 시</b></span><select id="set-${k}" data-c="${k}"><option value="stop"${(c[k]||'stop')==='stop'?' selected':''}>같은 범위 재시험 (노란색 표시)</option><option value="parallel"${c[k]==='parallel'?' selected':''}>다음 범위 진행 + 재시험 추가</option></select></div>`).join('')}
 </section><section class="card"><b>가상반 초기화</b><p class="note">가상 학생 5명과 예시 입력 상태로 되돌립니다. 기록과 시험지는 남아요.</p>${ask==='reset'?`<div class="row"><button class="btn r" data-a="reset2">초기화</button><button class="btn s" data-a="cancel">취소</button></div>`:`<button class="btn s" data-a="reset">초기화</button>`}</section>`;
}

// 조교 입력: 다 채운 칸은 한 줄로 접음, 지금 손대는 칸(FACT)만 펼침 (원장 12/22 카드 선택)
let FACT=null;
function foldSum(s,r,k){
 const e=r.e,en=e[k];if(!en||r.miss[k]||r.miss['why-'+k])return null;
 if(k==='wm'||k==='gr'||k==='vt'){
  const c=r.T[k],st=s[k];if(en.v===''||en.v==null)return null;
  for(const ri of(st.rts||[]))if(en.rt?.[ri]==null||en.rt[ri]==='')return null;
  const q=c.type==='score'?c.q(st,en):0,rr=res(c,en.v,q);
  return{t:c.test(st),v:rtxt(c,en.v,q,en.pr,en.nr)+(rr&&!rr.pass&&!rr.p&&!rr.na?s2Txt(c,en.s2,q):'')+((st.rts||[]).length?` · 재시험 ${st.rts.length}개 입력`:''),c:en.v!=='P'&&en.v!=='N/A'?en.c:'',bad:!!(rr&&!rr.pass&&!rr.p&&!rr.na)};
 }
 if(!en.g)return null;
 const nm=(HW(s).find(x=>x[0]===k)||[])[2]||k,t=tier(en.g);
 return{t:nm,v:en.g==='P'?'PASS':en.g,c:en.c||en.pr||'',bad:t==='D'||t==='F'};
}
function applyFold(){
 if(tab!=='input'||!S)return;
 const R={};
 for(const el of document.querySelectorAll('#main [data-fk]')){
  const sid=el.dataset.s,k=el.dataset.fk,st=stu(sid);if(!st)continue;
  const r=R[sid]??=calc(st),f=foldSum(st,r,k);if(!f)continue;
  if(FACT===sid+':'+k){el.insertAdjacentHTML('afterbegin',`<button type="button" class="btn s xs fcl" data-a="refold">접기</button>`);continue}
  el.classList.add('fold');
  el.insertAdjacentHTML('afterbegin',`<button type="button" class="fsum${f.bad?' bad':''}" data-a="unfold" data-s="${h(sid)}" data-k="${h(k)}"><span class="fk">✓</span><span class="ft"><b>${h(f.t)}</b> · <span class="fv">${h(f.v)}</span>${f.c?` <span class="fc">${h(f.c)}</span>`:''}</span><span class="fe">고치기</span></button>`);
 }
}
function render(){
 const _fa=FACT&&document.querySelector(`#main [data-fk][data-s="${FACT.split(':')[0]}"][data-fk="${FACT.split(':')[1]}"]`),_ft=_fa?_fa.getBoundingClientRect().top:null;
 head();
 document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
 if(!S){$('main').innerHTML=loaded?`<section class="card"><h2>가상반이 아직 없어요</h2><p class="lead">가상 학생 5명이 들어 있는 '중등 심화반'을 만들어 시제품을 써 볼 수 있어요.</p><button class="btn r" data-a="seed">가상 중등 심화반 만들기</button></section>`:'<p class="note">불러오는 중…</p>';return}
 const f={input:vInput,review:vReview,send:vSend,tests:vTests,log:vLog,set:vSet}[tab]||vInput;
 $('main').innerHTML=confBar()+f();
 applyFold();
 if(_ft!=null){const n=document.querySelector(`#main [data-fk][data-s="${FACT.split(':')[0]}"][data-fk="${FACT.split(':')[1]}"]`);if(n)window.scrollBy(0,n.getBoundingClientRect().top-_ft)}
}
// 미완료 찾기: 빨간 상자 켜고 다음 칸으로 이동
function findMiss(){
 S.ui??={};S.ui.miss=true;render();
 const els=[...document.querySelectorAll('#main .missc, #main .miss, #main .missf')];
 if(!els.length){toast('미완료가 없어요');return}
 missIx=(missIx+1)%els.length;const el=els[missIx];
 el.scrollIntoView({behavior:'smooth',block:'center'});
 const f=el.matches('input')?el:el.querySelector('input:not([disabled]),button:not([disabled])');setTimeout(()=>f?.focus?.({preventScroll:true}),350);
 toast(`미완료 ${missIx+1}/${els.length}`);
}

let wq=Promise.resolve(),sv=0;
// ───────── 동시 작업: 반 문서 + 학생별 입력 문서, 칸 단위 3-way 병합 ─────────
// 반 문서(cls/{id}·app/state) = 반 설정·수업 내용 등 / 학생 입력 = ent/{반}~{날짜}~{학생}
const J=x=>JSON.stringify(x===undefined?null:x),CP=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
const isObj=x=>x&&typeof x==='object'&&!Array.isArray(x),idArr=x=>Array.isArray(x)&&x.every(y=>isObj(y)&&y.id!=null);
function merge3(b,l,r,path,conf){
 if(J(l)===J(r))return CP(l);
 if(J(b)===J(l))return CP(r);
 if(J(b)===J(r))return CP(l);
 if((isObj(l)||l==null)&&(isObj(r)||r==null)&&(isObj(l)||isObj(r))&&(isObj(b)||b==null)){
  const o={},L=l||{},R=r||{},B=b||{};
  for(const k of new Set([...Object.keys(R),...Object.keys(L)])){const v=merge3(B[k],L[k],R[k],[...path,k],conf);if(v!==undefined)o[k]=v}
  return o;
 }
 if(idArr(l)&&idArr(r)&&(b==null||idArr(b))){
  const B=new Map((b||[]).map(x=>[x.id,x])),L=new Map(l.map(x=>[x.id,x])),R=new Map(r.map(x=>[x.id,x]));
  const ids=[...r.map(x=>x.id),...l.map(x=>x.id).filter(id=>!R.has(id))],out=[];
  for(const id of ids){const bi=B.get(id),li=L.get(id),ri=R.get(id);
   if(li===undefined&&bi!==undefined&&J(bi)===J(ri))continue; // 내가 지움
   if(ri===undefined&&bi!==undefined&&J(bi)===J(li))continue; // 다른 사람이 지움
   const v=merge3(bi,li,ri,[...path,'#'+id],conf);if(v!==undefined)out.push(v)}
  return out;
 }
 conf.push({path,mine:CP(l),theirs:CP(r)});return CP(r);
}
const getP=(o,p)=>{for(const k of p){if(o==null)return undefined;o=k[0]==='#'&&Array.isArray(o)?o.find(x=>String(x.id)===k.slice(1)):o[k]}return o};
const setP=(o,p,v)=>{for(let j=0;j<p.length-1;j++){const k=p[j];let n=k[0]==='#'&&Array.isArray(o)?o.find(x=>String(x.id)===k.slice(1)):o[k];if(n==null||typeof n!=='object'){n={};o[k]=n}o=n}const k=p.at(-1);if(v===undefined)delete o[k];else o[k]=v};
const NOSYNC=['ui','v','en','logLocal'];
const clsData=()=>{const d={};for(const[k,v]of Object.entries(S))if(!NOSYNC.includes(k))d[k]=v;return CP(d)};
const entPath=sid=>`ent/${CID||'main'}~${S.date}~${sid}`;
let SYC={base:null,ver:0},SYE={},CONF=[],wqs={},needR=false;
const typing=()=>document.activeElement?.matches?.('#main input,#main textarea');
const rerender=()=>{if(typing()){needR=true;return}render()};
function addConf(kind,sid,list){for(const c of list){const id=kind+'|'+(sid||'')+'|'+c.path.join('.');CONF=CONF.filter(x=>x.id!==id);CONF.push({id,kind,sid,...c})}}
function applyCls(R){ // 남이 바꾼 반 문서
 const local=clsData(),conf=[],M=merge3(SYC.base,local,R,[],conf);
 const keep={};for(const k of NOSYNC)if(k in S)keep[k]=S[k];
 S={...M,...keep};mig(S);SYC.base=CP(R);addConf('c','',conf);
}
function applyEnt(sid,R){
 const st=SYE[sid],conf=[],M=merge3(st.base,S.en[sid],R,[],conf);
 S.en[sid]=M;st.base=CP(R);addConf('e',sid,conf);mig(S);
}
function syncEnts(){
 if(local||!db||!S)return;
 const want=new Set(S.students.map(x=>x.id));
 for(const[sid,st]of Object.entries(SYE))if(!want.has(sid)||st.path!==entPath(sid)){try{st.un?.()}catch(e){}delete SYE[sid]}
 for(const sid of want){if(SYE[sid])continue;const path=entPath(sid),st=SYE[sid]={path,base:null,ver:0,ready:false};
  st.un=db.doc(path).onSnapshot(snap=>{
   if(SYE[sid]!==st||!S)return;
   if(!snap.exists){if(snap.metadata?.fromCache)return;if(!st.ready){st.ready=true;st.base=fresh()}return}
   if(snap.metadata?.hasPendingWrites)return;
   const d=snap.data(),v=d.v||0;st.ready=true;
   if(st.base&&v<=st.ver)return;
   st.ver=v;
   if(!st.base){st.base=CP(d.x);S.en[sid]=CP(d.x);mig(S);rerender();return}
   applyEnt(sid,CP(d.x));rerender();
  },()=>{});
 }
}
async function writeDoc(key){ // key: 'c' 또는 학생 id
 const isC=key==='c',st=isC?SYC:SYE[key];if(!st||(!isC&&(!st.ready||st.path!==entPath(key))))return;
 const path=isC?statePath():st.path;
 let R=null;try{const sn=await db.doc(path).get();if(sn.exists)R=CP(sn.data())}catch(e){}
 if(!S||(isC?path!==statePath():SYE[key]!==st))return;
 const rv=R?(R.v||0):0;
 if(R&&rv>st.ver){ // 내가 모르는 사이 다른 사람이 저장 → 먼저 합치기
  st.ver=rv;
  if(isC){if(st.base==null)st.base=CP(R);const Rd={...R};for(const k of NOSYNC)delete Rd[k];applyCls(Rd)}
  else applyEnt(key,CP(R.x));
 }
 const data=isC?clsData():CP(S.en[key]);
 if(J(data)===J(st.base))return;
 const nv=Math.max(rv,st.ver)+1,prev={base:st.base,ver:st.ver};
 st.base=CP(data);st.ver=nv;if(isC)ver=nv;
 const doc=isC?{...data,v:nv}:{cid:CID||'main',date:S.date,sid:key,v:nv,x:data};
 try{await db.doc(path).set(doc)}catch(e){st.base=prev.base;st.ver=prev.ver;toast('저장 실패: '+(e?.message||e))}
 if(CONF.length)rerender();
}
function flush(){
 if(local||!db||!S)return Promise.resolve();
 const keys=[];if(SYC.base!=null&&J(clsData())!==J(SYC.base))keys.push('c');
 for(const[sid,st]of Object.entries(SYE))if(st.ready&&st.path===entPath(sid)&&J(S.en[sid])!==J(st.base))keys.push(sid);
 return Promise.all(keys.map(k=>(wqs[k]=(wqs[k]||Promise.resolve()).then(()=>writeDoc(k)).catch(()=>{}))));
}
function save(now){
 if(local||!db||!S)return;
 clearTimeout(sv);sv=setTimeout(()=>{sv=0;flush();syncEnts()},now?0:500);
}
function confLab(c){
 const TR={wm:'워드마스터',gr:'문법',vt:'보카트리',rd:'자기주도독해',vc:'어휘정리',vh:'보카트리 과제'},F={att:'출결',v:'결과',c:'코멘트',pr:'PASS 사유',nr:'N/A 사유',g:'등급',note:'조교 피드백',tm:'선생님 메시지',tmM:'메시지 방식',ok:'승인',sent:'발송 완료',mk:'보충',how:'방식',when:'날짜',time:'시간',min:'시간(분)',memo:'메모',q:'문항 수',same:'같은 범위 유지',why:'사유',ovr:'다음 범위 수정',noteSkip:'피드백 Skip',rt:'재시험',lesson:'수업 내용',mat:'교재·회차',kw:'키워드',tmsg:'공통 선생님 메시지',ta:'작성 조교',name:'이름',stage:'진행 단계',taDone:'작성 완료',date:'수업 날짜',cfg:'설정',lib:'지난 수업',students:'학생',rdT:'자기주도독해 과제',vcT:'어휘정리 과제',i:'회차·Day',b:'교재',lv:'단계',on:'사용',gen:'시험지 설정',mk2:'보충 일정'};
 const who=c.sid?stu(c.sid)?.name:'';const p=c.path.map(k=>k[0]==='#'?(stu(k.slice(1))?.name||''):TR[k]||F[k]||k).filter(Boolean);
 return [who,...p].filter(Boolean).join(' · ')||'반 정보';
}
const confVal=v=>v===undefined||v===null||v===''?'(비어 있음)':v===true?'예':v===false?'아니오':typeof v==='object'?JSON.stringify(v).slice(0,80):String(v);
function confBar(){
 if(!CONF.length)return'';
 return`<button class="cfpill" data-a="cfgo">동시 수정 확인 ${CONF.length}건 ▲</button><section class="card cfx" id="cfx" role="alert"><div class="top"><div><b>같은 칸을 다른 사람이 동시에 다르게 고쳤어요 · ${CONF.length}건</b><div class="note">지금 화면에는 다른 사람 값이 들어가 있어요. 칸마다 남길 값을 골라 주세요. 나머지 칸은 자동으로 합쳐졌어요.</div></div></div>${CONF.map(c=>`<div class="cfi"><div class="cfl">${h(confLab(c))}</div><div class="cfo"><button class="btn s" data-a="cfmine" data-v="${h(c.id)}">내 값 쓰기<small>${h(confVal(c.mine))}</small></button><button class="btn s" data-a="cftheirs" data-v="${h(c.id)}">다른 사람 값 유지<small>${h(confVal(c.theirs))}</small></button></div></div>`).join('')}</section>`;
}
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),2200)}
function copyOld(text){const t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.cssText='position:fixed;top:0;left:0;opacity:0;width:1px;height:1px';document.body.appendChild(t);t.focus();t.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();return ok}
async function copy(text){let ok=false;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);ok=true}}catch(e){}if(!ok)ok=copyOld(text);toast(ok?'복사했어요':'복사가 막혔어요. 문구를 드래그해서 Ctrl+C로 복사해 주세요')}
const setF=(sid,path,val)=>{let o=S.en[sid];const p=path.split('.');for(let j=0;j<p.length-1;j++){o[p[j]]??={};o=o[p[j]]}o[p.at(-1)]=val};
const later=()=>setTimeout(()=>{if(!document.activeElement?.matches?.('#main input,#main textarea'))render()},300);
const stu=sid=>S.students.find(x=>x.id===sid);

$('tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(!b)return;tab=b.dataset.tab;ask=null;try{localStorage.setItem('rep-tab',tab)}catch(x){}render();window.scrollTo({top:0});if(tab==='log')loadLogs();if(tab==='tests'&&!bankLoaded)loadBank()});

// 지금 손대는 칸 기억 (그 칸만 펼쳐 둠)
$('main').addEventListener('pointerdown',ev=>{const f=ev.target.closest('[data-fk]');if(f&&!ev.target.closest('.fsum'))FACT=f.dataset.s+':'+f.dataset.fk},true);
$('main').addEventListener('focusin',ev=>{const f=ev.target.closest('[data-fk]');if(f)FACT=f.dataset.s+':'+f.dataset.fk},true);
$('main').addEventListener('click',async ev=>{
 const b=ev.target.closest('[data-a]');if(!b||b.disabled)return;
 if(b.dataset.a==='unfold'){FACT=b.dataset.s+':'+b.dataset.k;render();return}
 if(b.dataset.a==='refold'){FACT=null;render();return}
 if(b.dataset.a==='hxopen'){HXO.add(b.dataset.s);render();setTimeout(()=>$('hx-'+b.dataset.s)?.focus(),50);return}
 const a=b.dataset.a,sid=b.dataset.s,k=b.dataset.k,v=b.dataset.v,e=sid?S?.en[sid]:null;
 if(a==='vopen'){S.ui.vo={...(S.ui.vo||{}),[sid]:1};render();return}
 if(a==='vclose'){if(S.ui.vo)delete S.ui.vo[sid];render();return}
 if(a==='ved'){S.ui.ved={...(S.ui.ved||{}),[sid]:v};render();return}
 if(a==='vretry'){SYVE='';SYV=null;loadSyv();render();return}
 if(a==='vtog'||a==='vdel'){if(!e)return;const x=(Array.isArray(SYV)?SYV:[]).find(y=>y.id===v),L=e.vids||[];e.vids=L.some(y=>y.id===v)?L.filter(y=>y.id!==v):[...L,{id:v,t:x?SYNV.label(x):v,ed:x?.ed,unit:x?.unit}];save();render();syncMk(sid);return}
 if(a==='abadd'){S.ab=[...(S.ab?.length?S.ab:[{b:'',u1:'',u2:'',pg:''}]),{b:'',u1:'',u2:'',pg:''}];save();render();return}
 if(a==='abdel'){S.ab=(S.ab||[]).filter((_,i)=>i!==+v);save();render();return}
 if(a==='abai'){aiBookLesson();return}
 if(a==='abundo'){if(S.ui?.lessonPrev!=null){S.lesson=S.ui.lessonPrev;delete S.ui.lessonPrev;save();render()}return}
 if(a==='waai'){aiWrong(sid);return}
 if(a==='waup'||a==='bkup'){const f=$(a==='bkup'?'bk-file':'waf-'+sid)?.files?.[0];if(!f){toast('PDF 파일을 골라 주세요');return}const mm=$(a==='bkup'?'bkmsg':'wamsg-'+sid),um=t=>{if(mm)mm.textContent=t};busy=true;b.disabled=true;try{const bk=await registerBook(f,a==='bkup'?($('bk-name')?.value||''):'',a==='bkup'?($('bk-cat')?.value||'sy'):'ts',um);if(a==='waup'){e.wa={...(e.wa||{}),b:bk.id,u:bk.units?.length?'0':'pg',pg:''};save()}busy=false;render();toast(`'${bk.name}' 등록했어요${bk.units?.length?` · 회차 ${bk.units.length}개 인식`:''}`)}catch(x){busy=false;b.disabled=false;um('');toast(x?.message||'올리지 못했어요')}return}
 if(a==='bkdel'){S.ui.bkDel=v;render();return}
 if(a==='bkdel0'){S.ui.bkDel=null;render();return}
 if(a==='bkdel2'){const bk=TXB[v];S.ui.bkDel=null;if(!bk)return;try{await db.doc('book/'+v).delete();const as=await window.claude?.use?.('assets').catch(()=>null);for(const id of[bk.txt,bk.pdf])if(id&&as)as.delete(id).catch(()=>{});delete TXB[v];toast(`'${bk.name}' 삭제했어요`)}catch(x){toast('삭제하지 못했어요')}render();return}
 if(a==='holon'){const d=S.date;S.hol=[...(S.hol||[]),d];S.date=nextDay(d);S.ta={name:''};autoTA();save(true);render();toast(`${md(d)} 휴강 처리 · ${md(S.date)} 수업으로 넘겼어요 (진도 그대로)`);return}
 if(a==='holundo'){const H=S.hol||[];if(!H.length)return;S.date=H.at(-1);S.hol=H.slice(0,-1);S.ta={name:''};autoTA();save(true);render();toast(`${md(S.date)} 수업으로 되돌렸어요`);return}
 if(a==='lcm'){LCM=v;render();return}
 if(a==='lcd'){LCD=v;render();return}
 if(a==='lcopy'){const L=(local?(S.logLocal||[]):logs).find(d=>d.cls===S.cls.name&&d.date===LCD);const x=L?.items?.[+v];if(x)copy(x.text);return}
 if(a==='golog'){tab='log';LCM=null;LCD=null;render();window.scrollTo({top:0});loadLogs().then(()=>$('logcal')?.scrollIntoView({block:'start'}));return}
 if(a==='hand'){S.handed??={};S.handed[sid]=b.checked;save();return}
 if(a==='seed'){S=seed();save(true);render();return}
 if(a==='nsopen'||a==='nsclose'){S.ui.nsOpen=a==='nsopen';render();if(a==='nsopen')setTimeout(()=>$('ns-name')?.focus(),50);return}
 if(a==='addstu'){
  const v=id=>($(id)?.value||'').trim(),clamp=(x,m)=>Math.max(1,Math.min(m,Math.round(+x)||1));
  const nm=v('ns-name'),sch=v('ns-sch');
  if(!nm){toast('이름을 써 주세요');$('ns-name')?.focus();return}
  if(S.students.some(x=>x.name===nm)&&S.ui?.nsDup!==nm){S.ui.nsDup=nm;toast(`'${nm}' 학생이 이미 있어요. 그래도 추가하려면 한 번 더 누르세요`);return}
  const bk=v('ns-b')||'hc',gl=v('ns-gl')||'gs',vl=v('ns-vl'),id=`${CID||'main'}-n${Date.now().toString(36)}`;
  const ns={id,name:nm,...(sch?{sch}:{}),
   wm:{b:bk,i:clamp(v('ns-wi'),bookDays(bk)),n:+v('ns-wn')||2,rts:[],f:0},
   gr:{lv:gl,i:clamp(v('ns-gi'),GMAX),rts:[],f:0},
   vt:vl?{on:true,lv:vl,i:clamp(v('ns-vi'),TK().vt.max({lv:vl})),rts:[],f:0}:{on:false,lv:'e',i:1,rts:[],f:0}};
  S.students.push(ns);S.en[id]=fresh();S.ui.ns={b:bk,wn:ns.wm.n,gl};S.ui.nsDup=null;S.ui.nsOpen=false;save(true);render();
  setTimeout(()=>{const el=document.querySelectorAll('#main section.card.st');el[el.length-1]?.scrollIntoView({behavior:'smooth',block:'center'})},80);
  toast(`${nm} 학생을 추가했어요`);return}
 if(a==='delask'){S.ui.delAsk=sid;render();return}
 if(a==='delno'){S.ui.delAsk=null;render();return}
 if(a==='delstu'){const nm=stu(sid)?.name||'';S.students=S.students.filter(x=>x.id!==sid);delete S.en[sid];S.ui.delAsk=null;save(true);render();toast(`${nm} 학생을 명단에서 뺐어요`);return}
 if(a==='goto'){const el=document.getElementById('st-'+v);if(el){el.scrollIntoView({behavior:'smooth',block:'start'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1400)}return}
 if(a==='cfgo'){$('cfx')?.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(a==='cfmine'||a==='cftheirs'){const c=CONF.find(x=>x.id===v);CONF=CONF.filter(x=>x.id!==v);if(c&&a==='cfmine'){if(c.kind==='c')setP(S,c.path,CP(c.mine));else setP(S.en[c.sid],c.path,CP(c.mine));save(true)}render();return}
 if(a==='findmiss'){findMiss();save();return}
 if(a==='missoff'){S.ui.miss=false;missIx=-1}
 else if(a==='gen'){genPack(v);return}
 else if(a==='genorder'){S.gen.order=v}
 else if(a==='setupok'){S.setup=false}
 else if(a==='ansm'){S.gen.ansMode=v;S.gen.ans=v!=='none'}
 else if(a==='lstu'){S.ui??={};S.ui.ls=v}
 else if(a==='lper'){S.ui??={};S.ui.lp=v}
 else if(a==='ldemo'){S.ui??={};S.ui.ldemo=v==='1'}
 else if(a==='ahead'){S.gen.ahead=+v;S.gen.hw={}}
 else if(a==='spn'){S.gen.sp??={};S.gen.sp[b.dataset.k]={on:true,n:+v}}
 else if(a==='upload'){uploadFiles();return}
 else if(a==='delbank'){if(!db)return;try{const d=BANK[k];await db.doc('bank/'+k).delete();delete BANK[k];const as=await window.claude?.use?.('assets').catch(()=>null);if(as&&d?.id)as.delete(d.id).catch(()=>{});toast('시험지를 지웠어요')}catch(x){toast('지우지 못했어요')}render();return}
 else if(a==='att'){e.att=v}
 else if(a==='grc'){const x=grAll().find(y=>y.id===v);if(!x)return;const t=x.t,kk=k||'gr';if(kk==='fb'){const n=e.note||'';e.note=n.includes(t)?n.replace(t,'').replace(/\s{2,}/g,' ').trim():(n?n+' ':'')+t;e.noteSkip=false}else{const en=e[kk],hw=HWK.includes(kk),val=hw?en.g:en.v;if(val==='N/A'){if(hw)en.c=en.c===t?'':t;else en.nr=en.nr===t?'':t}else if(val==='P')en.pr=en.pr===t?'':t;else if(val===''||val==null){const on=en.c===t;en.c=on?'':t;en.pr=on?'':t}else en.c=en.c===t?'':t}}
 else if(a==='grf'){S.ui.grf=v;render();return}
 else if(a==='grt'){S.ui.grt=v;S.ui.grf='all';render();return}
 else if(a==='grcnone'){GRSEL=[];saveGrc();render();return}
 else if(a==='gradd'){const t=$(v+'-t')?.value.trim();if(!t){toast('문구를 입력해 주세요');return}const c=$(v+'-c').value,g=b.dataset.g;const x={id:'u'+Date.now(),t,cat:c,k:c==='c'&&g?[g]:[],n:0,u:1,tr:k||'gr'};GRADD=[...GRADD,x];GRSEL=[...GRSEL,x.id];saveGrc();toast('문구를 추가했어요');render();return}
 else if(a==='grdel'){S.ui.grdc=v;render();return}
 else if(a==='grdelc'){S.ui.grdc='';render();return}
 else if(a==='grdel2'){if(v.startsWith('u'))GRADD=GRADD.filter(x=>x.id!==v);else GRDEL=[...new Set([...GRDEL,v])];GRSEL=GRSEL.filter(x=>x!==v);S.ui.grdc='';saveGrc();toast('삭제했어요');render();return}
 else if(a==='grundel'){const ids=[...GRC,...GRC_WM,...GRC_HW].filter(x=>(x.tr||'gr')===v).map(x=>x.id);GRDEL=GRDEL.filter(x=>!ids.includes(x));saveGrc();render();return}
 else if(a==='grg'){const x=grAll().find(y=>y.id===v);if(!x)return;const g=b.dataset.g,L=[...glOf(x)];GRGL={...GRGL,[v]:L.includes(g)?L.filter(y=>y!==g):GLV.filter(y=>y===g||L.includes(y))};saveGrc();render();return}
 else if(a==='gre'){S.ui.gre??={};S.ui.gre[v]=!S.ui.gre[v];GRO=v;S.ui.grdc='';render();return}
 else if(a==='mkhow'){e.mk={...(e.mk||{}),how:v};if(!e.mk.when&&v==='수요일 보강 수업')e.mk.when=nextWed(S.date);if(!e.mk.when&&v==='수업 후 남아서 보충'){e.mk.when=S.date;e.mk.time=e.mk.time||clsEnd()}if(!e.mk.when&&v==='다음 수업 전 일찍 등원')e.mk.when=nextDay(S.date)}
 else if(a==='mkdone'||a==='mkcopy'){const x=mkItems().find(y=>y.id===v);if(!x)return;
  if(a==='mkcopy'){copy(`안녕하세요, PIF영어학원입니다.\n${x.name} 학생 ${md(x.from)} ${x.att} 보충 안내드립니다.\n▶ ${[mkWhen(x),x.how].filter(Boolean).join(' · ')}${x.memo?`\n(${x.memo})`:''}${(x.vids||[]).length?'\n'+vidLines(x.sid?stu(x.sid):null,x.vids).join('\n'):''}\n감사합니다.`);return}
  if(x.live){const en=S.en[x.sid];en.mk={...en.mk,done:!x.done}}else S.mk=(S.mk||[]).map(y=>y.id===v?{...y,done:!y.done}:y)}
 else if(a==='addbook'){const kk=sid||'set',nm=$('nb-name-'+kk)?.value.trim(),dd=+($('nb-days-'+kk)?.value)||30,ed=$('nb-ed-'+kk)?.value.trim()||'';if(!nm){toast('교재 이름을 써 주세요');return}const id='c'+Date.now().toString(36);S.cfg.cb=[...(S.cfg.cb||[]),{id,name:nm,ed,days:dd}];if(sid){const st=stu(sid);st.wm.b=id;st.wm.i=1;st.wm.rts=[];e.wm.rt={}}S.ui.nb=null;toast(`'${nm}'을 추가했어요`)}
 else if(a==='nbclose'){S.ui.nb=null}
 else if(a==='delbook'){if(S.students.some(x=>x.wm.b===k)){toast('이 교재를 쓰는 학생이 있어 지울 수 없어요');return}S.cfg.cb=(S.cfg.cb||[]).filter(x=>x.id!==k)}
 else if(a==='gl'){const f=k==='gr'?'v':'g',cur=e[k][f]||'';e[k][f]=tier(cur)===v?'':v;if(k==='gr'){e.gr.c='';if(e.gr.v==='N/A'&&!e.gr.nr)e.gr.nr='미응시'}else if(!(CH[tier(e[k].g)]||[]).includes(e[k].c))e[k].c=''}
 else if(a==='gm'){const f=k==='gr'?'v':'g',cur=e[k][f]||'';if(cur)e[k][f]=cur[0]+v}
 else if(a==='hxadd'){const t=$('hx-'+sid)?.value.trim();if(!t){toast('과제 내용을 써 주세요');return}const id=Date.now().toString(36);for(const x of(v==='all'?S.students:[stu(sid)])){const en=S.en[x.id];if(!en||(v==='all'&&en.att==='결석'))continue;en.hx=[...(en.hx||[]),{id,t}];en['x_'+id]={g:'',c:''}}toast(v==='all'?'출석한 학생 모두에게 오늘 검사 과제를 넣었어요':'오늘 검사 과제를 넣었어요')}
 else if(a==='hxdel'){e.hx=(e.hx||[]).filter(y=>y.id!==v);delete e['x_'+v]}
 else if(a==='s2how'){e[k].s2??={};e[k].s2.how=e[k].s2.how===v?'':v}
 else if(a==='rdpick'){e.rdN=v===RDnext(stu(sid))?'':v}
 else if(a==='rdnew'){let t=$('rdn-'+sid)?.value.trim();if(!t){toast('교재 이름을 써 주세요');return}if(!t.startsWith('['))t='[자기주도독해] '+t;e.rdN=t;if(!RDL.includes(t)){RDL=[...RDL,t];saveRdl()}toast('다음 시간 과제를 새 교재로 바꿨어요')}
 else if(a==='rdbuy'){e.rdBuy=!e.rdBuy}
 else if(a==='rdreset'){e.rdN='';e.rdBuy=false}
 else if(a==='rddel'){RDL=RDL.filter((_,j)=>j!==+v);saveRdl();render();return}
 else if(a==='s2g'){e[k].s2??={};e[k].s2.v=e[k].s2.v===v?'':v}
 else if(a==='s2go'){e[k].s2??={};e[k].s2.go=!e[k].s2.go}
 else if(a==='tp'){e[k].v=e[k].v===v?'':v;if(v==='N/A'&&e[k].v&&!e[k].nr)e[k].nr='미응시'}
 else if(a==='nr'){e[k].nr=v}
 else if(a==='grlv'){stu(sid).gr.lv=v}
 else if(a==='vtlv'){const st=stu(sid);st.vt.lv=v;st.vt.i=Math.min(st.vt.i,TK().vt.max(st.vt));st.vt.rts=[];e.vt.rt={}}
 else if(a==='vton'){stu(sid).vt.on=true}
 else if(a==='vtoff'){stu(sid).vt.on=false;e.vt=TE();e.vh={g:'',c:''}}
 else if(a==='warm'){e.noteSkip=false;const n=e.note||'';e.note=n.includes(v)?n.replace(v,'').replace(/\s{2,}/g,' ').trim():(n?n+' ':'')+v}
 else if(a==='ainote'){aiNote(sid);return}
 else if(a==='noteskip'){e.noteSkip=!e.noteSkip;if(e.noteSkip)e.note=''}
 else if(a==='short'){const src=S.lesson.trim();if(!src){toast('줄일 글이 없어요');return}aiLesson('short',src);return}
 else if(a==='grt'){e.gr.rt??={};e.gr.rt[k]=e.gr.rt[k]===v?'':v}
 else if(a==='chip'){e[k].c=e[k].c===v?'':v}
 else if(a==='same'){e[k].same=!e[k].same;if(!e[k].same)e[k].why=''}
 else if(a==='bulk'){for(const s of S.students){const x=S.en[s.id];if(x.att==='결석')continue;for(const[kk]of HW(s))if(!x[kk].g){x[kk].g='A+';x[kk].c=kk==='rd'?CH.A[0]:kk==='vc'?CH.A[2]:''}}}
 else if(a==='tadone'){S.taDone=true;S.ui.miss=false;toast('완료로 표시했어요')}
 else if(a==='taedit'){S.taDone=false;toast('초안 작업 중으로 바꿨어요')}
 else if(a==='back'){S.taDone=false;if(S.stage==='send')S.stage='input';toast('조교에게 수정 요청으로 표시했어요')}
 else if(a==='ok'){e.ok=!e.ok}
 else if(a==='ta'){S.ta={name:S.ta?.name===v?'':v}}
 else if(a==='tanew'){const n=$('ta-new')?.value.trim();if(!n){toast('이름을 써 주세요');return}S.ta={name:n}}
 else if(a==='taadd'){const n=$('tas-name')?.value.trim(),r=$('tas-role')?.value.trim()||'';if(!n){toast('이름을 써 주세요');return}S.cfg.tas=[...(S.cfg.tas||[]),{id:'t'+Date.now().toString(36),name:n,role:r}];autoTA()}
 else if(a==='tadel'){S.cfg.tas=(S.cfg.tas||[]).filter(t=>t.id!==k)}
 else if(a==='okall'){const on=v!=='undo';for(const x of all())if(x.r.ex.length)x.r.e.ok=on;toast(on?'예외 학생을 모두 승인했어요':'승인을 모두 취소했어요')}
 else if(a==='tmm'){e.tmM=v==='c'?'':v}
 else if(a==='tmc'){e.tmC=!tmCom(e);if(e.tmM==='n'||e.tmM==='p')e.tmM=''}
 else if(a==='tmadd'){S.ui.tmP??={};S.ui.tmP[sid]=true;if(e.tmM==='n')e.tmM=''}
 else if(a==='tmdel'){e.tm='';if(S.ui.tmP)delete S.ui.tmP[sid]}
 else if(a==='tmcopy'){e.tm=S.tmsg||''}
 else if(a==='edit'){S.ui??={};S.ui.edit=sid||null;if(sid&&!e.ovr){const r=calc(stu(sid));e.ovr={why:''};for(const kk of tracks(stu(sid)))e.ovr[kk]={i:r.out[kk].i,rts:r.out[kk].rts,...(kk==='wm'?{b:r.out.wm.b}:{})}}}
 else if(a==='unovr'){e.ovr=null;S.ui.edit=null}
 else if(a==='libuse'||a==='libraw'){const x=S.lib[+k];if(!x)return;if(a==='libuse'){const t=adapt(x);S.lesson=t;render();aiLesson('short',t);return}S.lesson=x.text}
 else if(a==='pat'){const top=rank()[0];if(!top){toast('참고할 지난 수업이 없어요');return}const t=adapt(top.x);S.lesson=t;render();toast(`${md(top.x.date)} 수업을 오늘 회차로 바꿔 2줄로 줄이는 중`);aiLesson('short',t);return}
 else if(a==='nextmat'){S.mat=v}
 else if(a==='ai'){aiLesson('draft');return}
 else if(a==='tmpl'){S.lesson=(S.mat?`[${S.mat}]\n`:'')+'오늘은 \n다음 시간에는 '}
 else if(a==='mvexport'){mvExport();return}
 else if(a==='unconfirm'){S.stage='input';toast('컨펌을 취소했어요')}
 else if(a==='confirm'){S.stage='send';tab='send';saveDay(false);toast('발송이 열렸어요 · 오늘 결과를 기록에 저장했어요')}
 else if(a==='finedit'){FINED.add(sid)}
 else if(a==='finok'){const t=$('fin-'+sid);if(t)e.fin=t.value===msg(stu(sid))?'':t.value;FINED.delete(sid)}
 else if(a==='finreset'){e.fin='';FINED.delete(sid)}
 else if((a==='copy'||a==='sent')&&S.stage!=='send'){toast('아직 선생님 최종 컨펌 전이에요. 선생님 확인 탭에서 \'최종 컨펌 → 발송 열기\'를 눌러 주세요');return}
 else if(a==='copy'){const st=stu(sid),rr=calc(st),sc=sendCheck(st,rr).concat(rr.pend.map(p=>p+' 미입력'));copy(finMsg(st));if(sc.length)setTimeout(()=>toast(`복사했어요 · 확인할 것 ${sc.length}개: ${sc[0]}`),50);return}
 else if(a==='sent'){e.sent=!e.sent}
 else if(a==='close'||a==='reset'||a==='unsub'){ask=a;render();return}
 else if(a==='unsub2'){if(S.stage!=='review'){toast('이미 최종 컨펌되어 취소할 수 없어요');ask=null;render();return}S.stage='input';S.reopen=true;for(const x of S.students)S.en[x.id].ok=false;ask=null;toast('제출을 취소했어요. 고친 뒤 다시 제출해 주세요')}
 else if(a==='cancel'){ask=null;render();return}
 else if(a==='close2'){await closeDay();ask=null;tab='tests'}
 else if(a==='reset2'){const keep=S.logLocal;S=seed();S.logLocal=keep;ask=null;tab='input';toast('초기화했어요')}
 save();render();
});

$('main').addEventListener('input',ev=>{
 const el=ev.target,sid=el.dataset.s;if(!S)return;
 if(el.dataset.grq){S.ui.grq=el.value;const sec=$('grcset');if(sec){const t=document.createElement('div');t.innerHTML=grcSet();sec.querySelector('.gcl').replaceWith(t.querySelector('.gcl'))}return}
 if(el.dataset.f){
  setF(sid,el.dataset.f,el.value);
  const m=el.dataset.f.match(/^(wm|vt)\.(v|q)$/);
  if(m){const k=m[1],s=stu(sid),T=TK()[k],en=S.en[sid][k],q=T.q(s[k],en);const sp=document.querySelector(`[data-r="${sid}-${k}"]`);if(sp)sp.textContent=en.v==='P'||en.v==='N/A'?'':rtxt(T,en.v,q);const qs=document.querySelector(`[data-q="${sid}-${k}"]`);if(qs)qs.textContent=fmtN(q)}
  save();
 }
 else if(el.dataset.l){S.lesson=el.value;const c=$('cnt');if(c)c.textContent=`${el.value.length}자 · 교재 줄 + 2줄 권장`;save()}
 else if(el.dataset.n){S.en[sid].note=el.value;save()}
 else if(el.dataset.fin){const st=stu(sid);S.en[sid].fin=el.value===msg(st)?'':el.value;save()}
 else if(el.dataset.tm){S.en[sid].tm=el.value;save()}
 else if(el.dataset.tmsg){S.tmsg=el.value;save()}
 else if(el.dataset.ab==='pg'){S.ab[+el.dataset.i]={...S.ab[+el.dataset.i],pg:el.value};save()}
 else if(el.dataset.abm){S.abm=el.value;save()}
 else if(el.dataset.wa&&el.tagName==='INPUT'){S.en[sid].wa={...(S.en[sid].wa||{}),[el.dataset.wa]:el.value};save()}
 else if(el.dataset.m){S[el.dataset.m]=el.value;save()}
 else if(el.dataset.lq){S.ui??={};S.ui.lq=el.value;const r=$('libres');if(r)r.innerHTML=libList()}
 else if(el.dataset.ow){S.en[sid].ovr.why=el.value;save()}
 else if(el.id==='set-name'){S.cls.name=el.value;head();save()}
});
$('main').addEventListener('toggle',ev=>{if(ev.target.id==='spd'){S.ui??={};S.ui.spOpen=ev.target.open}if(ev.target.dataset?.nxo){S.ui??={};S.ui.nxO??={};S.ui.nxO[ev.target.dataset.nxo]=ev.target.open}},true);
$('main').addEventListener('change',ev=>{
 const el=ev.target,sid=el.dataset.s;if(!S)return;
 if(el.dataset.inc){S.gen.inc[sid]??={};S.gen.inc[sid][el.dataset.inc]=el.checked;save();return}
 if(el.dataset.rtc){S.gen.rt[sid]??={};S.gen.rt[sid][el.dataset.rtc]=el.checked;save();return}
 if(el.dataset.gen){S.gen[el.dataset.gen]=el.checked;save();return}
 if(el.dataset.hwi){S.gen.hw??={};const sid=el.dataset.hwi,n=Math.max(1,Math.min(GMAX,Math.round(+el.value)||1));S.gen.hw[sid]={...(S.gen.hw[sid]||{}),i:n};save();render();return}
 if(el.dataset.hwc){S.gen.hw??={};const sid=el.dataset.hwc;S.gen.hw[sid]={...(S.gen.hw[sid]||{}),on:el.checked};save();return}
 if(el.dataset.spn){S.gen.sp??={};const n=Math.max(1,Math.min(30,Math.round(+el.value)||1));el.value=n;const ck=$('sp-'+el.dataset.spn);if(ck)ck.checked=true;S.gen.sp[el.dataset.spn]={on:true,n};save();return}
 if(el.dataset.sp){S.gen.sp??={};const o=S.gen.sp[el.dataset.sp]||{n:1};S.gen.sp[el.dataset.sp]={n:o.n||1,on:el.checked};save();render();return}
 if(el.dataset.tas){S.cfg.tas=(S.cfg.tas||[]).map(t=>t.id===el.dataset.tas?{...t,[el.dataset.tf]:el.value}:t);save();render();return}
 if(el.dataset.vq){S.cfg.vtQ={...(S.cfg.vtQ||{}),[el.dataset.vq]:+el.value};save();render();return}
 if(el.dataset.grc){const id=el.dataset.grc;GRSEL=el.checked?[...new Set([...GRSEL,id])]:GRSEL.filter(x=>x!==id);saveGrc();return}
 if(el.dataset.mkf){const e=S.en[sid];e.mk={...(e.mk||{}),[el.dataset.mkf]:el.value};save();render();return}
 if(el.dataset.hubpick){const st=stu(el.dataset.hubpick);if(st){st.hub=el.value||undefined;save();render();syncMk(st.id)}return}
 if(el.dataset.mkrep){const e=S.en[sid];e.mk={...(e.mk||{}),rep:el.checked};save();render();return}
 if(el.dataset.rb){const s=stu(sid),f=el.dataset.rb;if(f==='b'){if(!el.value)delete s.rdb;else{const b=rbk(el.value);s.rdb={b:el.value,i:1,n:b.t==='u'?b.ns[0]:'h',h:0}}}else{s.rdb={...(s.rdb||{}),[f]:f==='i'?Math.max(1,Math.round(+el.value)||1):f==='h'?+el.value:(el.value==='h'||el.value==='f'?el.value:+el.value)};if(f==='n'&&el.value==='f')s.rdb.h=0}save();render();return}
 if(el.dataset.hwt){const s=stu(sid),f=el.dataset.hwt==='rd'?'rdT':'vcT',v=el.value.trim();if(v&&v!==(f==='rdT'?RD:VC))s[f]=v;else delete s[f];save();render();return}
 if(el.dataset.ab){S.ab=S.ab?.length?S.ab:[{b:'',u1:'',u2:'',pg:''}];const i=+el.dataset.i,f=el.dataset.ab,r={...S.ab[i]};r[f]=el.value;if(f==='b'){const bk=TXB[el.value];r.u1=bk?.units?.length?'0':'pg';r.u2='';r.pg=''}S.ab[i]=r;save();render();return}
 if(el.dataset.wa&&el.tagName==='SELECT'){const e=S.en[sid],w={...(e.wa||{})};w[el.dataset.wa]=el.value;if(el.dataset.wa==='b'){const bk=TXB[el.value];w.u=bk?.units?.length?'0':'pg';w.pg=''}e.wa=w;save();render();return}
 if(el.dataset.up){S.ui.up??={};S.ui.up[el.dataset.up]=el.value;return}
 if(el.dataset.ns){S.ui??={};S.ui.ns??={};const f=el.dataset.ns;S.ui.ns[f]=el.value;if(f==='b'||f==='vl'){for(const id of['ns-name','ns-sch','ns-wi','ns-gi','ns-vi'])if($(id))S.ui.ns[$(id).dataset.ns]=$(id).value;render()}return}
 if(el.dataset.sb==='b'&&el.value==='__new'){S.ui??={};S.ui.nb=sid;render();setTimeout(()=>$('nb-name-'+sid)?.focus(),50);return}
 if(el.dataset.sb){const s=stu(sid);if(el.dataset.sb==='b'){s.wm.b=el.value;s.wm.i=Math.min(s.wm.i,bookDays(el.value));s.wm.rts=[]}else{s.wm.i=+el.value}S.en[sid].wm.rt={};save();render();return}
 if(el.dataset.sg){stu(sid).gr.i=+el.value;S.en[sid].gr.rt={};save();render();return}
 if(el.dataset.sv){stu(sid).vt.i=+el.value;S.en[sid].vt.rt={};save();render();return}
 if(el.dataset.sw){const s=stu(sid);s.wm.n=+el.value;S.en[sid].wm.q='';save();render();return}
 if(el.dataset.f||el.dataset.l||el.dataset.n||el.dataset.ow||el.dataset.m||el.dataset.tmsg){later();return}
 if(el.dataset.tm||el.dataset.fin)return;
 if(el.dataset.lq)return;
 if(el.dataset.o){const e=S.en[sid];if(el.dataset.o==='wmb'){e.ovr.wm.b=el.value;e.ovr.wm.i=Math.min(e.ovr.wm.i,bookDays(el.value));e.ovr.wm.rts=[]}else e.ovr[el.dataset.o].i=+el.value;e.ok=true;save();render();return}
 if(el.dataset.bm){S.cfg.bm??={};const o={...(S.cfg.bm[el.dataset.bm]||{})};o[el.dataset.bf]=el.dataset.bf==='days'?+el.value:el.value;S.cfg.bm[el.dataset.bm]=o;save();render();return}
 if(el.dataset.cb){S.cfg.cb=(S.cfg.cb||[]).map(x=>x.id===el.dataset.cb?{...x,[el.dataset.bf]:el.dataset.bf==='days'?+el.value:el.value}:x);save();render();return}
 const c=el.dataset.c;if(!c)return;
 if(c==='date'){if(el.value){S.date=el.value;autoTA()}}
 else if(c==='day'){const d=+el.value;S.cls.days=el.checked?[...new Set([...S.cls.days,d])].sort():S.cls.days.filter(x=>x!==d)}
 else if(c!=='name')S.cfg[c]=el.type==='number'?+el.value:el.value;
 save();render();
});
document.addEventListener('focusout',()=>{if(needR){setTimeout(()=>{if(needR&&!document.activeElement?.matches?.('input,textarea,select')){needR=false;render()}},50)}});

// 성실도 통계용: 학생별 하루 결과를 구조화해서 저장 (주간·월간 집계용)
function stat(s){
 const r=calc(s),e=r.e,T=r.T,hw={},tests={};
 for(const[k,,nm]of HW(s))hw[k]={nm,g:e[k].g||'',t:tier(e[k].g)||''};
 for(const k of tracks(s)){
  const c=T[k],st=s[k],en=e[k],q=c.type==='score'?c.q(st,en):0,x=r.ab?null:res(c,en.v,q),o=r.out[k];
  tests[k]={lab:c.test(st),book:k==='wm'?st.b:null,lv:st.lv||null,i:st.i,n:k==='wm'?(st.n||2):1,v:en.v??'',q:q||null,
   pct:x&&!x.na&&!x.p&&c.type==='score'?x.pct:null,pass:x?(x.na?null:!!x.pass):null,P:!!x?.p,na:!!x?.na,nr:en.v==='N/A'?(en.nr||'미응시'):'',
   same:!!o.same,fail:!!o.fail,why:o.same?(o.why||''):'',f:o.f||0,cy:st.cy||0,
   rt:(st.rts||[]).map(ri=>{const rr=r.ab?null:res(c,en.rt?.[ri],c.type==='score'?c.qR(st,ri):0);return{k:String(ri),v:en.rt?.[ri]??'',pass:rr?!!rr.pass:null}})};
 }
 return{id:s.id,name:s.name,att:e.att,hw,tests,ex:r.ex.map(x=>x[0]),note:!!e.note,tm:!!tmOf(e)};
}
const clsKey=()=>{let h=0;for(const ch of S.cls.name)h=(h*31+ch.charCodeAt(0))>>>0;return h.toString(36)};
function dayRec(final){
 return JSON.parse(JSON.stringify({date:S.date,cls:S.cls.name,ta:S.ta?.name||'',sub:isSub(),final:!!final,at:new Date().toISOString(),
  items:S.students.map(s=>({name:s.name,text:finMsg(s)})),stats:S.students.map(stat)}));
}
async function saveDay(final){
 const rec=dayRec(final);
 if(local){S.logLocal=[rec,...(S.logLocal||[]).filter(x=>!(x.date===rec.date&&x.cls===rec.cls))].slice(0,60);return rec}
 if(db){try{await db.doc(`log/${S.date}_${clsKey()}`).set(rec)}catch(e){toast('기록 저장 실패')}logs=[rec,...logs.filter(x=>!(x.date===rec.date&&x.cls===rec.cls))]}
 return rec;
}
async function closeDay(){
 await saveDay(true);
 for(const s of S.students){const e0=S.en[s.id];if(e0&&e0.att!=='결석'){s.hwf??={};for(const[k]of HW(s)){const x=e0[k];if(!x?.g)continue;s.hwf[k]=hwMiss(x)?(s.hwf[k]||0)+1:0}}}
 for(const s of S.students){const n=S.en[s.id]?.rdN;if(n){delete s.rdb;if(n===RD)delete s.rdT;else s.rdT=n}else if(s.rdb&&rbk(s.rdb.b))s.rdb=rdAdv(s.rdb)}
 for(const s of S.students){const r=calc(s);for(const k of tracks(s)){const o=r.out[k];Object.assign(s[k],{i:o.i,rts:o.rts,f:o.f,cy:o.cy,rc:o.rc,why:o.same?o.why:''});if(k==='wm'){s.wm.n=o.n;s.wm.b=o.b}}}
 if(S.lesson.trim())S.lib=[{date:S.date,cls:S.cls.name,mat:S.mat,text:S.lesson},...(S.lib||[]).filter(x=>!(x.date===S.date&&x.cls===S.cls.name))].slice(0,80);
 {const cut=fd(new Date(Date.now()-30*864e5));S.mk=mkItems().map(({live,...x})=>x).filter(x=>!x.done||(x.when||x.from)>=cut).slice(0,200)}
 S.lesson='';S.mat='';S.kw='';S.tmsg='';S.hol=[];S.ta={name:''};S.date=nextDay(S.date);S.stage='input';S.taDone=false;S.handed={};S.ui={};S.gen={inc:{},rt:{},ans:S.gen?.ans||false,ansMode:S.gen?.ansMode,cover:S.gen?.cover,order:S.gen?.order||'student'};
 for(const s of S.students)S.en[s.id]=fresh();
 autoTA();
 toast('마감했어요. 다음 수업이 열렸어요');
}
async function loadLogs(){
 if(local||!db)return;
 try{const q=await db.collection('log').orderBy('date','desc').limit(300).get();logs=q.docs.map(d=>d.data());if(tab==='log')render()}catch(e){}
}
function startLocal(m){if(loaded&&!local&&S)return;local=true;loaded=true;bankLoaded=true;S=seed();render();toast(m)}

addEventListener('claude:export',ev=>{if(S)ev.detail.setRows('#main',S.students.map(s=>{const r=calc(s);return{'학생':s.name,'다음 테스트':r.tests.map(x=>x.t).join(' / '),'다음 과제':r.assign.map(x=>x.t).join(' / '),'예외':r.ex.map(x=>x[0]+': '+x[1]).join(' / ')}}))});

function subState(){
 if(local||!db)return;
 try{unsubState?.()}catch(e){}
 const path=statePath();
 unsubState=db.doc(path).onSnapshot(snap=>{
  if(local||path!==statePath())return;
  if(!snap.exists){if(snap.metadata?.fromCache)return;clearTimeout(timer);loaded=true;if(!S)render();return}
  clearTimeout(timer);loaded=true;
  if(snap.metadata?.hasPendingWrites)return;
  const d=CP(snap.data()),v=d.v||0;
  if(S&&v<=SYC.ver)return;
  SYC.ver=v;ver=v;
  if(!S){mig(d);S=d;SYC.base=clsData();render();syncEnts();if(tab==='log')loadLogs();return}
  const Rd={...d};for(const k of NOSYNC)delete Rd[k];
  const prevDate=S.date;applyCls(Rd);
  if(S.date!==prevDate){for(const x of S.students)S.en[x.id]=fresh()}
  syncEnts();rerender();
 },err=>{clearTimeout(timer);startLocal('저장소 오류로 미리보기 모드로 열었어요')});
}
async function switchCls(id){
 if(id===(CID||'main'))return;
 if(sv&&S){clearTimeout(sv);sv=0;await flush()}
 for(const st of Object.values(SYE)){try{st.un?.()}catch(e){}}SYE={};SYC={base:null,ver:0};CONF=[];
 CID=id;lsSet('pif.cls',id);S=null;ver=0;queued=null;DEMO=null;logs=[];loaded=false;render();subState();
}
$('clssel').addEventListener('change',e=>switchCls(e.target.value));
// ── 학생 명단 + 시간표 ──
// ── 자주 쓰는 문구 (일일리포트 11/6~12/18에서 모음) ──
const GRC=[{"t":"과거완료 시제 복습해봅시다!","cat":"c","k":["gb25","gs19"],"n":2,"src":"월금","id":"g000"},{"t":"수동태 복습해봅시다!","cat":"c","k":["gb25","gb27","gs21","gs25","gs26","gs27"],"n":6,"src":"월금","id":"g001"},{"t":"분사구문 복습해봅시다!","cat":"c","k":["gb25","gs21","gs27","gs29"],"n":4,"src":"월금","id":"g002"},{"t":"관계대명사 that 복습해봅시다!","cat":"c","k":["gb26"],"n":1,"src":"월금","id":"g003"},{"t":"It ~ that 강조구문 복습해봅시다!","cat":"c","k":["gb26","gs26","gs28"],"n":3,"src":"월금","id":"g004"},{"t":"부사절을 분사구문으로 바꾸는 방법 복습해보세요! 생략된 주어가 무엇인지 파악하면 분사구문의 형태를 유추할 수 있다는 점 기억해주세요^^","cat":"c","k":["gb26"],"n":4,"src":"화목","id":"g005"},{"t":"only 도치 구문 복습해봅시다!","cat":"c","k":["gb27"],"n":1,"src":"월금","id":"g006"},{"t":"도치 구문 복습해봅시다!","cat":"c","k":["gb27","gs25"],"n":3,"src":"월금","id":"g007"},{"t":"도치와 수일치, 병렬구조 다시 한번 복습해봅시다!","cat":"c","k":["gb27"],"n":1,"src":"월금","id":"g008"},{"t":"ONLY + 부사절이 문두에 올 때 주절의 주어와 조동사를 도치하는 방법을 배웠습니다. 수업 시간에 연습한 문장 꼭 복습해보세요!","cat":"c","k":["gb27"],"n":3,"src":"화목","id":"g009"},{"t":"현재완료 시제 복습해봅시다!","cat":"c","k":["gb28"],"n":1,"src":"월금","id":"g010"},{"t":"during과 while의 차이 복습해봅시다!","cat":"c","k":["gb28"],"n":1,"src":"월금","id":"g011"},{"t":"enter는 한국어로 전치사가 필요한 단어이지만 대표적인 타동사로 헷갈리지 않게 꼭 외워봅시다! 이외에도 marry, discuss 등이 있어요!","cat":"c","k":["gb28"],"n":3,"src":"화목","id":"g012"},{"t":"pp형태로 나온 분사구문을 다시 부사절로 바꿔보는 연습했어요! with+명사+분사 형태도 복습해봅시다!","cat":"c","k":["gb29"],"n":2,"src":"화목","id":"g013"},{"t":"find가 4형식, 5형식으로 쓰일 때 차이점에 대해 다시 복습해보세요! find가 5형식 동사로 쓰였을 때는 주로 가목적어 it이 온다는 거 기억해둡시다!","cat":"c","k":["gb30"],"n":1,"src":"화목","id":"g014"},{"t":"긴 수식어구가 나올 경우 주어를 찾아서 주어에 동사 수일치를 시키는 연습했습니다. 문장에서 주어 찾는 연습 꼭 복습합시다!","cat":"c","k":["gb31"],"n":2,"src":"화목","id":"g015"},{"t":"수동형 분사구문을 부사절로 바꾸는 연습을 했습니다. 접속사와 주어, 시제를 살려 문장을 다시 써 보는 과정을 한 번 더 복습해 보세요!","cat":"c","k":["gb32","gs25","gs26"],"n":6,"src":"화목","id":"g016"},{"t":"관계대명사와 관계부사의 차이점에 대해 학습했습니다! 자주 나오는 개념이니 꼭 암기합시다!","cat":"c","k":["gb33"],"n":1,"src":"화목","id":"g017"},{"t":"it은 대명사뿐 아니라 It ~ that 강조구문으로도 쓰인다는 점 기억해봅시다!","cat":"c","k":["gb34"],"n":1,"src":"화목","id":"g018"},{"t":"with+목적어+분사 형태에서 분사는 목적어에 맞춰야 한다는 점 복습해봅시다!","cat":"c","k":["gb36"],"n":1,"src":"화목","id":"g019"},{"t":"not only A but also B 도치 부분과 조동사가 앞에 나오는 부분, 선생님이 설명해준 내용 꼭 다시 복습해봅시다!","cat":"c","k":["gb36"],"n":1,"src":"화목","id":"g020"},{"t":"each of + 복수명사는 단수 취급하는 점 복습해봅시다!","cat":"c","k":["gb36"],"n":1,"src":"화목","id":"g021"},{"t":"분사구문의 능동/수동 형태에 대해 다시 복습해봅시다!","cat":"c","k":["gb37"],"n":2,"src":"화목","id":"g022"},{"t":"every + 단수명사는 단수 취급하는 점 헷갈리지 않게 꼭 암기해둡시다!","cat":"c","k":["gb37","gs23"],"n":3,"src":"화목","id":"g023"},{"t":"이성적 판단 형용사 + (should) + 동사원형 문법 포인트 복습해봅시다!","cat":"c","k":["gs19"],"n":1,"src":"월금","id":"g024"},{"t":"가정법 도치 구문 복습해봅시다!","cat":"c","k":["gs19"],"n":1,"src":"월금","id":"g025"},{"t":"stop + 동명사/to부정사 표현 복습해봅시다!","cat":"c","k":["gs19"],"n":1,"src":"월금","id":"g026"},{"t":"요구·명령·제안·주장 동사들은 자주 나오니 꼭 외워봅시다!","cat":"c","k":["gs19","gs20"],"n":6,"src":"화목","id":"g027"},{"t":"most of + whom의 형태 잘 기억해봅시다!","cat":"c","k":["gs20"],"n":1,"src":"화목","id":"g028"},{"t":"계속적 용법의 that 복습해봅시다!","cat":"c","k":["gs21"],"n":1,"src":"월금","id":"g029"},{"t":"전치사 + 관계대명사 복습해봅시다!","cat":"c","k":["gs21"],"n":1,"src":"월금","id":"g030"},{"t":"because와 because of 차이 복습해봅시다!","cat":"c","k":["gs21"],"n":1,"src":"월금","id":"g031"},{"t":"each of them과 each of which를 구분하는 문제를 풀었습니다. 접속사 없이 두 절이 이어질 때는 대명사가 아니라 관계대명사를 써야 한다는 점 꼭 복습해주세요^^","cat":"c","k":["gs21"],"n":6,"src":"화목","id":"g032"},{"t":"특히 수동태는 자주 나오는 개념이니 확실히 알아둡시다!","cat":"c","k":["gs21"],"n":1,"src":"화목","id":"g033"},{"t":"most of + 복수명사와 not A but B 모두 뒤에 오는 명사에 수일치 맞추는 거 꼭 기억해봅시다!","cat":"c","k":["gs22"],"n":4,"src":"화목","id":"g034"},{"t":"저번 시간에 배운 insist와 같은 개념으로 suggest가 나왔어요! 주요명제 동사들 다시 기억해보며 복습해봅시다!","cat":"c","k":["gs22"],"n":3,"src":"화목","id":"g035"},{"t":"사역동사 make, have, let는 목적격보어로 동사원형을 취하는 거 꼭 정리해둡시다!","cat":"c","k":["gs23"],"n":6,"src":"화목","id":"g036"},{"t":"부정어구 Little 문두 시 도치 주의!","cat":"c","k":["gs24"],"n":4,"src":"월금","id":"g037"},{"t":"선생님과 퀴즈로 정리해본 가정법 시제는 헷갈리기 쉬우니 확실하게 외워둡시다!","cat":"c","k":["gs24"],"n":3,"src":"화목","id":"g038"},{"t":"the number of와 a number of의 차이를 알아봤습니다! 언제 단수명사가 쓰이고, 복수명사가 쓰이는지 복습해봅시다!","cat":"c","k":["gs24"],"n":2,"src":"화목","id":"g039"},{"t":"one of the + 최상급 뒤에 복수명사가 나오는 거 잊지 말고 복습해봅시다!","cat":"c","k":["gs24"],"n":4,"src":"화목","id":"g040"},{"t":"가목적어 it 복습해봅시다!","cat":"c","k":["gs25"],"n":1,"src":"월금","id":"g041"},{"t":"병렬 구조 복습해봅시다!","cat":"c","k":["gs25"],"n":1,"src":"월금","id":"g042"},{"t":"관계대명사의 계속적 용법을 배웠습니다. which는 앞 절 전체를 선행사로 받을 수 있는 반면 what은 계속적 용법으로 쓸 수 없다는 점을 기억합시다!","cat":"c","k":["gs25"],"n":4,"src":"화목","id":"g043"},{"t":"keep은 목적어로 to부정사가 아닌 동명사를 취하는 것을 배웠습니다. 이외에도 enjoy, mind, avoid 등 동명사를 취하는 동사에 대해 학습해보세요!","cat":"c","k":["gs25"],"n":5,"src":"화목","id":"g044"},{"t":"목적어로 동명사를 취하는 동사들에 대해 학습해보세요!","cat":"c","k":["gs25"],"n":1,"src":"화목","id":"g045"},{"t":"지난 시간 목적어로 동명사를 취하는 동사들을 학습했습니다. have difficulty 뒤에도 동명사를 써야 한다는 점 외워둡시다!","cat":"c","k":["gs25","gs26"],"n":5,"src":"화목","id":"g046"},{"t":"Nor 도치 구문 복습해봅시다!","cat":"c","k":["gs26"],"n":1,"src":"월금","id":"g047"},{"t":"계속적 용법의 관계대명사 복습해봅시다!","cat":"c","k":["gs26","gs28"],"n":2,"src":"월금","id":"g048"},{"t":"관계대명사 what과 that 복습해봅시다!","cat":"c","k":["gs26"],"n":1,"src":"월금","id":"g049"},{"t":"관계대명사와 도치구문 복습해봅시다!","cat":"c","k":["gs26"],"n":1,"src":"월금","id":"g050"},{"t":"some of whom, most of which 등 부분관계사 복습해봅시다!","cat":"c","k":["gs26"],"n":2,"src":"월금","id":"g051"},{"t":"간접의문문 주어 복습해봅시다!","cat":"c","k":["gs27"],"n":1,"src":"월금","id":"g052"},{"t":"과거완료 진행 복습해봅시다!","cat":"c","k":["gs27"],"n":1,"src":"월금","id":"g053"},{"t":"자동사 consist 수동태 불가 주의!","cat":"c","k":["gs27"],"n":1,"src":"월금","id":"g054"},{"t":"의문사절이 주어 자리에 있을 경우 의문사+주어+동사 순인 점을 헷갈리지 않도록 복습해봅시다!","cat":"c","k":["gs27"],"n":3,"src":"화목","id":"g055"},{"t":"consist of는 타동사가 아닌 자동사로 수동태가 불가하다는 점 잊지 않도록 복습해봅시다!","cat":"c","k":["gs27","gs28"],"n":3,"src":"화목","id":"g056"},{"t":"neither A nor B는 B에 동사를 맞추는 점 헷갈리지 않도록 확실히 암기해둡시다!","cat":"c","k":["gs27"],"n":3,"src":"화목","id":"g057"},{"t":"타동사 복습해봅시다!","cat":"c","k":["gs28"],"n":1,"src":"월금","id":"g058"},{"t":"완료시제 복습해봅시다!","cat":"c","k":["gs28"],"n":1,"src":"월금","id":"g059"},{"t":"완료형 분사구문 보완했습니다.","cat":"c","k":["gs28"],"n":1,"src":"월금","id":"g060"},{"t":"자동사 vs 타동사 비교 보완했습니다.","cat":"c","k":["gs28"],"n":1,"src":"월금","id":"g061"},{"t":"자동사와 타동사 구분, 전치사와 접속사 구분하는 법 다시 복습해봅시다!","cat":"c","k":["gs28"],"n":4,"src":"화목","id":"g062"},{"t":"put off는 목적어를 동명사로 취하는 점 기억해봅시다!","cat":"c","k":["gs28"],"n":3,"src":"화목","id":"g063"},{"t":"유사관계대명사 복습해봅시다!","cat":"c","k":["gs29"],"n":1,"src":"월금","id":"g064"},{"t":"관계대명사 복습해봅시다!","cat":"c","k":["gs29"],"n":1,"src":"월금","id":"g065"},{"t":"관계대명사와 분사구문 복습해봅시다!","cat":"c","k":["gs29"],"n":1,"src":"월금","id":"g066"},{"t":"전반적인 문법 이해도가 향상되었으며, 분사구문 심화 개념에 대해서만 질문이 있었습니다.","cat":"c","k":["gs29"],"n":1,"src":"월금","id":"g067"},{"t":"spend + 시간 뒤에는 to부정사가 아닌 동명사가 나온다는 점 복습해봅시다!","cat":"c","k":["gs29"],"n":5,"src":"화목","id":"g068"},{"t":"불가산명사 앞에는 a great deal of가 나온다는 점 복습해봅시다!","cat":"c","k":["gs29"],"n":2,"src":"화목","id":"g069"},{"t":"result in과 result from의 차이 다시 복습해봅시다!","cat":"c","k":["gs30"],"n":4,"src":"화목","id":"g070"},{"t":"선생님이 해준 설명 기억하며 가목적어 it에 대해 다시 복습해봅시다!","cat":"c","k":["gs30"],"n":2,"src":"화목","id":"g071"},{"t":"선생님이 해준 설명 기억하며 전치사 뒤에는 관계대명사 that이 올 수 없다는 점 다시 복습해봅시다!","cat":"c","k":["gs30"],"n":2,"src":"화목","id":"g072"},{"t":"간접의문문 어순은 의문사+주어+동사인 점 복습해봅시다!","cat":"c","k":["gs31","gs32"],"n":5,"src":"화목","id":"g073"},{"t":"object to의 to는 전치사로 use가 아닌 using이 오는 점 까먹지 않게 복습해봅시다!","cat":"c","k":["gs31"],"n":3,"src":"화목","id":"g074"},{"t":"문법 개념 1등급입니다!","cat":"p","k":[],"n":1,"src":"월금","id":"g075"},{"t":"문법 매우 향상되었습니다.","cat":"p","k":[],"n":1,"src":"월금","id":"g076"},{"t":"전반적인 문법포인트에 대한 이해가 잘 자리잡혔습니다.","cat":"p","k":[],"n":1,"src":"월금","id":"g077"},{"t":"문법포인트에 대한 이해도가 매우 향상되고 있습니다.","cat":"p","k":[],"n":2,"src":"월금","id":"g078"},{"t":"문법포인트에 대한 이해가 향상되고 있습니다.","cat":"p","k":[],"n":1,"src":"월금","id":"g079"},{"t":"문법 이해도와 적용력이 꾸준히 향상되고 있습니다.","cat":"p","k":[],"n":2,"src":"월금","id":"g080"},{"t":"문법 이해도와 적용력이 조금씩 향상되고 있습니다.","cat":"p","k":[],"n":1,"src":"월금","id":"g081"},{"t":"문법 문항 풀이 능력이 안정적으로 상급 수준을 유지하고 있습니다.","cat":"p","k":[],"n":1,"src":"월금","id":"g082"},{"t":"전반적인 문법 이해도가 높으며, 일부 심화 개념 및 세부 사항에 대해서만 질문이 있었습니다.","cat":"p","k":[],"n":1,"src":"월금","id":"g083"},{"t":"과제 이해도가 높아졌습니다.","cat":"p","k":[],"n":1,"src":"월금","id":"g084"},{"t":"공부하지 않은 상태에서 풀었는데도 무엇이 틀렸는지 잘 파악했어요!","cat":"p","k":[],"n":1,"src":"화목","id":"g085"},{"t":"선생님과 모든 문제 같이 풀어봤습니다! 까먹지 않게 다시 복습해봅시다!","cat":"h","k":[],"n":3,"src":"화목","id":"g086"},{"t":"선생님과 풀지 않아도 한 문제 한 문제 꼼꼼히 오답해야 합니다! 다음 시간에도 같이 풀어봅시다^^","cat":"h","k":[],"n":2,"src":"화목","id":"g087"},{"t":"오늘 선생님과 풀어본 문제들 전부 복습해보세요! 다음 시간에는 과제용으로 먼저 공부한 후 풀어봅시다^^","cat":"h","k":[],"n":1,"src":"화목","id":"g088"},{"t":"오늘 스스로 풀어본 문제들 답지 참고하여 전부 복습해보세요! 다음 시간에는 과제용으로 먼저 공부한 후 풀어봅시다^^","cat":"h","k":[],"n":3,"src":"화목","id":"g089"},{"t":"과제용으로 나눠준 프린트물 꼼꼼히 공부해와서 테스트 시간에 빠르게 풀 수 있도록 합시다!","cat":"h","k":[],"n":3,"src":"화목","id":"g090"},{"t":"과제용 꼼꼼히 풀어와 수업시간 내 모든 문제 풀 수 있도록 합시다!","cat":"h","k":[],"n":2,"src":"화목","id":"g091"},{"t":"수업 시간 내에 풀 수 있도록 과제용 더 꼼꼼히 공부해옵시다!","cat":"h","k":[],"n":2,"src":"화목","id":"g092"},{"t":"혼자서 풀 수 있도록 과제용 꼼꼼히 풀어옵시다!","cat":"h","k":[],"n":1,"src":"화목","id":"g093"},{"t":"과제로 나눠준 프린트물도 꼼꼼히 공부해옵시다!","cat":"h","k":[],"n":1,"src":"화목","id":"g094"},{"t":"다음 시간에는 과제용 꼭 풀고 테스트 봅시다!","cat":"h","k":[],"n":1,"src":"화목","id":"g095"},{"t":"다음 시간에는 시간 내에 풀 수 있도록 더 꼼꼼히 공부해옵시다!","cat":"h","k":[],"n":1,"src":"화목","id":"g096"},{"t":"과제 꼼꼼히 풀어서 수업시간에 시간 내에 풀어봅시다! 오늘 선생님이 해준 설명 잊지 않게 복습해보세요!","cat":"h","k":[],"n":1,"src":"화목","id":"g097"},{"t":"과제 꼼꼼히 공부해오기로 약속했습니다! 다음 시간에도 모든 문제 같이 리뷰해봅시다!","cat":"h","k":[],"n":1,"src":"화목","id":"g098"},{"t":"수업시간에 못 끝낸 테스트는 다음 시간에 과제로 꼭 제출하도록 합시다!","cat":"h","k":[],"n":1,"src":"화목","id":"g099"},{"t":"오답 만들기와 문법포인트에 대한 학습이 미흡합니다.","cat":"w","k":[],"n":1,"src":"월금","id":"g100"},{"t":"원포인트 레슨으로 보완해나가고 있습니다.","cat":"w","k":[],"n":2,"src":"월금","id":"g101"},{"t":"문법 점수가 안정적인 수준에 도달할 때까지 수업 후 원포인트 레슨을 통해 부족한 개념들을 하나씩 점검하고 보완해 나가도록 하겠습니다.","cat":"w","k":[],"n":1,"src":"월금","id":"g102"},{"t":"학원에서 보완 완료했습니다.","cat":"w","k":[],"n":1,"src":"월금","id":"g103"},{"t":"시간 부족으로 다 풀지 못했습니다.","cat":"w","k":[],"n":1,"src":"월금","id":"g104"}];
const GRC_WM=[{"id":"w00","tr":"wm","cat":"h","t":"틀린 단어는 어휘정리 노트에 잘 정리해오세요 :)","n":18,"src":"화목","k":[]},{"id":"w01","tr":"wm","cat":"w","t":"틀린 단어들 review 완료했습니다.","n":2,"src":"월금·화목","k":[]},{"id":"w02","tr":"wm","cat":"w","t":"테스트 후 틀린 단어들에 대해 review를 진행했습니다.","n":5,"src":"월금","k":[]},{"id":"w03","tr":"wm","cat":"w","t":"어휘 학습량이 미흡하여 다음 시간 재시험 예정이며, 이후 보강 수업으로 어휘정리까지 완료할 예정입니다^^","n":2,"src":"월금","k":[]},{"id":"w04","tr":"wm","cat":"w","t":"수업 후 구두테스트 통과 후 하원했습니다.","n":1,"src":"월금","k":[]},{"id":"w05","tr":"wm","cat":"w","t":"최근 단어 시험에서 PASS 기준 이하의 점수가 자주 나와, 다음 시간에도 PASS가 안 될 경우 시험 후 틀린 단어들을 살펴보는 시간을 가질 예정입니다. 단어 TEST 꼭 통과할 수 있도록 해봅시다!","n":1,"src":"월금","k":[]},{"id":"w06","tr":"wm","cat":"n","t":"내신 종료 후 첫 수업 / 다음 시간부터 정상적으로 시험 진행 예정입니다","n":4,"src":"월금","k":[]},{"id":"w07","tr":"wm","cat":"n","t":"내신 시작으로 테스트 착오가 있었습니다.","n":5,"src":"월금","k":[]},{"id":"w08","tr":"wm","cat":"n","t":"시험 후 첫 등원 / 단어 review 완료","n":2,"src":"월금·화목","k":[]},{"id":"w09","tr":"wm","cat":"n","t":"다음 시간에 두 Day를 함께 보기로 했습니다!","n":1,"src":"화목","k":[]}];
const GRCAT={c:'개념 (회차별)',p:'칭찬·향상',h:'태도·과제',w:'부진·보완',n:'상황·N/A'};
const GRC_HW=[{"id":"r00","tr":"rd","cat":"p","t":"지문 분석 꼼꼼히 잘했어요!","n":5,"src":"","k":[]},{"id":"r01","tr":"rd","cat":"p","t":"정답 근거 꼼꼼하게 잘 정리했어요!","n":5,"src":"","k":[]},{"id":"r02","tr":"rd","cat":"p","t":"정답 근거 표시, s+v 분석, 내용 요약 모두 잘했어요.","n":1,"src":"","k":[]},{"id":"r03","tr":"rd","cat":"p","t":"오답분석까지 꼼꼼히 잘해왔어요!","n":6,"src":"","k":[]},{"id":"r04","tr":"rd","cat":"p","t":"오답문제의 정답 근거를 본문에서 잘 찾아서 정리했어요!","n":4,"src":"","k":[]},{"id":"r05","tr":"rd","cat":"p","t":"어휘정리와 오답문제 분석 모두 잘했어요!","n":3,"src":"","k":[]},{"id":"r06","tr":"rd","cat":"p","t":"틀린 이유 정리하는 습관 아주 좋아요!","n":1,"src":"","k":[]},{"id":"r07","tr":"rd","cat":"p","t":"모든 문제 꼼꼼히 잘 분석했어요!","n":3,"src":"","k":[]},{"id":"r08","tr":"rd","cat":"p","t":"까다로웠던 문장들 위주로 꼼꼼히 잘 분석했어요!","n":1,"src":"","k":[]},{"id":"r09","tr":"rd","cat":"p","t":"해설지와 꼼꼼히 비교했어요!","n":1,"src":"","k":[]},{"id":"r10","tr":"rd","cat":"p","t":"책 한 권 끝내느라 수고했어요!","n":2,"src":"","k":[]},{"id":"r11","tr":"rd","cat":"p","t":"다음 파트도 다 맞을 수 있도록 꼼꼼히 풀어옵시다!","n":4,"src":"","k":[]},{"id":"r12","tr":"rd","cat":"h","t":"정답 근거도 간단히 표시해봅시다!","n":20,"src":"","k":[]},{"id":"r13","tr":"rd","cat":"h","t":"문제풀이 과정도 보여주면 더 좋을 것 같아요!","n":10,"src":"","k":[]},{"id":"r14","tr":"rd","cat":"h","t":"어휘정리한 단어들은 본문에 표시해주세요!","n":15,"src":"","k":[]},{"id":"r15","tr":"rd","cat":"h","t":"틀린 문제는 왜 틀렸는지 본문에서 근거를 찾아 정리합시다!","n":10,"src":"","k":[]},{"id":"r16","tr":"rd","cat":"h","t":"틀린 문제는 다시 풀어봅시다!","n":5,"src":"","k":[]},{"id":"r17","tr":"rd","cat":"h","t":"해설지와 본인 해석을 비교해봅시다!","n":5,"src":"","k":[]},{"id":"r18","tr":"rd","cat":"h","t":"채점까지 꼭 해옵시다!","n":6,"src":"","k":[]},{"id":"r19","tr":"rd","cat":"h","t":"정답 근거 표시 등 공부 흔적이 필요해요!","n":5,"src":"","k":[]},{"id":"r20","tr":"rd","cat":"h","t":"Voca Review도 풀어오세요!","n":4,"src":"","k":[]},{"id":"r21","tr":"rd","cat":"h","t":"주요 문장 s+v 분석도 진행해봅시다!","n":2,"src":"","k":[]},{"id":"r22","tr":"rd","cat":"h","t":"까다로웠던 문제는 해설지 참고하여 다시 정리해봅시다!","n":2,"src":"","k":[]},{"id":"r23","tr":"rd","cat":"h","t":"선생님이 표시한 내용 참고해서 다음 오답할 때 정리해봅시다!","n":6,"src":"","k":[]},{"id":"r24","tr":"rd","cat":"h","t":"내용일치처럼 쉬운 문제는 실수하지 않도록 주의합시다!","n":2,"src":"","k":[]},{"id":"r25","tr":"rd","cat":"h","t":"자주 틀리는 유형은 왜 틀렸는지 정리해서 다음 문제 풀 때 주의합시다!","n":2,"src":"","k":[]},{"id":"r26","tr":"rd","cat":"n","t":"미제출, 다음 시간에는 꼭 제출해주세요!","n":2,"src":"","k":[]},{"id":"r27","tr":"rd","cat":"n","t":"미제출, 다음 시간에 교재 구매해서 풀어봅시다!","n":1,"src":"","k":[]},{"id":"r28","tr":"rd","cat":"n","t":"내신 종료 후 과제 미숙지로 인한 미수행 / 다음 시간부터 과제 정상적으로 완료해옵시다","n":2,"src":"","k":[]},{"id":"r29","tr":"rd","cat":"n","t":"남은 문제는 다음 시간에 꼭 풀어옵시다!","n":1,"src":"","k":[]},{"id":"v00","tr":"vc","cat":"p","t":"단어와 예문 모두 좋아요!","n":25,"src":"","k":[]},{"id":"v01","tr":"vc","cat":"p","t":"자주 쓰이는 단어들로 잘 정리했어요!","n":18,"src":"","k":[]},{"id":"v02","tr":"vc","cat":"p","t":"좋은 단어들로 잘 정리했어요!","n":6,"src":"","k":[]},{"id":"v03","tr":"vc","cat":"p","t":"본문 내 주요 단어들로 잘 정리해왔어요!","n":5,"src":"","k":[]},{"id":"v04","tr":"vc","cat":"p","t":"난도가 있는 단어들을 잘 골랐습니다.","n":2,"src":"","k":[]},{"id":"v05","tr":"vc","cat":"p","t":"예문을 적절하게 잘 찾았어요!","n":2,"src":"","k":[]},{"id":"v06","tr":"vc","cat":"p","t":"단어와 영영풀이 잘 찾았어요!","n":1,"src":"","k":[]},{"id":"v07","tr":"vc","cat":"p","t":"원형으로 정리한 모습 좋습니다!","n":1,"src":"","k":[]},{"id":"v08","tr":"vc","cat":"h","t":"간단한 단어는 지양합시다!","n":8,"src":"","k":[]},{"id":"v09","tr":"vc","cat":"h","t":"본문에 뜻이 표기된 단어는 어휘정리에서 지양해주세요!","n":10,"src":"","k":[]},{"id":"v10","tr":"vc","cat":"h","t":"단어는 원형으로 찾아 정리합시다!","n":4,"src":"","k":[]},{"id":"v11","tr":"vc","cat":"h","t":"단어 개수를 맞춰주세요!","n":7,"src":"","k":[]},{"id":"v12","tr":"vc","cat":"h","t":"더 자주 쓰이는 단어들로 정리해봅시다!","n":4,"src":"","k":[]},{"id":"v13","tr":"vc","cat":"h","t":"동사와 형용사 위주로 찾아봅시다!","n":3,"src":"","k":[]},{"id":"v14","tr":"vc","cat":"h","t":"더 길고 어려운 예문으로 찾아봅시다!","n":6,"src":"","k":[]},{"id":"v15","tr":"vc","cat":"h","t":"예문은 스스로 만들기보다 검색해서 새로운 표현과 함께 정리해봅시다!","n":2,"src":"","k":[]},{"id":"v16","tr":"vc","cat":"h","t":"예문과 단어 뜻 매칭을 확인합시다!","n":3,"src":"","k":[]},{"id":"v17","tr":"vc","cat":"h","t":"영영풀이를 다시 확인해봅시다!","n":3,"src":"","k":[]},{"id":"v18","tr":"vc","cat":"h","t":"접두사·어근으로 쪼개서 단어 의미를 유추해봅시다!","n":5,"src":"","k":[]},{"id":"v19","tr":"vc","cat":"h","t":"어휘정리한 단어들은 꼭 외워봅시다!","n":4,"src":"","k":[]},{"id":"v20","tr":"vc","cat":"h","t":"지명·전문용어처럼 자주 안 나오는 단어는 지양합시다!","n":3,"src":"","k":[]},{"id":"v21","tr":"vc","cat":"w","t":"미흡한 부분은 학원에서 보완 완료했습니다.","n":3,"src":"","k":[]},{"id":"v22","tr":"vc","cat":"w","t":"미충족 단어는 수업 후 완성했습니다.","n":2,"src":"","k":[]},{"id":"v23","tr":"vc","cat":"n","t":"미제출, 다음 시간에는 꼭 해옵시다!","n":5,"src":"","k":[]},{"id":"v24","tr":"vc","cat":"n","t":"미지참, 사진 찍어서 보내주기로 했습니다.","n":1,"src":"","k":[]},{"id":"v25","tr":"vc","cat":"n","t":"미지참, 다음 시간에 같이 검사하기로 했습니다!","n":1,"src":"","k":[]},{"id":"v26","tr":"vc","cat":"n","t":"시험 후 첫 등원, 시험 보느라 고생했어요! 다음 시간부터 잘 수행해봅시다!","n":2,"src":"","k":[]},{"id":"v27","tr":"vc","cat":"n","t":"과제 설명을 다시 해주었으니 다음 시간부터 수행해봅시다!","n":2,"src":"","k":[]},{"id":"v28","tr":"vc","cat":"n","t":"교재가 늦게 배송되어 시간이 없었다고 합니다. 다음 시간에는 해옵시다!","n":1,"src":"","k":[]},{"id":"f00","tr":"fb","cat":"p","t":"잘해왔어요!","n":2,"src":"","k":[]},{"id":"f01","tr":"fb","cat":"p","t":"과제 완성도가 높아지고 있습니다.","n":4,"src":"","k":[]},{"id":"f02","tr":"fb","cat":"p","t":"이렇게만 꾸준하게 해나가세요!","n":3,"src":"","k":[]},{"id":"f03","tr":"fb","cat":"p","t":"독해 과제의 완성도가 꾸준히 향상되고 있습니다.","n":2,"src":"","k":[]},{"id":"f04","tr":"fb","cat":"p","t":"학습 이해도와 완성도가 높아지고 있습니다.","n":1,"src":"","k":[]},{"id":"f05","tr":"fb","cat":"p","t":"훌륭합니다!","n":1,"src":"","k":[]},{"id":"f06","tr":"fb","cat":"h","t":"기본 감각은 매우 좋습니다. 실력이 늘수록 꼼꼼한 학습이 중요합니다.","n":1,"src":"","k":[]},{"id":"f07","tr":"fb","cat":"h","t":"현재의 좋은 흐름을 유지하면서 어휘 학습에도 조금 더 신경 써 주세요.","n":2,"src":"","k":[]},{"id":"f08","tr":"fb","cat":"h","t":"과제 완성도가 안정적인 수준에 도달할 때까지 꼼꼼하게 피드백하겠습니다.","n":1,"src":"","k":[]}];
const GRVER=2,GRNEW={2:GRC_HW.map(x=>x.id)};
const GRDEF=()=>[...GRC.filter(x=>x.cat==='c'||x.n>=2),...GRC_WM,...GRC_HW].map(x=>x.id);
const GRTR={gr:'문법 리뷰테스트',wm:'워드마스터',rd:'자기주도독해',vc:'어휘정리',fb:'조교 피드백'};
const HWK=['rd','vc','vh'];
let GRSEL=null,GRADD=[],GRDEL=[],GRO=null,GRGL={};
const grAll=()=>[...GRC,...GRC_WM,...GRC_HW,...GRADD].filter(x=>!GRDEL.includes(x.id));const trOf=x=>x.tr||'gr';
const grKeyLab=k=>(k.startsWith('gb')?'기본 ':'실력 ')+k.slice(2)+'회';
async function loadGrc(){if(!db||local){GRSEL=GRSEL||GRDEF();return}try{const d=await db.doc('cfg/grcom').get();const x=d.exists?d.data():{};GRSEL=Array.isArray(x.sel)?x.sel:GRDEF();for(let v=(x.ver||1)+1;v<=GRVER;v++)GRSEL=[...new Set([...GRSEL,...(GRNEW[v]||[])])];GRADD=x.add||[];GRDEL=x.del||[];GRGL=x.gl&&typeof x.gl==='object'?x.gl:{}}catch(e){GRSEL=GRDEF()}render()}
function saveGrc(){const c=$('grccnt');if(c)c.textContent=GRSEL.length;if(!db||local)return;db.doc('cfg/grcom').set({sel:GRSEL,add:GRADD,del:GRDEL,gl:GRGL,ver:GRVER,at:new Date().toISOString()}).catch(()=>toast('문구 저장 실패'))}
const GRADDC=k=>k==='wm'?[['w','재시·보완'],['h','학습 안내'],['n','상황·N/A']]:HWK.includes(k)?[['p','칭찬'],['h','보완 요청'],['w','학원 보완'],['n','상황·N/A']]:k==='fb'?[['p','칭찬·격려'],['h','당부·보완']]:[['p','칭찬·향상'],['h','태도·과제'],['w','부진·보완']];
// 문구 삭제(한 번 더 확인) · 추가 — 설정과 조교 입력 양쪽에서 같이 씀
function grDelBtn(id,dis){
 return S.ui?.grdc===id?`<span class="gcf">삭제할까요? <button class="btn r xs" data-a="grdel2" data-v="${h(id)}"${dis}>삭제</button><button class="btn s xs" data-a="grdelc"${dis}>취소</button></span>`:`<button class="btn s xs" data-a="grdel" data-v="${h(id)}"${dis}>삭제</button>`;
}
function grAddForm(pre,k,key,dis){
 const opts=[...(k==='gr'&&key?[['c',`이 회차 (${grKeyLab(key)})`]]:[]),...GRADDC(k)];
 return`<div class="row gadd"><select id="${pre}-c" aria-label="분류"${dis}>${opts.map(([v,t])=>`<option value="${v}">${h(t)}</option>`).join('')}</select><input type="text" id="${pre}-t" placeholder="자주 쓰는 문구 추가"${dis}><button class="btn s" data-a="gradd" data-v="${pre}" data-k="${k}" data-g="${h(key||'')}"${dis}>추가</button></div>`;
}
function grChips(s,e,dis,k='gr'){
 const en=e[k];if(GRSEL==null||!en)return'';
 const hw=HWK.includes(k),val=hw?en.g:en.v,na=val==='N/A',key=k==='gr'?s.gr.lv+s.gr.i:'',sel=grAll().filter(x=>GRSEL.includes(x.id)&&trOf(x)===k);
 const gt=GTR(k),tr=hw?tier(val):'',ordc=hw&&val&&tr!=='A'&&val!=='P'?['h','w','p','n']:['p','h','w','n'];
 const L=gt?[...sel.filter(x=>x.cat==='c'&&x.k.includes(key)),...sel.filter(x=>x.cat!=='c')]:na?sel.filter(x=>x.cat==='n'):[...sel.filter(x=>x.cat==='c'&&x.k.includes(key)),...ordc.flatMap(c=>sel.filter(x=>x.cat===c))];
 const cur=na?(hw?en.c:en.nr):val==='P'?en.pr:en.c,gid=s.id+k,edit=S.ui?.gre?.[gid];
 const btn=x=>`<button class="chip${cur===x.t?' on':''}${x.cat==='c'?' cc':tone(x,k)}" data-a="grc" data-s="${s.id}" data-k="${k}" data-v="${h(x.id)}"${dis}>${x.cat==='c'?'<small class="ctag">이 회차</small> ':''}${h(x.t)}</button>`;
 const open=GRO===gid;
 const tools=dis?'':`<div class="gtools"><button class="btn s xs" data-a="gre" data-v="${gid}">${edit?'편집 끝내기':'문구 편집'}</button></div>`;
 const glBox=x=>gt&&x.cat!=='c'?`<span class="glk">${GLV.map(g=>`<button class="gk${glOf(x).includes(g)?' on':''}" data-a="grg" data-v="${h(x.id)}" data-g="${g}"${dis}>${g}</button>`).join('')}</span>`:'';
 let body;
 if(edit)body=`${gt?'<p class="note" style="margin:6px 0 0">문구마다 보여 줄 등급을 고르세요. 여러 개 골라도 돼요.</p>':''}<ul class="gel">${L.map(x=>`<li><span>${h(x.t)}${x.cat==='c'?` <small class="note">${h(grKeyLab(key))}</small>`:''}</span><span class="gelr">${glBox(x)}${grDelBtn(x.id,dis)}</span></li>`).join('')||'<li class="note">문구가 없어요.</li>'}</ul>${grAddForm('ga-'+gid,k,key,dis)}`;
 else if(!L.length)body='<p class="note" style="margin:6px 0">아래 \'문구 편집\'에서 추가할 수 있어요.</p>';
 else if(gt){
  // 등급별로 묶어서: 지금 등급을 맨 위에, 나머지 등급은 그 아래
  const now=val==='P'?'PASS':na?'N/A':tr||'',cc=L.filter(x=>x.cat==='c'),rest=L.filter(x=>x.cat!=='c');
  // 문구는 한 번씩만: 지금 등급 묶음에 먼저, 나머지는 처음 맞는 등급 묶음에
  const seen=new Set(),grp=g=>rest.filter(x=>!seen.has(x.id)&&glOf(x).includes(g)).map(x=>(seen.add(x.id),x));
  const sec=(g,M,cls='')=>M.length?`<div class="ggr${cls}"><div class="ggh"><span class="gb">${g}</span>${cls?' 지금 등급':''}</div><div class="chips grcs">${M.map(btn).join('')}</div></div>`:'';
  const top=now?sec(now,grp(now),' now'):'';
  let others=GLV.filter(g=>g!==now).map(g=>sec(g,grp(g))).join('');const none=rest.filter(x=>!seen.has(x.id));if(none.length)others+=sec('기타',none);
  body=(cc.length?`<div class="chips grcs">${cc.map(btn).join('')}</div>`:'')+top+(now&&others?`<details class="ggo"><summary>다른 등급 문구 보기</summary>${others}</details>`:others);
 }else body=`<div class="chips grcs">${L.map(btn).join('')}</div>`;
 return`<details class="nbd grd" data-gro="${gid}"${open?' open':''}><summary><span>자주 쓰는 문구 ${L.length}개</span><span class="cap"></span></summary>${body}${tools}</details>`;
}
// 등급별 문구: 문법·과제(독해·어휘정리)는 A~F·PASS·N/A로 묶음. 문구마다 여러 등급 선택 가능 (원장 12/22)
const GLV=['A','B','C','D','F','PASS','N/A'];
const GTR=k=>k==='gr'||k==='rd'||k==='vc';
// 문구 테두리: 잘했을 때(칭찬) 초록·파랑, 못했을 때(보완·부진) 붉은색 (원장 12/22)
const tone=(x,k)=>{if(GTR(k)){const g=glOf(x),gd=g.some(y=>y==='A'||y==='PASS'),bd=g.some(y=>y==='C'||y==='D'||y==='F');if(gd&&!bd)return' gd';if(bd&&!gd)return' bd';if(g.includes('B')&&!bd)return' gd'}return x.cat==='p'?' gd':x.cat==='h'||x.cat==='w'?' bd':''};
const GLDEF={p:['A','PASS'],h:['B','C','D'],w:['D','F'],n:['N/A']};
const glOf=x=>GRGL[x.id]||x.gl||GLDEF[x.cat]||[];
function grcSet(){
 if(GRSEL==null){loadGrc();return`<section class="card"><b>자주 쓰는 문구</b><p class="note">불러오는 중…</p></section>`}
 const f=S.ui?.grf||'all',q=(S.ui?.grq||'').trim(),tr=S.ui?.grt||'gr';
 let L=grAll().filter(x=>trOf(x)===tr&&(f==='all'||x.cat===f||(f==='sel'&&GRSEL.includes(x.id)))&&(!q||x.t.includes(q)||x.k.some(k=>grKeyLab(k).includes(q))));
 const ord={c:0,p:1,h:2,w:3,n:4},kk=x=>x.k[0]?(x.k[0].startsWith('gb')?0:1)*100+ +x.k[0].slice(2):999;
 L.sort((a,b)=>ord[a.cat]-ord[b.cat]||kk(a)-kk(b)||b.n-a.n);
 const row=x=>`<div class="gci"><label><input type="checkbox" data-grc="${h(x.id)}"${GRSEL.includes(x.id)?' checked':''}><span class="gct">${h(x.t)}<small>${x.k.length?x.k.map(grKeyLab).join(' · ')+' · ':''}${x.src?h(x.src)+' · ':''}${x.u?'직접 추가':x.n+'번 사용'}</small></span></label>${grDelBtn(x.id,'')}</div>`;
 let body='';
 for(const c of['c','p','h','w','n']){const M=L.filter(x=>x.cat===c);if(M.length)body+=`<div class="gch">${GRCAT[c]} <span class="note">${M.length}</span></div>`+M.map(row).join('')}
 const nDel=[...GRC,...GRC_WM,...GRC_HW].filter(x=>GRDEL.includes(x.id)&&trOf(x)===tr).length;
 const cats=[['all','전체'],['sel','고른 것'],['c','개념'],['p','칭찬'],['h','태도·과제'],['w','부진'],['n','상황']].filter(([v])=>v==='all'||v==='sel'||grAll().some(x=>trOf(x)===tr&&x.cat===v));
 return`<section class="card" id="grcset"><div class="top"><div><b>자주 쓰는 문구</b><div class="note">월금·화목반 일일리포트(11/6~12/18)에서 모은 문구로 시작했어요. 체크한 문구가 조교 입력의 워드마스터·문법·과제·조교 피드백 칸에 버튼으로 나와요. 문법 개념 문구는 그 회차를 볼 때만 떠요. 조교 입력 칸의 '문구 편집'에서도 바로 추가·삭제할 수 있어요.</div></div><span class="cnt">선택 <b id="grccnt">${GRSEL.length}</b></span></div>
 <div class="seg" style="margin:10px 0 6px">${Object.entries(GRTR).map(([v,t])=>`<button class="${tr===v?'on':''}" data-a="grt" data-v="${v}">${t}</button>`).join('')}</div>
 <div class="seg" style="margin:0 0 8px;flex-wrap:wrap">${cats.map(([v,t])=>`<button class="${f===v?'on':''}" data-a="grf" data-v="${v}">${t}</button>`).join('')}</div>
 ${grAddForm('gs',tr,'','')}
 <input type="search" id="grq" data-grq="1" value="${h(S.ui?.grq||'')}" placeholder="문구나 회차로 찾기 (예: 동명사, 실력 31회)" style="width:100%;margin-top:8px">
 <div class="gcl">${body||'<p class="note">맞는 문구가 없어요.</p>'}</div>
 <div class="bar" style="margin-top:8px">${GRSEL.length?`<button class="btn s" data-a="grcnone">선택 모두 해제</button>`:''}${nDel?`<button class="btn s" data-a="grundel" data-v="${tr}">삭제한 문구 ${nDel}개 되살리기</button>`:''}</div></section>`;
}
const TTROWS=[{k:'e',time:['16:30','19:30'],wed:'보강 수업 및\n개별 클리닉'},{k:'l',time:['19:00','22:00'],wed:'어법·어휘\n클리닉'}];
const TTLV={A:'파운데이션',B:'인터(심화)',P:'예비고1 프라임'};
const TTDEF={'mf-fd':['A-1','e'],'tt-fd':['A-2','e'],'tt-it':['B-2','e'],'mf-it':['B-1','l'],'mf-pr':['P-1','l'],'tt-pr':['P-2','l']};
const slotOf=c=>c.slot||TTDEF[c.id]?.[0]||'',tOf=c=>c.t||TTDEF[c.id]?.[1]||'';
const TTPL={'A-1':'본관','B-1':'본관','P-1':'2관','A-2':'본관','B-2':'본관','P-2':'2관'};
const placeOf=c=>window.PIF_TT?.[c.id]?.place||c.place||TTPL[slotOf(c)]||'';
const TEL={};let TELED=false; // 명단 창 전화번호 수정 모드 (원장 12/30)
const loadTel=async id=>{if(!db||local||!id||id==='main')return;try{const sn=await db.doc('tel/'+id).get();TEL[id]=sn.exists?sn.data():{list:[]}}catch(e){TEL[id]={list:[]}}if($('roster')?.open&&(CID||'main')===id)drawRoster(true)};
const telA=t=>{const d=String(t||'').replace(/[^0-9]/g,'');return d.length>=9?`<a class="tel" href="tel:${d}">${h(t)}</a>`:`<span class="note">없음</span>`};
function drawRoster(noFetch){
 const dlg=$('roster');if(!dlg)return;
 const cur=CID||'main',L=CLASSES;
 if(!noFetch&&!TEL[cur])loadTel(cur);
 const cell=(row,day)=>{
  if(day===3)return`<div class="tc wed">${h(row.wed).replace(/\n/g,'<br>')}</div>`;
  const C=L.filter(c=>tOf(c)===row.k&&(c.days||[]).includes(day)).sort((a,b)=>slotOf(a).localeCompare(slotOf(b)));
  if(!C.length)return`<div class="tc wed empty"></div>`;
  return`<div class="tcs">${C.map(c=>{const sl=slotOf(c),lv=TTLV[sl[0]]||'';return`<button type="button" class="tc s${sl.replace('-','')}${c.id===cur?' on':''}" data-rcls="${h(c.id)}" aria-pressed="${c.id===cur}"><b>${h(sl)}</b><span>${h(lv).replace('(','<wbr>(').replace(' ','<br>')}</span><small class="cn">${c.n??'?'}명</small>${placeOf(c)?`<small class="pl ${placeOf(c)==='2관'?'p2':'p1'}">${h(placeOf(c))}</small>`:''}</button>`}).join('')}</div>`};
 const tt=`<div class="tt" role="group" aria-label="중등부 정규수업 시간표"><div class="th first">시간</div>${['월','화','수','목','금'].map(d=>`<div class="th">${d}</div>`).join('')}${TTROWS.map(r=>`<div class="tm">${r.time[0]}<br>~<br>${r.time[1]}</div>${[1,2,3,4,5].map(d=>cell(r,d)).join('')}`).join('')}</div><p class="note" style="margin:8px 0 0">파운데이션 | 중학 문법과 어휘 기초 · 인터(심화) | 심화 어법과 긴 지문 독해 · 칸을 누르면 그 반으로 바뀌어요.</p>`;
 const st=S?.students||[],T=TEL[cur],tl=n=>(T?.list||[]).find(x=>x.name===n)||{};
 const list=S?`<div class="rhead"><b>${h((L.find(c=>c.id===cur)||{}).name||S.cls?.name||'')}</b>${(()=>{const c=L.find(c=>c.id===cur);const p=c&&placeOf(c);return p?`<small class="pl ${p==='2관'?'p2':'p1'}">${h(p)}</small>`:''})()}<span class="note">학생 ${st.length}명${T?.from?` · 연락처: ${h(T.from)}`:(cur!=='main'&&!T?' · 연락처 불러오는 중…':'')}</span></div><ol class="rl">${st.map((x,i)=>{const t=tl(x.name);return`<li style="--sc:${col(i)}"><div class="rn"><span class="ri">${i+1}</span><b>${h(x.name)}</b>${x.sch?`<span class="note">${h(x.sch)}</span>`:''}</div>${TELED?`<div class="rt"><span><em>학생</em><input type="tel" class="tin" data-tn="${h(x.name)}" data-tf="tel" value="${h(t.tel||x.tel||'')}" placeholder="010-0000-0000"></span><span><em>학부모</em><input type="tel" class="tin" data-tn="${h(x.name)}" data-tf="ptel" value="${h(t.ptel||x.ptel||'')}" placeholder="010-0000-0000"></span></div>`:`<div class="rt"><span><em>학생</em>${telA(t.tel||x.tel)}</span><span><em>학부모</em>${telA(t.ptel||x.ptel)}</span></div>`}</li>`}).join('')}</ol>
 <div class="bar" style="margin:10px 0 0">${TELED?`<button type="button" class="btn r" id="telok">최종 확인</button><button type="button" class="btn s" id="telno">취소</button><span class="note">'최종 확인'을 눌러야 저장돼요</span>`:`<button type="button" class="btn s" id="teled">✎ 전화번호 수정</button>`}</div>`:'<p class="note">불러오는 중…</p>';
 $('rbody').innerHTML=tt+list;
}
// 자주 쓰는 문구: 이 화면에서 한 번에 하나만 펼침 (다른 칸·다른 기기와 공유하지 않음)
document.addEventListener('toggle',e=>{const d=e.target;if(!d?.dataset?.gro||!S)return;const g=d.dataset.gro;
 if(d.classList.contains('grd')){if(d.open){GRO=g;document.querySelectorAll('details.grd[open]').forEach(x=>{if(x!==d)x.open=false})}else if(GRO===g)GRO=null;return}
 S.ui.gro??={};S.ui.gro[g]=d.open},true);
document.addEventListener('click',e=>{
 if(e.target.closest('#rosterbtn')){const d=$('roster');delete TEL[CID||'main'];drawRoster();try{d.showModal()}catch(x){d.setAttribute('open','')}return}
 if(e.target.closest('#rclose')){TELED=false;$('roster').close();return}
 if(e.target.closest('#teled')){if(local||!db){toast('미리보기에서는 저장되지 않아요')}TELED=true;drawRoster(true);return}
 if(e.target.closest('#telno')){TELED=false;drawRoster(true);return}
 if(e.target.closest('#telok')){const cur=CID||'main',T=TEL[cur]||{list:[]},L=[...(T.list||[])].map(x=>({...x}));let n=0;
  const fmt=v=>{const d=v.replace(/[^0-9]/g,'');return d.length===11?`${d.slice(0,3)}-${d.slice(3,7)}-${d.slice(7)}`:d.length===10?`${d.slice(0,3)}-${d.slice(3,6)}-${d.slice(6)}`:v.trim()};
  for(const el of document.querySelectorAll('#roster .tin')){const nm=el.dataset.tn,f=el.dataset.tf,v=fmt(el.value);let r=L.find(x=>x.name===nm);if(!r){r={name:nm};L.push(r)}if((r[f]||'')!==v){r[f]=v;n++}}
  const b=e.target.closest('#telok');b.disabled=true;
  (async()=>{try{if(!local&&db&&cur!=='main'){await db.doc('tel/'+cur).set({...T,list:L,at:new Date().toISOString(),edited:(window.ME?.email||'')})}TEL[cur]={...T,list:L};TELED=false;drawRoster(true);toast(n?`전화번호 ${n}곳을 저장했어요`:'바뀐 번호가 없어요')}catch(x){b.disabled=false;toast('저장하지 못했어요. 다시 눌러 주세요')}})();return}
 const b=e.target.closest('[data-rcls]');if(b){if(b.dataset.rcls!==(CID||'main')){switchCls(b.dataset.rcls);drawRoster()}return}
 if(e.target.id==='roster'&&!TELED)$('roster').close();
});
render();
const timer=setTimeout(()=>{if(!loaded)startLocal('저장소를 불러오지 못해 미리보기 모드로 열었어요')},10000);
(async()=>{
 try{db=await window.claude?.use?.('db')}catch(e){db=null}
 if(local)return;
 if(!db){clearTimeout(timer);startLocal('미리보기 모드 — 이 화면에서는 저장되지 않아요');return}
 loadBank();loadGrc();
 db.doc('app/classes').onSnapshot(snap=>{CLASSES=snap.exists?(snap.data().list||[]):[];if(CLASSES.length&&(!CID||!CLASSES.some(c=>c.id===CID)&&CID!=='main')){CID=CLASSES[0].id;subState()}else head()},()=>{});
 setTimeout(()=>{if(!unsubState)subState()},CID?0:1500);
})();
}
