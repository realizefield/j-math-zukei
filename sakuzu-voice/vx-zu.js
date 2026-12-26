/* 中学数学 残り4単元（確率・度数分布・箱ひげ図・作図）：音声ポップ解説の共通プレーヤー  VOICEVOX:四国めたん
   vx_data.js が window.VXZ=[{id,title,q,lab,steps:[{b,say,a,r,clr,quiz,f}]}]、
   vx-fig.js が window.VXFG（図の場面）と window.VXHOOK(add)（ボタンのつけ先）を決める。
   場面：関数 (f,t,vals)=>HTML ／ {ctl,draw} ＝スライダー ／ {run(box,f)=>止める関数} */
(function(){
const css=`
.vxb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0 12px;padding:8px 12px;border:2px solid #f5a3c7;border-radius:14px;background:linear-gradient(135deg,#fff0f6,#fff9db)}
.vxb .ava,.vxp .ava{width:38px;height:38px;border-radius:50%;background:#e64980;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:11px;letter-spacing:-.05em;flex:0 0 auto;box-shadow:0 2px 0 #a61e4d}
.vxb .t{font-weight:700;color:#a61e4d;font-size:.95em}
.vxb button,.vxp button{font-family:inherit;font-size:.92em;font-weight:700;border:none;border-radius:999px;padding:7px 14px;cursor:pointer;background:#e64980;color:#fff;box-shadow:0 2px 0 #a61e4d}
.vxb button:active,.vxp button:active{transform:translateY(2px);box-shadow:none}
.vxb .cr{font-size:10.5px;color:#868e96;margin-left:auto}
.vxo{position:fixed;inset:0;background:rgba(30,41,59,.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:10px;animation:vxfade .2s}
@keyframes vxfade{from{opacity:0}to{opacity:1}}
.vxp{background:#fff;border-radius:20px;width:min(980px,100%);max-height:96vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,.35);border:3px solid #f5a3c7;animation:vxin .35s cubic-bezier(.3,1.5,.6,1);font-family:'BIZ UDPGothic','BIZ UDP Gothic','Meiryo',sans-serif;color:#1e293b}
@keyframes vxin{from{transform:scale(.8);opacity:0}to{transform:scale(1);opacity:1}}
.vxp .hd{display:flex;align-items:center;gap:10px;padding:10px 14px;background:linear-gradient(135deg,#fff0f6,#fff9db);border-bottom:1px solid #fcc2d7;position:sticky;top:0;z-index:2}
.vxp .hd .tt{font-weight:700;color:#a61e4d;flex:1;line-height:1.35}
.vxp .hd .x{background:#fff;color:#a61e4d;border:1.5px solid #f5a3c7;box-shadow:none;padding:4px 11px}
.vxp.play .hd .ava{animation:vxbob .5s ease-in-out infinite alternate}
@keyframes vxbob{from{transform:translateY(0)}to{transform:translateY(-4px)}}
.vxp .qq{margin:12px 14px 0;padding:10px 14px;border-radius:12px;background:#dbeafe;color:#1a56a0;font-weight:700;font-size:1.05em;line-height:1.9}
.vxp .bd{margin:10px 14px 0;padding:12px 14px;min-height:96px;border-radius:12px;background:#24423a;color:#f8f9fa;font-size:1.22em;line-height:2.05;box-shadow:inset 0 0 0 4px #8d6e4a}
.vxp .bd .ln{padding:2px 8px;border-radius:8px;transition:background .3s}
.vxp .bd .ln.now{background:rgba(255,236,153,.18);box-shadow:inset 3px 0 0 #ffd43b}
.vxp .bd .ln.pop{animation:vxpop .45s cubic-bezier(.3,1.7,.6,1)}
@keyframes vxpop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}
.vxp .bd .y{color:#ffd43b;font-weight:700}.vxp .bd .p{color:#ff8fab;font-weight:700}.vxp .bd .c{color:#74c0fc;font-weight:700}.vxp .bd .g{color:#8ce99a;font-weight:700}
.vxp .bd .ans{display:inline-block;margin-top:4px;padding:2px 12px;border:2px solid #ffd43b;border-radius:10px;color:#ffd43b;font-weight:700}
.vxp .bd .sm{font-size:.8em;opacity:.9}
.vxp .vf{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.08;margin:0 .14em;font-size:.92em}
.vxp .vf>span{display:block;padding:0 .2em}
.vxp .vf>span:first-child{border-bottom:2px solid currentColor}
.vxp .bub{margin:10px 14px 0;background:#fff;border:1.5px solid #fcc2d7;border-radius:14px;padding:9px 13px;font-size:1.02em;line-height:1.85;min-height:3.8em;position:relative}
.vxp .bub:before{content:'';position:absolute;top:-9px;left:22px;border:8px solid transparent;border-bottom-color:#fcc2d7;border-top:0}
.vxp .bub .rest{color:#c9ced6}
.vxp .qz{margin:8px 14px 0;display:none;gap:8px;flex-wrap:wrap;align-items:center}
.vxp .qz.on{display:flex;animation:vxpop .4s cubic-bezier(.3,1.7,.6,1)}
.vxp .qz .k{font-weight:700;color:#d9480f;width:100%;font-size:.95em}
.vxp .qz button{background:#fff;color:#1a56a0;border:2px solid #74c0fc;box-shadow:0 2px 0 #74c0fc;font-size:1.05em}
.vxp .qz button.ok{background:#d3f9d8;border-color:#40c057;color:#2b8a3e}
.vxp .qz button.ng{background:#ffe3e3;border-color:#fa5252;color:#c92a2a;animation:vxshake .35s}
@keyframes vxshake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.vxp .qz .hint{width:100%;color:#c92a2a;font-size:.92em}
.vxp .ctl{display:flex;align-items:center;gap:7px;flex-wrap:wrap;padding:10px 14px 4px}
.vxp .ctl .g{background:#fff;color:#a61e4d;border:1.5px solid #f5a3c7;box-shadow:none}
.vxp .dots{display:flex;gap:5px;margin-left:auto;flex-wrap:wrap}
.vxp .dots i{width:10px;height:10px;border-radius:50%;background:#fcc2d7;cursor:pointer}
.vxp .dots i.on{background:#e64980;transform:scale(1.3)}
.vxp .bar{height:4px;background:#fcc2d7;border-radius:2px;margin:4px 14px 0;overflow:hidden}
.vxp .bar b{display:block;height:100%;width:0;background:#e64980}
.vxp .ft{display:flex;align-items:center;gap:8px;padding:8px 14px 12px}
.vxp .ft .cr{font-size:10.5px;color:#868e96;margin-left:auto}
.vxp .try{display:none;background:#16a34a;box-shadow:0 2px 0 #0f7a36}
.vxp .try.on{display:inline-block;animation:vxpop .45s cubic-bezier(.3,1.7,.6,1)}

.vxp .stg{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:10px;margin:10px 14px 0;align-items:start}
@media(max-width:720px){.vxp .stg{grid-template-columns:1fr}}
.vxp .stg .bd{margin:0}
.vxp .fg{background:#fff;border:2px solid #d0ebff;border-radius:12px;padding:6px;text-align:center}
.vxp .fg svg{width:100%;height:auto;max-height:46vh;border:none;background:#fff}
.vxp .fg .cv{min-height:120px}
.vxp .fg table{border-collapse:collapse;margin:4px auto;font-size:15px}
.vxp .fg th,.vxp .fg td{border:1px solid #8aa;padding:3px 8px;text-align:center;min-width:0;background:#fff;color:#1e293b}
.vxp .fg th{background:#eaf2fb}.vxp .fg td.h{background:#ffe066;font-weight:700}.vxp .fg td.q{color:#adb5bd}
.vxp .fg .fi{font-size:1em;line-height:2;color:#1e293b;text-align:left;padding:2px 8px}
.vxp .fg .fi b{color:#e64980}
.vxp .fg .fc{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;margin-top:4px}
.vxp .fg .fc button{background:#fff;color:#1971c2;border:1.5px solid #74c0fc;box-shadow:none;padding:4px 12px;font-size:.9em}
.vxp .fg .fc label{font-weight:700;color:#1971c2;font-size:.95em;display:flex;align-items:center;gap:6px}
.vxp .fg .fc input[type=range]{width:180px}
.vxp .fi .vf,.vxp .bd .vf{font-size:.92em}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const base=(document.currentScript&&document.currentScript.src)||'';
const LIB=base.replace(/[^\/]*$/,'');
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,u)=>a+(b-a)*u,ez=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const r1=v=>Math.round(v*100)/100;
const V=window.VXU={cl,lerp,ez,r1,
 svg:(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="BIZ UDPGothic,BIZ UDGothic,sans-serif">${b}</svg>`,
 T:(x,y,s,c,sz,an)=>`<text x="${r1(x)}" y="${r1(y)}" fill="${c||'#343a40'}" font-size="${sz||15}" font-weight="700" text-anchor="${an||'middle'}">${s}</text>`,
 L:(a,b,c,d,co,w,da)=>`<line x1="${r1(a)}" y1="${r1(b)}" x2="${r1(c)}" y2="${r1(d)}" stroke="${co||'#343a40'}" stroke-width="${w||2}" stroke-linecap="round" ${da?`stroke-dasharray="${da}"`:''}/>`,
 fr:(x,y,n,d,c,sz)=>{sz=sz||16;const w=Math.max(String(n).length,String(d).length)*sz*.32+3;return V.T(x,y-4,n,c,sz)+V.L(x-w,y,x+w,y,c,1.8)+V.T(x,y+sz-1,d,c,sz)},
 vf:(n,d)=>`<span class="vf"><span>${n}</span><span>${d}</span></span>`};
const FG={
 /* 数のカード：d＝もとの順。st 0そのまま 1ならべかえ 2真ん中 3前半と後半 4Q1とQ3／pair 両はしから消していく／hit 同じ数を光らせる */
 chips(f,t){const d=f.d,n=d.length,cw=Math.min(46,440/n),x0=(460-cw*n)/2,ord=d.map((v,i)=>i).sort((a,b)=>d[a]-d[b]||a-b),pos=[];ord.forEach((i,k)=>pos[i]=k);
  const s=f.st||0,h=Math.floor(n/2),odd=n%2,q=a=>a.length%2?a[(a.length-1)/2]:(a[a.length/2-1]+a[a.length/2])/2,so=ord.map(i=>d[i]);
  const Y=70;let b='';
  d.forEach((v,i)=>{const k=s===0?i:s===1?lerp(i,pos[i],ez(t)):pos[i];const up=s===1?-Math.sin(Math.PI*t)*26*((i%2)?1:-1):0,p=pos[i];
   let fl='#fff',sk='#1971c2',tc='#1e293b',op=1;
   const midc=odd?p===h:(p===h-1||p===h);
   if(s===3||s===4){fl=p<h?'#d0ebff':p>=n-h?'#d3f9d8':'#ced4da';sk=p<h?'#1971c2':p>=n-h?'#2f9e44':'#868e96'}
   if(s===2&&midc&&(!f.pair||t>.85)){fl='#ffe066';sk='#e8590c'}
   if(s===2&&f.pair&&!midc){const e=Math.min(p,n-1-p),m=odd?h:h-1;if(t/.85>=(e+.5)/m)op=.25}
   if(s===4&&t>.3){const g=p<h?p:p-(n-h),hh=h%2?g===(h-1)/2:(g===h/2-1||g===h/2);if((p<h||p>=n-h)&&hh){fl='#ffe066';sk='#e8590c'}}
   if(f.hit!=null&&v===f.hit&&t>.2){fl='#b2f2bb';sk='#2f9e44'}
   const x=x0+k*cw;b+=`<g opacity="${op}"><rect x="${r1(x+2)}" y="${r1(Y+up)}" width="${r1(cw-4)}" height="40" rx="7" fill="${fl}" stroke="${sk}" stroke-width="2"/>${V.T(x+cw/2,Y+up+26,v,tc,cw<34?14:18)}</g>`});
  const X=k=>x0+(k+.5)*cw;
  if(f.no&&s>=1&&t>.9)for(let k=0;k<n;k++)b+=V.T(X(k),Y+56,k+1,'#868e96',11);
  if(s===2&&t>.88||s===3||s===4)b+=V.T(X((n-1)/2),Y-26,(f.mn||'中央値')+(f.nov?'':' '+q(so)),'#d9480f',16)+V.T(X((n-1)/2),Y-8,'▼','#d9480f',14);
  if(s===3||s===4)b+=V.T(X((h-1)/2),Y+82,'前半 '+h+'個','#1971c2',14)+V.T(X(n-h+(h-1)/2),Y+82,'後半 '+h+'個','#2f9e44',14);
  if(s===4&&t>.4)b+=V.T(X((h-1)/2),Y+60,'▲ Q₁ '+q(so.slice(0,h)),'#e8590c',15)+V.T(X(n-h+(h-1)/2),Y+60,'▲ Q₃ '+q(so.slice(n-h)),'#e8590c',15);
  if(f.hit!=null&&t>.9)b+=V.T(230,Y+72,f.hit+' は '+d.filter(v=>v===f.hit).length+'個','#2f9e44',18);
  return V.svg(460,170,b)},
 /* 表：rows、pop＝あとから出てくるマス [[行,列],…]、hl＝色をつけるマス、q＝まだ？のマス */
 tbl(f,t){const pop=f.pop||[],np=pop.length;const st=(r,c)=>{const i=pop.findIndex(p=>p[0]===r&&p[1]===c);if(i>=0)return t>=(i+.5)/(np+.5)?'h':'q';return (f.hl||[]).some(p=>p[0]===r&&p[1]===c)?'h':''};
  return `<table><tr>${f.head.map(h=>`<th>${h}</th>`).join('')}</tr>${f.rows.map((r,i)=>`<tr>${r.map((c,j)=>{const s=st(i,j);return `<td class="${s}">${s==='q'||c===''&&f.qm?'？':c}</td>`}).join('')}</tr>`).join('')}</table>`}
};
Object.assign(FG,window.VXFG||{});
function mkFig(box){let cur=null,raf=0,t0=0,vals={},stopRun=null;
 box.innerHTML=`<div class="cv"></div><div class="fi"></div><div class="fc"></div>`;
 const cv=box.querySelector('.cv'),fi=box.querySelector('.fi'),fc=box.querySelector('.fc');
 const halt=()=>{cancelAnimationFrame(raf);if(stopRun){stopRun();stopRun=null}};
 function paint(t){const sc=FG[cur.k];cv.innerHTML=(typeof sc==='function'?sc:sc.draw)(cur,t,vals)}
 function play(){halt();const sc=FG[cur.k];if(sc.run){stopRun=sc.run(cv,cur);return}
  const dur=cur.dur||2600;t0=performance.now();const tick=n=>{const t=Math.max(0,Math.min(1,(n-t0)/dur));paint(t);if(t<1)raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)}
 function set(f){if(!f)return;halt();cur=f;const sc=FG[f.k];if(!sc){console.warn('vx fig?',f.k);return}
  fc.innerHTML='';vals={};fi.innerHTML=f.cap||'';
  if(sc.ctl){sc.ctl.forEach(c=>{const v=f[c.k]!=null?f[c.k]:c.min;vals[c.k]=v;const lb=document.createElement('label');lb.innerHTML=`${c.lab} <input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${v}"><span>${c.nv?'':v+(c.u||'')}</span>`;
    const inp=lb.querySelector('input'),sp=lb.querySelector('span');inp.oninput=()=>{vals[c.k]=+inp.value;if(!c.nv)sp.textContent=inp.value+(c.u||'');paint(1)};fc.appendChild(lb)});
   fc.insertAdjacentHTML('afterbegin','<span style="color:#e64980;font-weight:700;font-size:.9em">👆 動かしてみよう</span>');paint(1);return}
  if(!f.still){const rb=document.createElement('button');rb.textContent='🔁 もう一度うごかす';rb.onclick=play;fc.appendChild(rb)}play()}
 return{set,stop:halt}}
/* ===== ポップ ===== */
function open(ex){
  const ov=document.createElement('div');ov.className='vxo';const S=ex.steps;
  ov.innerHTML=`<div class="vxp" role="dialog"><div class="hd"><div class="ava">めたん</div><div class="tt">🔊 ${ex.title}</div><button class="x" data-x>✕ とじる</button></div>
  <div class="qq">${ex.q}</div><div class="stg"><div class="fg"></div><div class="bd"></div></div><div class="bub">▶ を押すと、めたんが一つずつ説明します。</div>
  <div class="qz"></div><div class="bar"><b></b></div>
  <div class="ctl"><button data-p>▶ 解説スタート</button><button class="g" data-b>◀ 前</button><button class="g" data-n>次 ▶</button>
  <span class="dots">${S.map((_,i)=>`<i data-i="${i}"></i>`).join('')}</span></div>
  <div class="ft"><button class="try" data-t>${ex.tb||'✏️ 練習問題へ'}</button><span class="cr">VOICEVOX:四国めたん</span></div></div>`;
  document.body.appendChild(ov);document.body.style.overflow='hidden';
  const P=ov.querySelector('.vxp'),bd=P.querySelector('.bd'),bub=P.querySelector('.bub'),qz=P.querySelector('.qz'),bar=P.querySelector('.bar b'),pb=P.querySelector('[data-p]');
  const fig=mkFig(P.querySelector('.fg'));
  const dots=[...P.querySelectorAll('.dots i')];
  const au=new Audio(),fx=new Audio();au.preload='none';
  let cur=-1,playing=false,waitQ=false,lastF=null,tmr=0;
  function board(k){const Lr=[];for(let i=0;i<=k;i++){const s=S[i];if(s.clr)Lr.length=0;if(s.b!=null){if(s.r&&Lr.length)Lr[Lr.length-1]=[s.b,i];else Lr.push([s.b,i]);}}
    bd.innerHTML=Lr.map(([h,i])=>`<div class="ln${i===k?' now pop':''}">${h}</div>`).join('');const n=bd.querySelector('.now');if(n)n.scrollIntoView({block:'nearest'});}
  function figAt(k){let f=null;for(let i=k;i>=0;i--)if(S[i].f){f=S[i].f;break}if(f&&f!==lastF){lastF=f;fig.set(f)}else if(f&&S[k].f)fig.set(f)}
  function show(k,p){const t=S[k].say,n=Math.round(t.length*p);bub.innerHTML=esc(t.slice(0,n))+'<span class="rest">'+esc(t.slice(n))+'</span>';}
  function setPlay(on){playing=on;P.classList.toggle('play',on);pb.textContent=on?'⏸ 一時停止':(cur>=S.length-1&&au.ended?'↻ もう一度':'▶ つづき');}
  function quiz(k){const q=S[k].quiz;waitQ=true;
    qz.innerHTML=`<div class="k">🤔 ${q.ask||'どれでしょう？'}</div>`+q.opts.map((o,i)=>`<button data-o="${i}">${o}</button>`).join('')+'<div class="hint"></div>';
    qz.classList.add('on');
    qz.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{
      if(!waitQ)return;const i=+b.dataset.o;
      if(i===q.ok){b.classList.add('ok');waitQ=false;fx.src=LIB+'voice/ok.mp3';fx.play().catch(()=>{});
        qz.querySelector('.hint').innerHTML='<span style="color:#2b8a3e">⭕ 正解です！</span>';
        clearTimeout(tmr);tmr=setTimeout(()=>{if(cur===k){qz.classList.remove('on');go(k+1,true);}},1500);}
      else{b.classList.remove('ng');void b.offsetWidth;b.classList.add('ng');fx.src=LIB+'voice/ng.mp3';fx.play().catch(()=>{});
        qz.querySelector('.hint').textContent='💡 '+(q.hint||'もう一度考えてみましょう。');}
    });}
  function go(k,auto){
    if(k<0||k>=S.length)return;clearTimeout(tmr);cur=k;waitQ=false;qz.classList.remove('on');
    dots.forEach((d,i)=>d.classList.toggle('on',i===k));board(k);figAt(k);show(k,0);bar.style.width='0';
    P.querySelector('.try').classList.toggle('on',k===S.length-1);
    au.src=LIB+S[k].a;if(S[k+1]){const n=new Audio();n.preload='auto';n.src=LIB+S[k+1].a;}
    const nq=()=>{if(S[k].quiz)quiz(k);};
    if(auto)au.play().then(()=>setPlay(true)).catch(()=>{show(k,1);setPlay(false);nq();});else{au.pause();show(k,1);setPlay(false);nq();}
  }
  au.addEventListener('timeupdate',()=>{if(!au.duration)return;const r=au.currentTime/au.duration;bar.style.width=(r*100)+'%';show(cur,Math.min(1,r*1.08));});
  au.addEventListener('ended',()=>{show(cur,1);bar.style.width='100%';
    if(S[cur].quiz){setPlay(false);pb.textContent='▶ つづき';quiz(cur);return;}
    if(cur<S.length-1){const c=cur;tmr=setTimeout(()=>{if(playing&&cur===c)go(c+1,true);},S[cur].wait||900);}else setPlay(false);});
  pb.onclick=()=>{if(playing){au.pause();setPlay(false);return;}
    if(cur<0||(cur===S.length-1&&au.ended)){go(0,true);return;}
    if(waitQ)return;if(au.ended){go(cur+1,true);return;}
    au.play().then(()=>setPlay(true)).catch(()=>{});};
  P.querySelector('[data-b]').onclick=()=>go(Math.max(0,cur-1),playing);
  P.querySelector('[data-n]').onclick=()=>go(Math.min(S.length-1,cur+1),playing);
  dots.forEach(d=>d.onclick=()=>go(+d.dataset.i,playing));
  function onKey(e){if(e.key==='Escape')close();}
  const close=()=>{au.pause();fx.pause();fig.stop();ov.remove();document.body.style.overflow='';document.removeEventListener('keydown',onKey);};
  document.addEventListener('keydown',onKey);
  P.querySelector('[data-x]').onclick=close;ov.addEventListener('click',e=>{if(e.target===ov)close();});
  P.querySelector('[data-t]').onclick=()=>{close();if(ex.go)ex.go();};
  go(0,true);
}
const BY={};(window.VXZ||[]).forEach(e=>BY[e.id]=e);
/* add(id, 置き場所, 'after'|'before'|'in'|'end', 練習へ飛ぶ関数) */
function add(id,at,how,go){const ex=BY[id];if(!ex){console.warn('vx data?',id);return}if(!at){console.warn('vx place?',id);return}
  if(at.dataset.vx===id)return;at.dataset.vx=id;ex.go=go;
  const b=document.createElement('div');b.className='vxb';
  b.innerHTML=`<div class="ava">めたん</div><span class="t">${ex.lab||'音声と動く図で解説'}</span><button>▶ ポップ解説をひらく</button><span class="cr">VOICEVOX:四国めたん</span>`;
  b.querySelector('button').onclick=e=>{e.stopPropagation();open(ex)};
  if(how==='before')at.before(b);else if(how==='in')at.prepend(b);else if(how==='end')at.append(b);else at.after(b)}
window.VXZ_open=id=>open(BY[id]);window.VXZ_FG=FG;
if(window.VXHOOK)window.VXHOOK(add);
})();
