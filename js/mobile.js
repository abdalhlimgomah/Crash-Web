// حركات زيادة للموبايل والتابلت (شاشات اللمس)
(function(){
if(!matchMedia("(pointer:coarse)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
const c=document.createElement("canvas");
c.style.cssText="position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:6";
document.body.append(c);
const g=c.getContext("2d"),COL=["#ffbc27","#ee3124","#12c2ff","#ff4fa3","#7dff6a"],ICONS=["✈️","⭐","✨","🎈","🪂","💥"];
let p=[],fly=[],next=0,fw=1,prev=0,lastY=scrollY;
const rnd=(a,b)=>a+Math.random()*(b-a);
function size(){c.width=innerWidth;c.height=innerHeight}size();addEventListener("resize",size);
function spark(x,y,n,v){for(let i=0;i<n&&p.length<220;i++){const a=rnd(0,7),s=rnd(30,v);p.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c:COL[i%5],r:rnd(2,5)})}}
// ذيل نار ورا الصابع
addEventListener("touchmove",e=>{const t=e.touches[0];spark(t.clientX,t.clientY,4,90)},{passive:true});
addEventListener("touchstart",e=>{const t=e.touches[0];spark(t.clientX,t.clientY,18,260)},{passive:true});
// شرار مع السحب لفوق وتحت
addEventListener("scroll",()=>{if(Math.abs(scrollY-lastY)>60){lastY=scrollY;spark(rnd(0,innerWidth),rnd(0,innerHeight),14,200)}},{passive:true});
(function draw(now){
  const d=Math.min((now-prev)/1000||0,.05);prev=now;
  g.clearRect(0,0,c.width,c.height);
  if((fw-=d)<0){fw=rnd(1,2.2);spark(rnd(40,c.width-40),rnd(80,c.height*.6),34,230)} // ألعاب نارية
  const home=!!document.getElementById("c"); // الرئيسية من غير ملصقات
  if(!home&&(next-=d)<0&&fly.length<7){next=rnd(.4,1);fly.push({x:rnd(10,c.width-30),y:c.height+30,v:rnd(60,150),i:ICONS[Math.floor(rnd(0,6))],s:rnd(18,34),a:rnd(0,7)})}
  fly=fly.filter(f=>{f.y-=f.v*d;f.a+=d*3;g.save();g.translate(f.x+Math.sin(f.a)*22,f.y);g.rotate(Math.sin(f.a)*.4);g.globalAlpha=.85;g.font=f.s+"px serif";g.fillText(f.i,0,0);g.restore();return f.y>-40});
  p=p.filter(q=>{q.l-=d*1.1;if(q.l<=0)return false;q.x+=q.vx*d;q.y+=q.vy*d;q.vy+=140*d;g.globalAlpha=q.l;g.fillStyle=q.c;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill();return true});
  g.globalAlpha=1;requestAnimationFrame(draw);
})(0);
// الكروت والأزرار بتتحرك لوحدها
const st=document.createElement("style");
st.textContent=".app,li{animation:sway 3.2s ease-in-out infinite alternate}.app:nth-of-type(2),li:nth-child(2n){animation-delay:-1.6s}@keyframes sway{from{rotate:-1.8deg;translate:0 -5px}to{rotate:1.8deg;translate:0 7px}}.appicon{filter:drop-shadow(0 0 16px #ffbc27)}h2{animation:pop 2s ease-in-out infinite}@keyframes pop{50%{scale:1.05}}";
document.head.append(st);
})();
