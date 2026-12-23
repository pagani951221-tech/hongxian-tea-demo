// 倒珍珠、倒牛奶：看得到就播一次，停在最後一格；按鈕可以再倒一次
const box=$('.film'),V=clip('m/pour');if(RM)box.innerHTML=`<img src="m/end${SM}.webp" alt="">`;else{box.append(V);let done=0;seen(box,on=>{if(!on)V.pause();else{load(V);if(!done)play(V)}});V.addEventListener('ended',()=>done=1)}
const pour=()=>{if(RM)return;load(V);V.currentTime=0;play(V)};$('#again').hidden=RM;$('#again').addEventListener('click',pour);box.addEventListener('click',pour);

// 點單紙：一杯畫一筆，五杯一個「正」
const DR=[["綠茶", 30, 35], ["紅茶", 30, 35], ["冬瓜", 30, 35], ["冬瓜綠茶", 30, 35], ["冬瓜紅茶", 30, 35], ["蜜茶風味", 35, 40], ["純正蜜茶", 55, 60], ["青茶", 35, 40], ["鐵觀音", 35, 40], ["烏龍茶", 35, 40], ["烏龍紅茶", 35, 40], ["冬瓜青", 40, 45], ["冬瓜烏龍", 40, 45], ["冬瓜鐵觀音", 40, 45], ["普洱冬瓜", 40, 45], ["話梅綠", 40, 45], ["百香綠", 40, 45], ["百香紅", 40, 45], ["烏梅綠茶", 45, 50], ["烏梅紅茶", 45, 50], ["石榴綠", 45, 50], ["薄荷綠", 45, 50], ["養樂多綠", 50, 55], ["多酚綠茶", 50, 55], ["蘋果醋", 55, 60], ["普洱茶", 40, 45], ["普洱紅茶", 40, 45], ["抹茶", 50, 55], ["蜂蜜檸檬", 50, 55], ["普洱奶", 60, 65], ["抹茶奶", 70, 75], ["西藏奶", 65, 70], ["蜂蜜牛奶", 65, 70], ["奶茶", 50, 55], ["奶綠", 50, 55], ["冬瓜奶", 50, 55], ["薄荷奶", 50, 55], ["奶青", 55, 60], ["觀音奶", 55, 60], ["烏龍奶", 55, 60], ["胚芽奶", 55, 60], ["焦糖奶", 55, 60], ["阿華田", 60, 65], ["可可亞", 65, 70], ["鮮奶多酚", 65, 70], ["阿可可牛奶", 80, 85], ["檸檬水", 35, 40], ["檸檬梅子", 40, 45], ["冬瓜檸檬", 50, 55], ["檸檬綠", 50, 55], ["檸檬紅", 50, 55], ["檸檬青", 55, 60], ["養樂多檸檬", 60, 65], ["多酚檸檬", 60, 65], ["柳橙綠", 65, 70], ["美式咖啡（冰）", 45, 0], ["拿鐵（冰／熱）", 65, 0]],ST=['M2.5 3.6 17.6 2.9','M10.2 3.6 10 16.9','M10.4 9.6 16 9.1','M5.4 8.8 5.6 16.9','M1.8 17.2 18.4 16.6'],Q=new Map(),ROW=$$('.list [data-i]');
const zh=(n,nw)=>{let h='';for(let k=0;k<n;k+=5)h+=`<svg viewBox="0 0 20 20">${ST.slice(0,Math.min(5,n-k)).map((d,j)=>`<path d="${d}"${nw&&k+j==n-1?' class="new"':''}/>`).join('')}</svg>`;return h};
const row=(i,z)=>{const r=ROW[i],q=$('.q',r),M=Q.get(i+'M')||0,L=Q.get(i+'L')||0,two=DR[i][2];q.innerHTML=[['M',M],['L',L]].filter(v=>v[1]).map(([s,n])=>`<span class="z">${two?`<b>${s}</b>`:''}${n>10?`<b>${n}</b>`:zh(n,s==z)}</span>`).join('')+(M+L?`<button class="m" aria-label="${DR[i][0]}少一杯">−</button>`:'')};
const LAST={};
$('.list').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.closest('li').dataset.i;
  if(b.matches('.m')){const z=Q.get(i+LAST[i])?LAST[i]:Q.get(i+'L')?'L':'M',n=Q.get(i+z)-1;n?Q.set(i+z,n):Q.delete(i+z);row(i);($('.m',ROW[i])||$('button',ROW[i])).focus({preventScroll:true})}
  else{const z=b.dataset.z,k=i+z;Q.set(k,Math.min(99,(Q.get(k)||0)+1));LAST[i]=z;row(i,z)}sum()});
