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

// 每杯茶大概的顏色（上半、下半），畫成小杯子放在品名前面
const CO='C9BE5A A9431C 8A4A1C B07A2C 93401A CC8F34 D69C2C C2A24A A4622A BE8034 AE5A24 AE8838 A3642A 8E5022 6A3016 C7A64E/B9803C E3B93A/E58A1A C9601E/E07A18 B07A4A/6E2A34 8E3420/4E1A24 E0A98A/C4243A A9CF9A/5FB58A EADFA6/E8CFA0 B7B048 E0B04A/D08A2A 5A2412 74301A 7C9A3A/5E7F2A EBC94C/D99A24 B08262 7E9C48/F1EADB C08E6A F3EAD6/E0A63A C79468 DCD0A0 C9965E BFE0C8 D6BC8C BE8C60 CFA273 D8BE94 D0A070/7A3A12 9C6440 6E4028 E6DEC0 6E4028/EFE6D8 F2EBC2 EDDF9E/B98A4E E2CF7C/8E5220 DCD36A D98A34/B04A1E D2BE5E F0E6B4 CCC766 E8B93C/EE8E1C 2E1A12 8C5A36/F0E6D6'.split(' ');
const cup=i=>{const[a,b=a]=CO[i].split('/');return`<svg class="cup" viewBox="0 0 18 22" aria-hidden="true"><path fill="#${a}" d="M2.3 5.5h13.4l-.7 7.5H3z"/><path fill="#${b}" d="M2.9 12.6h12.2L14.3 21H3.7z"/><path d="M1.6 1 3.6 21.2h10.8L16.4 1z"/></svg>`};ROW.forEach((e,i)=>e.insertAdjacentHTML('afterbegin',cup(i)));

// 六杯：捲到這裡，顏色一起散開；點一杯，鏡頭靠近那一杯，再點一次退回來
{const P=$('.sx-p'),F=$('.sx-f'),IX=[1,16,20,30,56,49],KD=['功夫茶','調味濃縮汁','調味濃縮汁','換鮮奶 +10','咖啡，冰的熱的都有','鮮果系列'],XC=[.093,.284,.427,.59,.742,.893],B=$$('.seg button'),TP=.7;let cur=-1;
  B.forEach((b,k)=>b.insertAdjacentHTML('afterbegin',cup(IX[k])));
  XC.forEach((x,k)=>{const i=document.createElement('i');i.style.left=x*100+'%';i.onclick=e=>{e.stopPropagation();pick(k)};P.append(i)});
  const vid=n=>{const v=document.createElement('video');Object.assign(v,{muted:true,playsInline:true,preload:'none',_s:`m/${n}${SM}.mp4`});P.insertBefore(v,$('i',P));return v},A=vid('six'),V=IX.map((_,k)=>vid('p'+k));
  $('img',P).src=`m/six-end${SM}.webp`;
  const until=(v,t)=>new Promise(ok=>{const f=()=>{if(v.currentTime>=t-.02||v.ended||v.paused){v.pause();ok()}else requestAnimationFrame(f)};f()}),
    seek=(v,t)=>new Promise(ok=>{if(Math.abs(v.currentTime-t)<.002&&v.readyState>1)return ok();v.addEventListener('seeked',ok,{once:true});v.currentTime=t}),
    ready=v=>{load(v);return v.readyState>2?1:new Promise(ok=>{v.addEventListener('canplay',ok,{once:true});v.addEventListener('error',ok,{once:true})})};
  // 新的影片畫面準備好才蓋上去，舊的再拿掉
  const top=v=>{v.classList.add('on');[A,...V].forEach(o=>{if(o!=v){o.classList.remove('on');o.pause()}})};
  const part=async(v,b,q)=>{v.playbackRate=q;try{await v.play()}catch{await seek(v,b-.02);return}await until(v,b)};
  const mid=()=>{if(P.offsetWidth>F.clientWidth+2)F.scrollTo({left:(P.offsetWidth-F.clientWidth)/2,behavior:RM?'auto':'smooth'})};
  // 鏡頭一次只走一段；中途再點別杯，先退回全景再過去
  let busy=0,at=-1;const go=async()=>{if(busy)return;busy=1;while(at!=cur){
      if(at>=0){const v=V[at];if(!RM){await seek(v,TP);await part(v,TP*2,cur<0?1.3:2)}at=-1;if(cur<0){P.classList.remove('in');if(A.readyState>1&&!RM)top(A);else V.forEach(o=>o.classList.remove('on'))}}
      else{const k=cur,v=V[k];await ready(v);if(cur!=k)continue;await seek(v,RM?TP-.02:0);mid();P.classList.add('in');top(v);if(!RM)await part(v,TP,1);at=k}}busy=0};
  const pick=k=>{cur=k==cur?-1:k;B.forEach((b,j)=>b.setAttribute('aria-pressed',j==cur));$('.one').hidden=cur<0;$('#sok').textContent='';if(cur>=0){const d=DR[IX[cur]];$('#nm').textContent=d[0].replace(/（.*/,'');$('#ct').textContent=KD[cur];$('#add').innerHTML=(d[2]?[['M',d[1]],['L',d[2]]]:[['M',d[1]]]).map(([z,n],j)=>`<button class="btn${j?' ln':''}" data-z="${z}">記一杯${d[2]?' '+z:''} ${n} 元</button>`).join('')}go()};
  B.forEach((b,k)=>b.addEventListener('click',()=>pick(k)));P.addEventListener('click',()=>cur>=0&&pick(cur));
  $('#add').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$(`button[data-z=${b.dataset.z}]`,ROW[IX[cur]]).click();$('#sok').innerHTML=`<span>記好了，共 ${$('#total').textContent.replace('\u3000',' ')}。</span><a class="tl" href="#menu">看點單紙</a>`});
  if(!RM){near(F,()=>load(A));let done=0;new IntersectionObserver(async([e],o)=>{if(!e.isIntersecting||done)return;done=1;o.disconnect();await ready(A);if(cur<0){top(A);play(A)}setTimeout(()=>V.forEach((v,k)=>setTimeout(()=>load(v),k*250)),1500)},{threshold:.35}).observe(F)}}

