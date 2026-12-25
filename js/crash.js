// ====== ضع روابط التحميل هنا ======
// مثال لملف داخل الفولدر: "downloads/crash.apk"  أو رابط كامل يبدأ بـ https://
const ANDROID_LINK = "downloads/crash.apk";
const IOS_LINK = "";
// ==================================
const T = {
  "en": {
    "back": "Back",
    "android": "Download for Android",
    "ios": "iPhone, coming soon",
    "soon": "The download link is coming soon",
    "go": "Your download is starting",
    "inside": "What’s inside",
    "how": "How to start",
    "lead": "Take off, watch the number climb and see how long you can stay before the boom. Virtual balance only, no real money.",
    "features": [
      [
        "✈️",
        "A yellow plane that flies every round"
      ],
      [
        "📈",
        "A number that keeps climbing"
      ],
      [
        "💥",
        "A big explosion you never see coming"
      ]
    ],
    "steps": [
      "Download the app",
      "Install and open it",
      "Create your account and take off"
    ]
  },
  "ar": {
    "back": "رجوع",
    "android": "تحميل للأندرويد",
    "ios": "الآيفون قريباً",
    "soon": "رابط التحميل هينزل قريب",
    "go": "التحميل هيبدأ دلوقتي",
    "inside": "جوه اللعبة",
    "how": "تبدأ إزاي",
    "lead": "اقلع وشوف الرقم بيعلى، وشوف هتستنى لحد فين قبل الانفجار. برصيد وهمي بس، مفيش فلوس حقيقية.",
    "features": [
      [
        "✈️",
        "طيارة صفرا بتطير كل جولة"
      ],
      [
        "📈",
        "رقم بيعلى ومابيقفش"
      ],
      [
        "💥",
        "انفجار كبير بيفاجئك"
      ]
    ],
    "steps": [
      "نزّل التطبيق",
      "ثبّته وافتحه",
      "اعمل حسابك واقلع"
    ]
  }
};
const ORB = "✈️";
const $ = s => document.querySelector(s), R = document.documentElement;
const save=(k,v)=>{try{localStorage[k]=v}catch(e){}}, load=k=>{try{return localStorage[k]}catch(e){}};
let L = load("l") || "en", tm;

function lang(l){
  L=l; R.lang=l; R.dir=l=="ar"?"rtl":"ltr"; save("l",l);
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=T[l][e.dataset.t]);
  $("#features").innerHTML=T[l].features.map(f=>`<li><b>${f[0]}</b>${f[1]}</li>`).join("");
  $("#steps").innerHTML=T[l].steps.map((s,i)=>`<li><b>${i+1}</b>${s}</li>`).join("");
}
$("#lang").onclick=()=>lang(L=="en"?"ar":"en");
const icon=()=>$("#theme").textContent=R.dataset.theme=="dark"?"☀️":"🌙";
R.dataset.theme=load("t")||"light"; icon();
$("#theme").onclick=()=>{R.dataset.theme=R.dataset.theme=="dark"?"light":"dark";save("t",R.dataset.theme);icon()};
lang(L);

// التحميل
function toast(m){$("#toast").textContent=m;$("#toast").className="on";clearTimeout(tm);tm=setTimeout(()=>$("#toast").className="",2500)}
[["#android",ANDROID_LINK],["#ios",IOS_LINK]].forEach(([id,link])=>{
  const a=$(id); a.href=link||"#";
  if(link && !link.startsWith("http")) a.download="";
  a.addEventListener("click",e=>{
    if(!link){e.preventDefault();toast(T[L].soon);return}
    burst(e.clientX,e.clientY,150);toast(T[L].go);
  });
});

// الخلفية المتحركة والمفرقعات
const c=$("#sky"),g=c.getContext("2d"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const COL=["#ffd21f","#e8262f","#12c2ff","#ff4fa3"];
let parts=[];
function size(){c.width=innerWidth;c.height=innerHeight}addEventListener("resize",size);size();
const flyers=Array.from({length:14},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,v:20+Math.random()*60,s:18+Math.random()*26}));
function burst(x,y,n){if(calm)return;for(let i=0;i<n&&parts.length<400;i++){const a=Math.random()*7,v=Math.random()*9;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,l:1,c:COL[i%4]})}}
addEventListener("pointerdown",e=>{if(!e.target.closest("a,button"))burst(e.clientX,e.clientY,30)});
$("#stage").onpointermove=e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.transform=`perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*30}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*30}deg)`};
$("#stage").onpointerleave=e=>e.currentTarget.style.transform="";
(function draw(){
  g.clearRect(0,0,c.width,c.height);
  g.globalAlpha=.45;
  flyers.forEach(f=>{if(!calm)f.y-=f.v/60;if(f.y<-40){f.y=c.height+40;f.x=Math.random()*c.width}g.font=f.s+"px serif";g.fillText(ORB,f.x,f.y)});
  parts=parts.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.25;p.l-=.014;if(p.l<=0)return false;g.globalAlpha=p.l;g.fillStyle=p.c;g.fillRect(p.x,p.y,9,6);return true});
  g.globalAlpha=1;requestAnimationFrame(draw);
})();
