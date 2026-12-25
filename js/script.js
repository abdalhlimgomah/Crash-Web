const T={en:{h:"Fly high before it blows",sub:"A plane, a rising number, and one big bang. Touch the plane if you dare.",get:"Download the apps",two:"Two apps, one sky",d1:"The game. Take off, watch the number climb and feel your heart race until the plane explodes.",d2:"The companion app that completes your Crash experience.",soon:"The download link is coming soon",foot:"Crash plays with virtual balance only, not real money.",tape:"Take off ✈ Climb ✈ Boom 💥 ",other:"العربية"},
ar:{h:"طير لفوق قبل ما تنفجر",sub:"طيارة، ورقم بيعلى، وانفجار كبير. المس الطيارة لو تقدر.",get:"نزّل التطبيقين",two:"تطبيقين وسما واحدة",d1:"اللعبة. اقلع وشوف الرقم بيعلى وقلبك بيدق لحد ما الطيارة تنفجر.",d2:"التطبيق المكمّل اللي بيكمّل تجربتك مع Crash.",soon:"رابط التحميل هينزل قريب",foot:"لعبة Crash برصيد وهمي فقط، مش فلوس حقيقية.",tape:"اقلع ✈ اعلى ✈ بووم 💥 ",other:"English"}};
const $=s=>document.querySelector(s),R=document.documentElement;let L="en";
const save=(k,v)=>{try{localStorage[k]=v}catch(e){}},load=k=>{try{return localStorage[k]}catch(e){}};
function lang(l){L=l;R.lang=l;R.dir=l=="ar"?"rtl":"ltr";document.querySelectorAll("[data-t]").forEach(e=>e.textContent=T[l][e.dataset.t]);
$("#h").innerHTML=T[l].h.split(" ").map(w=>"<span>"+w+"</span>").join(" ");
const s=`<span dir="auto">${T[l].tape.repeat(6)}</span>`;$("#tape").innerHTML=s+s;$("#tape2").innerHTML=s+s;document.querySelectorAll("#lang i").forEach(e=>e.className=e.textContent.toLowerCase()==l?"on":"");save("l",l)}
$("#lang").onclick=()=>lang(L=="en"?"ar":"en");
const dark=()=>R.dataset.theme?R.dataset.theme=="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const icon=()=>$("#theme").textContent=dark()?"☀️":"🌙";
R.dataset.theme=load("t")||"light";icon();
$("#theme").onclick=()=>{R.dataset.theme=dark()?"light":"dark";save("t",R.dataset.theme);icon()};
lang(load("l")||"en");
document.querySelectorAll(".app").forEach(c=>{c.onpointermove=e=>{if(e.pointerType!="mouse")return;const r=c.getBoundingClientRect();c.style.transform=`perspective(800px) rotateY(${((e.clientX-r.left)/r.width-.5)*10}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*10}deg)`};c.onpointerleave=()=>c.style.transform=""});
const img=s=>{const i=new Image;i.src=s;return i},M=img("images/mountains_a.png"),P=img("images/plane.png"),S=img("images/shine.png"),B=img("images/crash.png");
const cv=$("#c"),g=cv.getContext("2d"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
let W,H,t=0,boom=-1,end=6,px=0,py=0,mx=-999,my=-999,dist=0,trail=[],last=0;
function size(){const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
addEventListener("resize",size);size();
cv.onpointermove=e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top};cv.onpointerleave=()=>mx=my=-999;
cv.onpointerdown=e=>{cv.onpointermove(e);if(boom<0&&Math.hypot(mx-px,my-py)<90){boom=0;blast(e.clientX,e.clientY)}};
const stars=Array.from({length:90},()=>[Math.random(),Math.random()*.6,Math.random()*6]);
function hills(speed,h,a){const w=Math.round(h*690/339),o=Math.round(dist*speed)%(w*2);g.globalAlpha=a;for(let i=0,x=-o;x<W;i++,x+=w){g.save();if(i%2){g.translate(x+w,0);g.scale(-1,1)}else g.translate(x,0);g.drawImage(M,0,H-h,w,h);g.restore()}g.globalAlpha=1}
function frame(now){const dt=Math.min((now-last)/1000||0,.05);last=now;
if(scrollY<H){const n=dark(),small=W<680;
const k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,n?"#070a24":"#12c2ff");k.addColorStop(1,n?"#3b2a63":"#fff0a8");g.fillStyle=k;g.fillRect(0,0,W,H);
if(n){g.fillStyle="#fff";for(const[x,y,p]of stars){g.globalAlpha=.4+.6*Math.abs(Math.sin(now/700+p));g.fillRect(x*W,y*H,2,2)}g.globalAlpha=1;g.beginPath();g.arc(W*.78,H*.2,34,0,7);g.fill()}
else{const s=Math.min(W,H)*.8*(1+Math.sin(now/900)*.05);g.drawImage(S,W*.75-s/2,H*.24-s/2,s,s)}
if(!calm){dist+=dt*(boom<0?60+t*25:15)}
hills(.4,H*.42,n?.3:.65);
const pw=small?150:240,ph=pw*.66;
if(boom<0){if(!calm)t+=dt;const p=Math.min(t/end,1);
let tx=W*(.12+.55*p),ty=H*((small?.74:.72)-(small?.12:.25)*p)+Math.sin(now/250)*7;
const d=Math.hypot(mx-tx,my-ty);if(d<160)ty+=(ty>my?1:-1)*(160-d)*.35;
px+=(tx-px)*.1||0;py+=(ty-py)*.1||0;
trail.push([px-pw*.4,py+8]);if(trail.length>40)trail.shift();
g.strokeStyle=n?"#ffbc27":"#ee3124";g.lineCap="round";trail.forEach((q,i)=>{q[0]-=dt*200;if(i){g.lineWidth=i/6;g.beginPath();g.moveTo(...trail[i-1]);g.lineTo(...q);g.stroke()}});
g.save();g.translate(px,py);g.rotate(-.15*p+Math.sin(now/300)*.03);g.drawImage(P,(Math.floor(now/25)%48)*(8000/48),0,8000/48,110,-pw/2,-ph/2,pw,ph);g.restore();
$("#mult").textContent=(1+t*t*.12).toFixed(2)+"x";$("#mult").className="x";
if(t>=end){boom=0;blast(px,py+cv.getBoundingClientRect().top)}}
else{boom+=dt;const f=Math.floor(boom*18),s=pw*1.8;if(f<25)g.drawImage(B,f*200,0,200,200,px-s/2,py-s/2,s,s);$("#mult").classList.add("boom");
if(boom>2.6){boom=-1;t=0;end=4+Math.random()*7;px=-pw;py=H*.75;trail=[]}}
hills(1,H*.2,1)}
requestAnimationFrame(frame)}
requestAnimationFrame(frame);