const calc=()=>{let n=0,t=0,l=[];[...Q].sort((a,b)=>parseInt(a[0])-parseInt(b[0])).forEach(([k,c])=>{const i=parseInt(k),z=k.slice(-1),d=DR[i];n+=c;t+=c*(z=='L'?d[2]:d[1]);l.push(d[0]+(d[2]?' '+z:'')+' '+c+' 杯')});if($('#own').checked)t-=5*n;return{n,t,l}};
const re=slip(()=>{const c=calc();return c.n?'紅線茶舖外帶清單：'+c.l.join('、')+($('#pearl').checked?'，都加珍珠':'')+($('#own').checked?'，自備杯子':'')+'。共 '+c.n+' 杯 '+c.t+' 元。\n甜度冰塊：　　幾點拿：':''});
const sum=()=>{const c=calc();$('#total').textContent=c.n?`${c.n} 杯　${c.t} 元`:'還沒點';$('.sum').classList.toggle('has',!!c.n);$('#copy').disabled=!c.n;$('#ok').textContent='';re()};$('#pearl').addEventListener('change',sum);$('#own').addEventListener('change',sum);sum();

// 紅線：接著杯子上那條，從桌上繼續往下，壓在點單紙下面，最後在電話號碼底下打結
const S=$('#line'),mn=$('#main');
const draw=()=>{const r0=mn.getBoundingClientRect(),w=r0.width,h=r0.height,bx=e=>{const r=e.getBoundingClientRect();return{x:r.left-r0.left,y:r.top-r0.top,r:r.right-r0.left,b:r.bottom-r0.top}},he=bx($('.hero')),pa=bx($('.slip')),te=bx($('#tel')),big=innerWidth>900;
  let x0=w+14,y0=he.b-150;if(big){const c=cover(box,1.6,parseFloat(getComputedStyle(box.firstElementChild).objectPosition)/100,1);x0=c.x+c.W*.9487;y0=he.b-4}
  const ty=te.b+(big?w*.022:15),s=big?.86:.5,k=[te.r-(big?w*.06:34),ty+2],P=(...v)=>v.map((q,i)=>(k[i%2]+q*s).toFixed(1)).join(' '),gp=te.y-pa.b,l=te.x;
  // 前半段鑽到紙底下；後半段從紙的下緣出來，往左繞一圈，再沿著電話號碼底下拉到右邊
  let d=(big?`M${x0-3} ${y0-3}C${x0+16} ${y0+15} ${w-26} ${y0+62} ${w-(w-pa.r)*.46} ${y0+150}C${w-(w-pa.r)*.62} ${y0+230} ${pa.r-10} ${y0+262} ${pa.r-90} ${y0+330}`:`M${x0} ${y0}C${x0-10} ${y0+70} ${pa.r-20} ${pa.y-20} ${pa.r-90} ${pa.y+70}`)+`M${w*.7} ${pa.b-40}C${w*.7} ${pa.b+gp*.75} ${w*.42} ${pa.b+gp*.18} ${w*.2} ${pa.b+gp*.42}C${w*.02} ${pa.b+gp*.62} ${-l*.1} ${ty+l*.1} ${l+w*.05} ${ty+5}C${w*.3} ${ty-9} ${w*.5} ${ty+12} ${w*.66} ${ty+3}S${k[0]-30*s} ${ty+6} ${k}C${P(26,-50,96,-46,84,-6)}C${P(76,20,28,14,0,0)}C${P(-30,-50,-92,-40,-80,0)}C${P(-70,24,-24,14,0,0)}C${P(10,22,4,44,-12,62)}`;
  const d2=`M${k}C${P(10,16,34,24,40,56)}`,t=big?Math.max(12,w*.0112):9.5,g=(c,o)=>[d,d2].map(q=>`<path d="${q}" stroke="${c}" stroke-width="${o}"/>`).join('');
  S.setAttribute('viewBox',`0 0 ${w} ${h}`);S.innerHTML=g('none',0);
  // 一股一股斜的棉線，和影片裡那條一樣是右下斜
  let A='',B='';$$('path',S).forEach(p=>{const len=p.getTotalLength();let x=0,y=1;for(let l=0;l<len;l+=t*.52){const a=p.getPointAtLength(l),b=p.getPointAtLength(l+.8),k=Math.hypot(b.x-a.x,b.y-a.y);if(k>.1&&k<2){x=(b.x-a.x)/k;y=(b.y-a.y)/k}const u=(x*.30-y*.33)*t,v=(y*.30+x*.33)*t;A+=`M${(a.x-u).toFixed(1)} ${(a.y-v).toFixed(1)}l${(2*u).toFixed(1)} ${(2*v).toFixed(1)}`;B+=`M${(a.x-u*.95+x*t*.13).toFixed(1)} ${(a.y-v*.95+y*t*.13).toFixed(1)}l${(u*.9).toFixed(1)} ${(v*.9).toFixed(1)}`}});
  S.innerHTML=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g opacity=".16" transform="translate(2 6)">${g('#7A3B00',t*1.15)}${g('#7A3B00',t*.8)}</g>${g('#B02216',t)}<path d="${A}" stroke="#B02216" stroke-width="${t*.5}"/><path d="${A}" stroke="#DB3829" stroke-width="${t*.40}"/><path d="${B}" stroke="#F07C70" stroke-width="${t*.13}" opacity=".85"/></g>`};
new ResizeObserver(draw).observe(mn);document.fonts?.ready.then(draw);