// 紅線：從杯子牽到右邊，接到六杯那張桌子；再從左邊出來，壓在點單紙下面，最後在電話號碼底下打結
const S=$('#line'),mn=$('#main');
const draw=()=>{const r0=mn.getBoundingClientRect(),w=r0.width,h=r0.height,bx=e=>{const r=e.getBoundingClientRect();return{x:r.left-r0.left,y:r.top-r0.top,r:r.right-r0.left,b:r.bottom-r0.top}},he=bx($('.hero')),pa=bx($('.slip')),te=bx($('#tel')),si=bx($('.six')),fi=bx($('.sx-f')),big=innerWidth>900;
  let x0=w+14,y0=he.b-150;if(big){const c=cover(box,1.6,parseFloat(getComputedStyle(box.firstElementChild).objectPosition)/100,1);x0=c.x+c.W*.9487;y0=he.b-4}
  const ty=te.b+(big?w*.022:15),s=big?.86:.5,k=[te.r-(big?w*.06:34),ty+2],P=(...v)=>v.map((q,i)=>(k[i%2]+q*s).toFixed(1)).join(' '),gp=te.y-pa.b,l=te.x;
  // 前兩段接到六杯、鑽到紙底下；最後一段從紙的下緣出來，往左繞一圈，再沿著電話號碼底下拉到右邊
  let d=(big?`M${x0-3} ${y0-3}C${x0+16} ${y0+15} ${w-l*.75} ${y0+34} ${w-l*.7} ${lerp(he.b,fi.y,.42)}C${w-l*.66} ${lerp(he.b,fi.y,.78)} ${w-l*.2} ${lerp(he.b,fi.y,.7)} ${w+30} ${lerp(he.b,fi.y,.86)}`:`M${x0} ${y0}C${x0-10} ${y0+60} ${w-34} ${si.y-10} ${w-18} ${si.y+34}C${w-10} ${si.y+60} ${w} ${si.y+80} ${w+16} ${si.y+92}`)+`M-20 ${lerp(si.b,pa.y,.22)}C${w*.10} ${lerp(si.b,pa.y,.30)} ${w*.16} ${lerp(si.b,pa.y,.75)} ${w*.13+pa.x} ${pa.y+60}M${w*.7} ${pa.b-40}C${w*.7} ${pa.b+gp*.75} ${w*.42} ${pa.b+gp*.18} ${w*.2} ${pa.b+gp*.42}C${w*.02} ${pa.b+gp*.62} ${-l*.1} ${ty+l*.1} ${l+w*.05} ${ty+5}C${w*.3} ${ty-9} ${w*.5} ${ty+12} ${w*.66} ${ty+3}S${k[0]-30*s} ${ty+6} ${k}C${P(26,-50,96,-46,84,-6)}C${P(76,20,28,14,0,0)}C${P(-30,-50,-92,-40,-80,0)}C${P(-70,24,-24,14,0,0)}C${P(10,22,4,44,-12,62)}`;
  const d2=`M${k}C${P(10,16,34,24,40,56)}`,t=big?Math.max(12,w*.0112):9.5,g=(c,o)=>[d,d2].map(q=>`<path d="${q}" stroke="${c}" stroke-width="${o}"/>`).join('');
  S.setAttribute('viewBox',`0 0 ${w} ${h}`);
  // 一股一股斜的棉線，和影片裡那條一樣是右下斜；分段量、每點只量一次，點杯子時重畫才不會卡
  let A='',B='';(d+d2).match(/M[^M]+/g).forEach(q=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',q);const n=Math.max(2,Math.floor(p.getTotalLength()/(t*.52))),Q=Array.from({length:n},(_,i)=>p.getPointAtLength(i*t*.52));
    Q.forEach((a,i)=>{const b=Q[Math.min(i+1,n-1)],c=Q[Math.max(i-1,0)],k=Math.hypot(b.x-c.x,b.y-c.y)||1,x=(b.x-c.x)/k,y=(b.y-c.y)/k,u=(x*.30-y*.33)*t,v=(y*.30+x*.33)*t;A+=`M${(a.x-u).toFixed(1)} ${(a.y-v).toFixed(1)}l${(2*u).toFixed(1)} ${(2*v).toFixed(1)}`;B+=`M${(a.x-u*.95+x*t*.13).toFixed(1)} ${(a.y-v*.95+y*t*.13).toFixed(1)}l${(u*.9).toFixed(1)} ${(v*.9).toFixed(1)}`})});
  S.innerHTML=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g opacity=".16" transform="translate(2 6)">${g('#7A3B00',t*1.15)}${g('#7A3B00',t*.8)}</g>${g('#B02216',t)}<path d="${A}" stroke="#B02216" stroke-width="${t*.5}"/><path d="${A}" stroke="#DB3829" stroke-width="${t*.40}"/><path d="${B}" stroke="#F07C70" stroke-width="${t*.13}" opacity=".85"/></g>`};
new ResizeObserver(draw).observe(mn);document.fonts?.ready.then(draw);