// الجنان: انفجارات، نجوم ورا الماوس، وطيارات طايرة في كل حتة
const F=document.createElement("canvas");F.id="fx";document.body.append(F);const f=F.getContext("2d");
let bits=[],booms=[],minis=[],prev=0,next=1;
const COL=["#ffbc27","#ee3124","#12c2ff","#ff4fa3","#7dff6a"];
function spark(x,y,n,v){for(let i=0;i<n&&bits.length<300;i++){const a=Math.random()*7,q=Math.random()*v;bits.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q,l:1,c:COL[i%5],s:4+Math.random()*7})}}
function blast(x,y){if(calm)return;spark(x,y,80,520);booms.push({x,y,a:0,s:260});document.querySelector(".hero").classList.add("shake");setTimeout(()=>document.querySelector(".hero").classList.remove("shake"),500)}
addEventListener("pointermove",e=>{if(!calm&&e.pointerType=="mouse")spark(e.clientX,e.clientY,1,60)});
addEventListener("pointerdown",e=>{if(calm||e.target.closest("button,a"))return;const i=minis.findIndex(m=>Math.hypot(m.x-e.clientX,m.y-e.clientY)<60);if(i>=0){blast(minis[i].x,minis[i].y);minis.splice(i,1)}else{spark(e.clientX,e.clientY,24,300);booms.push({x:e.clientX,y:e.clientY,a:0,s:110})}});
function fsize(){F.width=innerWidth;F.height=innerHeight}addEventListener("resize",fsize);fsize();
function crazy(now){const d=Math.min((now-prev)/1000||0,.05);prev=now;f.clearRect(0,0,F.width,F.height);
if(!calm&&(next-=d)<0&&minis.length<3){next=2+Math.random()*3;minis.push({x:-60,y:innerHeight*(.15+Math.random()*.7),v:120+Math.random()*180,p:Math.random()*7})}
minis=minis.filter(m=>{m.x+=m.v*d;const y=m.y+Math.sin(now/300+m.p)*30*d;m.y=y;f.drawImage(P,(Math.floor(now/25)%48)*(8000/48),0,8000/48,110,m.x-45,y-30,90,60);return m.x<F.width+60});
bits=bits.filter(b=>{b.l-=d*1.3;b.x+=b.vx*d;b.y+=b.vy*d;b.vy+=300*d;if(b.l<=0)return false;f.globalAlpha=b.l;f.fillStyle=b.c;f.fillRect(b.x,b.y,b.s,b.s*.6);return true});f.globalAlpha=1;
booms=booms.filter(b=>{b.a+=d;const n=Math.floor(b.a*22);if(n>24)return false;f.drawImage(B,n*200,0,200,200,b.x-b.s/2,b.y-b.s/2,b.s,b.s);return true});
requestAnimationFrame(crazy)}requestAnimationFrame(crazy);

