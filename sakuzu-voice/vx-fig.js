/* 作図GAMBA：図の場面とボタンのつけ先（ページの PROBS・drawGivenInto・opNew・opSet・playOps2 をそのまま使う） */
(function(){
const RED='#e03131',BLU='#1971c2',GRN='#2f9e44',ORG='#e8590c',INK='#343a40';
const ez=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const prob=id=>PROBS.find(p=>p.id===id);
function names(p,steps){const o=Object.assign({},p.pts);steps.forEach(s=>s.ops.forEach(q=>{if(q.k==='pt'&&q.n)o[q.n]=q.p}));return o}
/* 追加の印：sg＝線分、eq＝等しい印、rt＝直角、dg＝角度 */
function extra(f,N,g){const put=(op,c)=>{const e=opNew(op,c,g);opSet(e,op,1);return e};
 (f.pt||[]).forEach(n=>put(P_(N[n],n),RED));
 (f.sg||[]).forEach(([a,b,c,d])=>put(L_(N[a],N[b],d?'dash':'seg'),c||RED));
 (f.eq||[]).forEach(([a,b,n])=>put({k:'eq',p:N[a],q:N[b],n:n||1},RED));
 (f.rt||[]).forEach(([a,b,c])=>put({k:'rt',at:N[a],d1:unit(sub(N[b],N[a])),d2:unit(sub(N[c],N[a]))},RED));
 (f.dg||[]).forEach(([v,a,b,s,r,c])=>{const V=N[v],x=ang(V,N[a]),y=ang(V,N[b]);const o=arcBt(V,r||38,x,y);put(o,c||RED);const q=pol(V,(r||38)+30,o.a0+o.sw/2);const t=el('text',{x:q[0],y:q[1]+7,'font-size':22,'font-weight':700,fill:c||RED,'text-anchor':'middle',stroke:'#fff','stroke-width':4,'paint-order':'stroke'},g);t.textContent=s})}
function sv(box){box.innerHTML='<style>.vxcz text{font-size:22px}</style><svg class="vxcz" viewBox="0 0 640 400"></svg>';return box.querySelector('svg')}
function setup(svg,f){const p=prob(f.id),steps=p.build().steps,gG=el('g',{},svg),gV=el('g',{},svg),gS=el('g',{},svg),gX=el('g',{},svg),gC=el('g',{},svg);drawGivenInto(p,gG,gV);return{p,steps,gS,gC,gX}}
const inst=(ops,g,c)=>ops.forEach(op=>{const e=opNew(op,c,g);opSet(e,op,1)});
const seg=(a,b,c,w,d)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w||3}" stroke-linecap="round" ${d?'stroke-dasharray="7 6"':''}/>`;
const tx=(x,y,s,c,z,a)=>`<text x="${x}" y="${y}" fill="${c||INK}" font-size="${z||22}" font-weight="700" text-anchor="${a||'middle'}" stroke="#fff" stroke-width="4" paint-order="stroke">${s}</text>`;
const dt=(p,n,c,dx,dy)=>`<circle cx="${p[0]}" cy="${p[1]}" r="5.5" fill="${c||INK}"/>`+(n?tx(p[0]+(dx==null?12:dx),p[1]+(dy==null?-10:dy),n,c||INK,22):'');
const poly=(P,c,fl,w)=>`<polygon points="${P.map(q=>q.map(v=>Math.round(v*10)/10).join(',')).join(' ')}" fill="${fl||'none'}" stroke="${c}" stroke-width="${w||3}" stroke-linejoin="round"/>`;
const wrap=(b,h,y)=>`<svg viewBox="0 ${y||0} 640 ${h||400}" xmlns="http://www.w3.org/2000/svg" font-family="BIZ UDPGothic,sans-serif">${b}</svg>`;
/* p を直線ab で折る：u=0 もと、u=1 うつった先 */
const fold=(p,a,b,u)=>{const q=foot(p,a,b),k=1-2*u;return[q[0]+(p[0]-q[0])*k,q[1]+(p[1]-q[1])*k]};
/* 多角形を直線abで切る（s=+1/-1の側） */
function cut(P,a,b,s){const sd=p=>s*((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])),o=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length],x=sd(p),y=sd(q);if(x>=0)o.push(p);if(x*y<0){const t=x/(x-y);o.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}});return o}
window.VXFG={
 /* 作図：n手目まで。a手目から動かす。n=0は問題の図だけ */
 cz:{run(box,f){const svg=sv(box),{p,steps,gS,gC,gX}=setup(svg,f);if(f.vb)svg.setAttribute('viewBox',f.vb);let on=true;const N=names(p,steps),a=(f.a==null?f.n:f.a)||0;
  if(f.cen)N.H=mid(N[f.cen[0]],N[f.cen[1]]);
  for(let i=0;i<(f.n||0);i++)if(i+1<a||f.still||window.VXFAST)inst(steps[i].ops,gS,COLS[i%COLS.length]);
  if(f.still||window.VXFAST){extra(f,N,gX);return()=>{}}
  (async()=>{await sleep(350);for(let i=Math.max(0,a-1);i<(f.n||0)&&on;i++){await playOps2(steps[i].ops,gS,COLS[i%COLS.length],gC,()=>on);await sleep(250)}
   if(on){extra(f,N,gX);gX.setAttribute('opacity',0);await tween2(600,t=>gX.setAttribute('opacity',t),()=>on)}})();
  return()=>{on=false}}},
 /* 4つの作図を同時に */
 cz4:{run(box,f){box.innerHTML='<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">'+['① 角の二等分線','② 垂直二等分線','③ 点Pから垂線','④ 直線上の点から垂線'].map((t,i)=>`<div style="border:1.5px solid ${COLS[i]};border-radius:8px;padding:2px"><div style="font-weight:700;font-size:.8em;color:${COLS[i]}">${t}</div><svg viewBox="0 0 640 400"></svg></div>`).join('')+'</div>';
  let on=true;[...box.querySelectorAll('svg')].forEach((svg,i)=>{const {steps,gS,gC}=setup(svg,{id:'b-'+(i+1)}),L=steps.length,st=f.why?steps.slice(0,L-2+f.why):steps.slice(0,L-2);
   if(f.why||window.VXFAST){st.forEach((s,k)=>{if(f.why&&k===L-3+f.why&&!window.VXFAST)playOps2(s.ops,gS,RED,gC,()=>on);else inst(s.ops,gS,k>=L-2?RED:COLS[k%COLS.length])});return}
   (async()=>{for(let k=0;k<st.length&&on;k++){await playOps2(st[k].ops,gS,COLS[k%COLS.length],gC,()=>on);await sleep(200)}})()});
  return()=>{on=false}}},
 /* コンパスの幅を変えて、交わるかどうかを見る */
 haba:{ctl:[{k:'r',lab:'コンパスの幅',min:100,max:260,step:5,nv:1}],draw(f,t,v){const A=[170,200],B=[470,200],r=v.r,ok=r>150;let b=seg(A,B,INK,3)+dt(A,'A',INK,-16,6)+dt(B,'B',INK,16,6);
  const arc=(c,s,co)=>{const a=1.25,p=pol(c,r,s>0?-a:Math.PI-a),q=pol(c,r,s>0?a:Math.PI+a);return `<path d="M${p[0]} ${p[1]}A${r} ${r} 0 0 1 ${q[0]} ${q[1]}" fill="none" stroke="${co}" stroke-width="3"/>`};
  b+=arc(A,1,ORG)+arc(B,-1,BLU);if(ok){const h=Math.sqrt(r*r-22500),X=[320,200-h],Y=[320,200+h];b+=seg([320,0],[320,400],GRN,3,1)+poly([A,X,B,Y],'#adb5bd','rgba(255,224,102,.25)',2)+dt(X,'',RED)+dt(Y,'',RED)}
  b+=tx(320,390,ok?'交わる：2点はいつも真ん中の線の上':r===150?'ちょうど半分：1点でくっつくだけ':'半分より小さい：交わらない',ok?GRN:RED,20);return wrap(b)}},
 /* ひし形：形を変えても対角線は垂直で、真ん中で交わる */
 hishi:{ctl:[{k:'a',lab:'ひし形の形',min:25,max:65,step:1,nv:1}],draw(f,t,v){const s=180,a=v.a*Math.PI/180,x=s*Math.cos(a),y=s*Math.sin(a),O=[320,200],A=[320-x,200],B=[320+x,200],C=[320,200-y],D=[320,200+y];let g='';
  [[A,C],[C,B],[B,D],[D,A]].forEach(([p,q])=>{const m=mid(p,q),u=unit(sub(q,p)),n=[-u[1]*9,u[0]*9];g+=seg(add(m,n),sub(m,n),ORG,3)});
  return wrap(poly([A,C,B,D],ORG,'#fff3e0',4)+g+seg(A,B,BLU,3)+seg(C,D,GRN,3)+`<path d="M336 200V184H320" fill="none" stroke="${RED}" stroke-width="3"/>`+dt(O,'',RED)+tx(320,392,'対角線は いつも垂直・真ん中で交わる',RED,20))}},
 /* 点Pを動かして AP＋PB の長さを見る */
 saitan:{ctl:[{k:'x',lab:'点Pの位置',min:80,max:560,step:4,nv:1}],draw(f,t,v){const A=[170,150],B=[470,70],A2=[170,350],P=[v.x,250],best=170+300*100/280;const x=f.fix?best:v.x;P[0]=x;const s=(dist(A,P)+dist(P,B))/40,m=dist(A2,B)/40,ok=s-m<.02;
  let b=seg([20,250],[620,250],INK,3)+tx(612,240,'l',INK,22);b+=seg(A,P,ORG,4)+seg(P,B,BLU,4);if(f.m)b+=seg(A2,P,ORG,3,1)+seg(A,A2,'#adb5bd',2,1)+dt(A2,'A′',ORG,-22,8);
  b+=dt(A,'A',INK,-16,-4)+dt(B,'B',INK)+dt(P,'P',RED,8,30);b+=tx(330,392,'AP＋PB ＝ '+s.toFixed(1)+(ok?'　← いちばん短い！':''),ok?RED:INK,22);return wrap(b)}},
 /* 長方形を折る */
 oru(f,t){const A=[140,100],D=[500,100],B=[140,290],C=[500,290],pb=perpBis(B,D,'B','D'),a=pb.X,b=pb.Y,R=[A,B,C,D],sB=((b[0]-a[0])*(B[1]-a[1])-(b[1]-a[1])*(B[0]-a[0]))>0?1:-1;const u=ez(Math.max(0,Math.min(1,(t-.12)/.7)));
  const stay=cut(R,a,b,-sB),mv=cut(R,a,b,sB),m2=mv.map(p=>fold(p,a,b,u)),B2=fold(B,a,b,u),L=clipLine(a,b);
  let h=poly(R,'#ced4da','none',2)+poly(stay,INK,'#fff9db')+poly(m2,BLU,'rgba(165,216,255,.75)');if(f.cr!==0)h+=seg(L[0],L[1],RED,4);if(f.bd)h+=seg(B,D,ORG,3,1);
  h+=tx(120,96,'A')+tx(520,96,'D')+tx(520,312,'C')+dt(B2,'B',BLU,-14,26);return wrap(h,410,-20)},
 /* 線対称：軸でパタンと折る。id の問題の図の点を使う */
 patan(f,t){const u=ez(Math.max(0,Math.min(1,(t-.1)/.75)));let a,b,pts,to;if(f.m==='e1'){const p=prob('y-e1').pts,L=[330,200];a=L;b=pol(L,100,100*D2R);pts=[p.A,p.B];to=['P','Q'];const G=clipLine(a,b),q=pts.map(z=>fold(z,a,b,u));
   return wrap(seg(G[0],G[1],RED,4)+seg(pts[0],pts[1],INK,3)+dt(pts[0],'A',INK,-16,0)+dt(pts[1],'B',INK,-16,8)+seg(q[0],q[1],BLU,5)+dt(q[0],u>.98?'P':'',BLU,20,4)+dt(q[1],u>.98?'Q':'',BLU,20,8)+(u>.98&&f.li?seg(pts[0],q[0],ORG,3,1)+dt(foot(pts[0],a,b),'',ORG)+tx(...[0,1].map(i=>foot(pts[0],a,b)[i]+(i?-14:64)),'垂直・真ん中',ORG,19):''))}
  a=[240,30];b=[320,380];const P=[110,280],q=fold(P,a,b,u),G=clipLine(a,b),F=foot(P,a,b);return wrap(seg(G[0],G[1],INK,3)+tx(260,30,'l')+seg(P,q,ORG,3,1)+dt(P,'P',INK,-16,0)+dt(q,u>.98?'Q':'',BLU,20,4)+(u>.98&&f.li?dt(F,'',RED)+tx(F[0]+60,F[1]+34,'垂直・真ん中',RED,19):''))},
 /* 回転：Oを中心に三角形を回す */
 kaiten:{ctl:[{k:'d',lab:'回す角度',min:0,max:180,step:5,u:'°'}],draw(f,t,v){const h=f.id==='y-e2',p=prob(f.id).pts,O=[330,200],mx=h?180:70,d=v.d*D2R,hit=v.d===mx,N=['A','B','C'],T0=N.map(k=>p[k]),T1=N.map(k=>p[k+'′']),q=T0.map(z=>rotP(z,O,d));let b=poly(T0,INK,'#fff9db')+poly(T1,'#adb5bd','none',2);
  T0.forEach((z,i)=>{if(i===0||(h?i===2:i===1)){b+=seg(O,z,i?GRN:ORG,2.5,1)+seg(O,q[i],i?GRN:ORG,3.5)}});b+=poly(q,BLU,'rgba(165,216,255,.6)')+dt(O,'O',RED);
  const c=k=>k.reduce((a,z)=>add(a,z),[0,0]).map(z=>z/3),c0=c(T0),c1=c(T1);T0.forEach((z,i)=>{const w=unit(sub(z,c0));b+=tx(z[0]+w[0]*18,z[1]+w[1]*18+7,N[i],INK,20)});T1.forEach((z,i)=>{const w=unit(sub(z,c1));b+=tx(z[0]+w[0]*20,z[1]+w[1]*20+7,N[i]+'′',BLU,20)});
  b+=tx(320,394,hit?`${mx}°回すと、ぴったり重なる`:'Oからの長さは変わらない',hit?RED:INK,20);return wrap(b,425,-22)}}
};
window.VXHOOK=function(add0){
 const pr=c=>()=>{const blk=c.closest('.block'),b=blk&&blk.querySelector('.prbtn');if(!b){c.scrollIntoView({behavior:'smooth'});return}const x=blk.querySelector('.prbox');if(x&&x.style.display==='none')b.click();b.scrollIntoView({behavior:'smooth',block:'start'})};
 const mk=window.mkCard;window.mkCard=function(parent,p){const h=mk.apply(this,arguments);if(p.kind==='ex')add0(p.id,h.querySelector('[data-id="ptext"]'),'after',pr(h));return h};
 const bs=window.buildSumView;window.buildSumView=function(host){const r=bs.apply(this,arguments);const c=host.closest('.card');add0('b-sum',c.querySelector('.ptext'),'after',()=>c.scrollIntoView({behavior:'smooth'}));return r};
 renderSection(SECID)};
})();