// لعبة "انط" + أصوات
let jumped=0,best=+load("best")||0,ac,eng,vol;
const J={en:["Jump!","Jump before it blows","You escaped at ","Boom! Too late","Best "],ar:["انط!","انط قبل ما تنفجر","نطيت عند ","بووم! اتأخرت","أحسن رقم "]};
let msg=()=>J[L][1];
function ui(){if($("#jump").textContent!=J[L][0])$("#jump").textContent=J[L][0];$("#jump").disabled=jumped>0||boom>=0;const v=msg()+(best?" | "+J[L][4]+best.toFixed(2)+"x":"");if($("#score").textContent!=v)$("#score").textContent=v}
function tone(f,to,dur,type,g0){if(!ac||!vol)return;const o=ac.createOscillator(),a=ac.createGain(),n=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(to,n+dur);a.gain.setValueAtTime(g0,n);a.gain.exponentialRampToValueAtTime(.001,n+dur);o.connect(a).connect(ac.destination);o.start();o.stop(n+dur)}
$("#jump").onclick=()=>{if(boom>=0||jumped)return;jumped=1+t*t*.12;if(jumped>best){best=jumped;save("best",best)}const x=jumped.toFixed(2)+"x";msg=()=>J[L][2]+x;tone(400,1400,.35,"triangle",.3);if(!calm){const b=$("#jump").getBoundingClientRect();spark(b.x+b.width/2,b.y,60,450)}const c=cv.getBoundingClientRect(),m=document.createElement("div");m.className="chute";m.innerHTML="<b>"+x+"</b>🪂";m.style.left=c.left+Math.max(60,px)+"px";m.style.top=c.top+py-40+"px";document.body.append(m);setTimeout(()=>m.remove(),2400);navigator.vibrate&&navigator.vibrate(60)};
vol=load("snd")!="0";
const sndIcon=()=>$("#snd").textContent=vol?"🔊":"🔇";sndIcon();
function startSound(){if(!ac){ac=new AudioContext();eng=ac.createGain();const o=ac.createOscillator();o.type="sawtooth";o.frequency.value=70;eng.gain.value=0;o.connect(eng).connect(ac.destination);o.start();eng.o=o}if(ac.state!="running")ac.resume()}
// المتصفح مش بيسمح بالصوت غير بعد أول لمسة أو ضغطة
["pointerup","click","keydown"].forEach(n=>addEventListener(n,()=>{if(vol)startSound()},true));
$("#snd").onclick=()=>{vol=!vol;save("snd",vol?"1":"0");sndIcon();if(vol)startSound()};
document.addEventListener("visibilitychange",()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
let was=-1;
(function loop(){const b=boom>=0;
if(b&&was<0){tone(180,30,1,"square",.35);if(!jumped)msg=()=>J[L][3]}
if(!b&&was>=0){jumped=0;msg=()=>J[L][1]}
was=boom;if(eng){eng.gain.value=vol&&!b&&!document.hidden&&scrollY<H?.04:0;eng.o.frequency.value=70+t*18}
ui();requestAnimationFrame(loop)})();
