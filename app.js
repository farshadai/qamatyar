/* ==========================================================================
   قامت‌یار — ۷ حرکت اصلاحی، ۹۰۰ ثانیه
   داده‌ها از ExerciseCatalog پروژه اصلی (AI Studio) گرفته شده‌اند.
   ========================================================================== */

/* ---------- helpers ---------- */
var $ = function(id){ return document.getElementById(id); };
function fa(n){ return String(n).replace(/[0-9]/g, function(d){ return "۰۱۲۳۴۵۶۷۸۹"[+d]; }); }
function fmt(t){ t = Math.max(0, Math.round(t)); return (t<600?"0":"") + Math.floor(t/60) + ":" + (t%60<10?"0":"") + (t%60); }

/* ---------- 1. حرکات ---------- */
var EX = [
  {
    id:1, title:"گربه-شتر", en:"Cat-Cow", cat:"spine",
    timing:"۶۰ ثانیه پیوسته", short:"۱ دقیقه پیوسته",
    equip:"زیرانداز", goal:"گرم کردن مهره‌های کمر، کاهش خشکی و حس خواب‌رفتگی سمت راست.",
    how:"چهاردست‌وپا: مچ زیر شانه، زانو زیر لگن. با بازدم پشت را نرم به سمت سقف گرد کن و سر را رها کن؛ با دم فقط تا حالت صاف و خنثی برگردان. انتهای حرکت را به کمر فشار نده.",
    breath:"بازدم: گرد کردن پشت • دم: برگشت به خنثی",
    key:"در انتهای حرکت کمر را گود نکن؛ فقط تا حالت خنثی برگرد.",
    fixes:["مچ‌ها عمود زیر شانه","شانه‌ها دور از گوش","دم و بازدم آرام"],
    mistakes:["رها کردن شکم و گود کردن کمر","اجرای سریع","قفل کردن آرنج"],
    fig:0
  },
  {
    id:2, title:"کشش سینه در چارچوب در", en:"Doorway Pec Stretch", cat:"chest",
    timing:"۲ ست × ۳۰ ثانیه + ۱۵ ثانیه استراحت", short:"۲ ست × ۳۰ ثانیه",
    equip:"چارچوب در", goal:"باز کردن شانه‌های جمع‌شده به جلو.",
    how:"در چارچوب در بایست، ساعدها را با زاویه ۹۰ درجه روی لبه بگذار (آرنج هم‌سطح شانه). یک پا نیم‌گام جلو و قفسه سینه را خیلی آرام جلو ببر تا کشش در جلوی سینه حس شود. شکم را سفت نگه دار تا کمر قوس برندارد.",
    breath:"تنفس آرام؛ با هر بازدم سینه رها شود",
    key:"آرنج‌ها هم‌سطح شانه و شکم سفت — وگرنه کشش به کمر می‌رود.",
    fixes:["آرنج ۹۰ درجه","شکم سفت","چانه جلو نرود"],
    mistakes:["خم کردن کمر به جای سینه","کشش دردناک در مفصل شانه","جلو دادن سر"],
    fig:1
  },
  {
    id:3, title:"باز کردن پشت روی حوله", en:"Thoracic Extension", cat:"spine",
    timing:"۲ دقیقه پیوسته", short:"۲ دقیقه پیوسته",
    equip:"حوله لوله‌شده + زیرانداز", goal:"کاهش قوز سینه‌ای و افزایش انعطاف بالای پشت.",
    how:"حوله را سفت لوله کن و عرضی روی زمین بگذار. طوری به پشت دراز بکش که حوله دقیقاً زیر وسط کتف‌ها باشد (نه زیر گودی کمر). زانوها خم و کف پا روی زمین؛ دست‌ها پشت سر. با هر بازدم بگذار سینه روی حوله باز شود.",
    breath:"دم عمیق در سینه • بازدم طولانی",
    key:"محل حوله حیاتی است: زیر وسط کتف‌ها، هرگز زیر گودی کمر.",
    fixes:["زانو خم، پا روی زمین","دست‌ها پشت سر","بازدم طولانی"],
    mistakes:["حوله زیر گودی کمر","کشیدن گردن با دست","صاف کردن پاها"],
    fig:2
  },
  {
    id:4, title:"حشره مرده ساده (تماس پاشنه)", en:"Modified Dead Bug", cat:"core",
    timing:"۳ ست × ۴۵ ثانیه + ۱۵ ثانیه استراحت", short:"۳ ست × ۴۵ ثانیه",
    equip:"زیرانداز", goal:"تقویت شکم عمقی و برداشتن بار از عضله سمت راست کمر.",
    how:"به پشت بخواب و با چرخش لگن گودی کمر را کامل به زمین بچسبان (بدون فشار!). هر دو پا بالا: ران عمود، زانو ۹۰ درجه، دست‌ها رو به سقف. یک پاشنه را خیلی آرام پایین ببر و برگردان — فقط تا جایی که کمر به زمین چسبیده بماند.",
    breath:"بازدم هنگام پایین بردن • دم هنگام بالا آوردن",
    key:"اگر کمر از زمین جدا شد، پا را کمتر پایین ببر.",
    fixes:["کمر چسبیده به زمین","ران ۹۰ درجه","حرکت آرام"],
    mistakes:["پایین بردن زیاد پا","کشیدن گردن","سرعت زیاد"],
    fig:3
  },
  {
    id:5, title:"پل باسن با حوله بین زانوها", en:"Glute Bridge", cat:"core",
    timing:"۳ ست × ۴۵ ثانیه (۱۰ تکرار، ۲ ثانیه مکث)", short:"۳ ست × ۴۵ ثانیه",
    equip:"حوله یا بالش کوچک", goal:"تقویت باسن و متقارن نگه داشتن لگن و کمر.",
    how:"به پشت بخواب، زانوها خم، کف پا روی زمین. حوله تاشده را بین زانوها بگذار و در تمام حرکت ملایم به آن فشار بده. باسن را بالا بیاور تا شانه تا زانو یک خط صاف شود — بالاتر نرو. ۲ ثانیه مکث و آرام پایین بیا. اگر درد داشتی ارتفاع را کم کن.",
    breath:"بازدم بالا • ۲ ثانیه مکث • دم پایین",
    key:"خط صاف، نه قوس؛ حوله بین زانوها باعث فعال‌شدن باسن می‌شود.",
    fixes:["فشار ملایم به حوله","قوس کمر نده","پایین آمدن آرام"],
    mistakes:["بالا آمدن بیش از حد","قوس کمر","جدا کردن زانو از حوله"],
    fig:4
  },
  {
    id:6, title:"کشش ایستاده خم‌کننده لگن", en:"Standing Hip Flexor Stretch", cat:"core",
    timing:"۲ ست × ۳۰ ثانیه هر پا (۱۰ ثانیه تعویض)", short:"۲ ست هر پا",
    equip:"دیوار یا صندلی برای تعادل", goal:"رفع کشش جلوی ران، بدون فشار روی کشکک زانو.",
    how:"به جای زانو زدن، در گام بلند (لانژ کم‌عمق) بایست و دستت را به دیوار بگیر. لگن رو به جلو، اول باسن پای عقب را سفت کن، بعد فقط چند سانتی‌متر وزن را جلو بده. زانو جزئی خم بماند.",
    breath:"تنفس آرام در حالت کشش",
    key:"اول باسن پای عقب را سفت کن تا لگن عقب بچرخد — بعد جلو برو.",
    fixes:["لگن رو به جلو","زانو جزئی خم","دست روی دیوار"],
    mistakes:["چرخش لگن به طرفین","جلو رفتن زیاد","قفل کردن زانو"],
    fig:5
  },
  {
    id:7, title:"سر خوردن ساعد روی دیوار", en:"Forearm Wall Slide", cat:"chest",
    timing:"۳ ست × ۳۰ ثانیه (۱۰ تکرار) + ۱۰ ثانیه", short:"۳ ست × ۳۰ ثانیه",
    equip:"دیوار", goal:"تقویت کتف و اصلاح قوز بدون فشار به کمر پایین.",
    how:"روبه‌روی دیوار بایست، زانو جزئی شل، شکم کمی سفت. ساعدها را عمودی و موازی روی دیوار بگذار (آرنج هم‌سطح شانه). ساعد را آرام بالا سر بده و هم‌زمان کتف‌ها را پایین و نزدیک هم نگه دار، بعد آرام پایین بیا.",
    breath:"بازدم هنگام بالا سر دادن ساعد",
    key:"کمر و سر به دیوار نمی‌چسبند؛ فقط ساعدها روی دیوارند.",
    fixes:["ساعد عمودی","کتف پایین","شکم کمی سفت"],
    mistakes:["قوس دادن کمر","چسباندن شکم به دیوار","شانه به سمت گوش"],
    fig:6
  }
];

/* ---------- 2. تایم‌لاین ۹۰۰ ثانیه ---------- */
function seg(ex, type, sec, label, cue, set, totalSets){
  return {ex:ex, type:type, sec:sec, label:label, cue:cue, set:set||0, totalSets:totalSets||0};
}
var SEG = [];
(function build(){
  var i;
  /* 1: cat-cow 60 */
  SEG.push(seg(0,"work",60,"اجرای پیوسته","بازدم: گرد کردن پشت • دم: برگشت به خنثی"));
  /* 2: 2 x (30 work + 15 rest) */
  for (i = 1; i <= 2; i++){
    SEG.push(seg(1,"work",30,"ست " + fa(i) + " از ۲ • کشش سینه",
      i === 1 ? "پای راست نیم‌گام جلو • آرنج هم‌سطح شانه • شکم سفت"
              : "پای چپ نیم‌گام جلو • سینه آرام جلو • بدون قوس کمر", i, 2));
    SEG.push(seg(1,"rest",15, i === 1 ? "استراحت و جابه‌جایی" : "آماده شدن برای مرحله ۳",
      i === 1 ? "دست‌ها پایین، شانه‌ها رها، برای ست ۲ آماده شو."
              : "حوله لوله‌شده را عرضی روی زیرانداز آماده کن.", i, 2));
  }
  /* 3: thoracic 120 */
  SEG.push(seg(2,"work",120,"۲ دقیقه پیوسته با تنفس عمیق","حوله زیر وسط کتف‌ها • با هر بازدم سینه را باز کن"));
  /* 4: dead bug 3 x (45 + 15) */
  for (i = 1; i <= 3; i++){
    SEG.push(seg(3,"work",45,"ست " + fa(i) + " از ۳ • تماس پاشنه",
      "کمر چسبیده به زمین • پاشنه را آرام و متناوب پایین ببر (۸ تا ۱۰ تکرار هر پا)", i, 3));
    SEG.push(seg(3,"rest",15, i < 3 ? "استراحت بین ست‌ها" : "آماده شدن برای پل باسن",
      i < 3 ? "پاها را رها کن و نفس بگیر." : "حوله کوچک یا بالش را بین زانوها آماده کن.", i, 3));
  }
  /* 5: glute bridge 3 x (45 + 15) */
  for (i = 1; i <= 3; i++){
    SEG.push(seg(4,"work",45,"ست " + fa(i) + " از ۳ • ۱۰ تکرار",
      "فشار ملایم به حوله بین زانوها • خط صاف شانه تا زانو • ۲ ثانیه مکث بالا", i, 3));
    SEG.push(seg(4,"rest",15, i < 3 ? "استراحت بین ست‌ها" : "استراحت و ایستادن برای مرحله ۶",
      i < 3 ? "لگن را روی زمین رها کن و نفس بکش." : "آرام بلند شو و برای کشش ایستاده آماده شو.", i, 3));
  }
  /* 6: standing hip flexor 150 */
  var seq = [
    ["work",30,"ست ۱ از ۲ • پای راست عقب"],
    ["switch",10,"تغییر پا • آماده شدن برای پای چپ"],
    ["work",30,"ست ۱ از ۲ • پای چپ عقب"],
    ["switch",10,"تغییر پا • آماده شدن برای ست ۲"],
    ["work",30,"ست ۲ از ۲ • پای راست عقب"],
    ["switch",10,"تغییر پا • آخرین کشش پای چپ"],
    ["work",30,"ست ۲ از ۲ • پای چپ عقب"]
  ];
  seq.forEach(function(s, k){
    var isWork = s[0] === "work";
    SEG.push(seg(5, s[0], s[1], s[2],
      isWork ? "لانژ کم‌عمق • اول باسن پای عقب را سفت کن، بعد چند سانتی‌متر جلو"
             : "آرام پاها را جابه‌جا کن و لگن را صاف رو به جلو تنظیم کن.", k <= 2 ? 1 : 2, 2));
  });
  /* 7: wall slide 3 x (30 + 10) */
  for (i = 1; i <= 3; i++){
    SEG.push(seg(6,"work",30,"ست " + fa(i) + " از ۳ • ۱۰ تکرار آرام",
      "ساعدها موازی دیوار • آرام بالا سر بده • کتف پایین و نزدیک هم", i, 3));
    SEG.push(seg(6,"rest",10, i < 3 ? "استراحت بین ست‌ها" : "رهاسازی پایانی",
      i < 3 ? "دست‌ها آزاد و شانه‌ها را تکان بده." : "نفس عمیق بکش؛ برنامه ۱۵ دقیقه‌ای کامل شد!", i, 3));
  }
})();
var TOTAL = SEG.reduce(function(a,s){ return a + s.sec; }, 0);
var before = [0];
SEG.forEach(function(s, i){ before[i+1] = before[i] + s.sec; });

/* ---------- 3. موشن‌های SVG ---------- */
/* تصویرهای اصلی هر حرکت، از PDF «برنامه نهایی اصلاحی» استخراج شده‌اند */
var ART = function(i){
  return '<img src="img/ex' + i + '.png" alt="" class="art" loading="lazy">';
};
var FIG = [
  ART(1), ART(2), ART(3), ART(4), ART(5), ART(6), ART(7)
];

/* ---------- 4. صدا ---------- */
var ac = null, liveNodes = [], pendingIds = [], armed = false;
function ctx(){
  if (!ac){ var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { ac = new C(); } catch(e){ return null; } }
  return ac;
}
function clearPending(){ pendingIds.forEach(function(id){ clearTimeout(id); }); pendingIds = []; }
function later(fn, ms){ var id = setTimeout(function(){ pendingIds = pendingIds.filter(function(x){ return x !== id; }); fn(); }, ms); pendingIds.push(id); }
function mayPlay(){ return armed && (s.mode === "work" || s.mode === "rest" || s.mode === "switch"); }
function tone(freq, ms, vol){
  if (!mayPlay()) return;
  var c = ctx(); if (!c) return;
  if (c.state === "suspended") c.resume();
  var t0 = c.currentTime, o = c.createOscillator(), g = c.createGain();
  o.type = "triangle"; o.frequency.value = freq;
  o.connect(g); g.connect(c.destination);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol || .22, t0 + .02);
  g.gain.exponentialRampToValueAtTime(.0008, t0 + ms/1000);
  o.start(t0); o.stop(t0 + ms/1000 + .05);
  liveNodes.push(o);
  o.onended = function(){ liveNodes = liveNodes.filter(function(x){ return x !== o; }); };
}
function chimeDone(){ tone(880,180); later(function(){ tone(700,180); },230); later(function(){ tone(560,300); },470); }
function chimeGo(){ tone(600,140); later(function(){ tone(940,240); },190); }
function chimeFinish(){ [523,659,784,1046].forEach(function(f,i){ later(function(){ tone(f,300); }, i*220); }); }
function silenceAll(){
  clearPending();
  var c = ctx();
  liveNodes.forEach(function(o){ try { o.stop(c ? c.currentTime : 0); } catch(e){} });
  liveNodes = [];
}

/* ---------- 5. حالت ---------- */
var s = { idx:0, mode:"ready", left:0, total:0, timer:null, prevMode:null, doneSec:0 };
var endAt = 0, lastBeep = -1;

function cur(){ return SEG[s.idx] || SEG[SEG.length-1]; }
function exOf(segI){ return EX[SEG[segI].ex]; }

/* ---------- 6. رندر ---------- */
function render(){
  var c = cur(), e = exOf(s.idx), idle = (s.mode === "ready" || s.mode === "done");

  /* پنل بالا */
  $("exName").textContent = e.title;
  $("exEn").textContent = e.en;
  $("segLabel").textContent = c.label;
  $("cue").textContent = c.cue;
  $("exNum").textContent = fa(e.id) + " از ۷";
  $("mini").innerHTML = FIG[e.fig];

  var sec = idle ? (s.mode === "done" ? 0 : c.sec) : s.left;
  $("clock").textContent = fmt(sec);
  $("phase").textContent = s.mode === "work" ? "🟢 انجام بده"
    : s.mode === "rest" ? "🔵 استراحت"
    : s.mode === "switch" ? "🔄 تغییر پا"
    : s.mode === "paused" ? "⏸ متوقف"
    : s.mode === "done" ? "🎉 تمام شد" : "آماده";
  $("phase").className = "phase" + (s.mode === "rest" || s.mode === "switch" ? " rest" : "");
  var st = $("stayOn");
  if (st) st.hidden = !(s.mode === "work" || s.mode === "rest" || s.mode === "switch" || s.mode === "paused");

  /* حلقه پیشرفت */
  var C = 2 * Math.PI * 52, total = s.total || c.sec;
  var frac = idle ? 0 : (total ? 1 - s.left / total : 0);
  $("ringFg").style.strokeDasharray = C;
  $("ringFg").style.strokeDashoffset = (C * (1 - frac)).toFixed(1);
  $("ringFg").setAttribute("stroke", s.mode === "rest" || s.mode === "switch" ? "#5aa9ff" : "#35d0a5");

  /* نوار کل برنامه */
  var elapsed = idle ? (s.mode === "done" ? TOTAL : 0) : before[s.idx] + (total - s.left);
  $("barFill").style.width = Math.max(0, Math.min(100, elapsed / TOTAL * 100)).toFixed(2) + "%";
  $("barTxt").textContent = fmt(elapsed) + " / " + fmt(TOTAL) + " • حدوداً " + fa(Math.max(0, Math.round((TOTAL - elapsed)/60))) + " دقیقه مانده";

  /* فهرست ۷ حرکت */
  var list = $("exList"); list.innerHTML = "";
  EX.forEach(function(x, i){
    var d = document.createElement("button");
    d.className = "chip" + (i === s.idx ? " on" : "") + (i < s.idx || s.mode === "done" ? " past" : "");
    d.innerHTML = "<b>" + fa(x.id) + "</b> " + x.title;
    d.onclick = function(){ jumpTo(i); };
    list.appendChild(d);
  });

  $("btnMain").textContent = (s.mode === "work" || s.mode === "rest" || s.mode === "switch") ? "مکث"
    : (s.mode === "paused" ? "ادامه" : (s.mode === "done" ? "از نو" : "شروع"));
  $("btnSkip").disabled = idle;
}

/* ---------- 7. تایمر ---------- */
function tick(){
  if (s.mode !== "work" && s.mode !== "rest" && s.mode !== "switch") return;
  s.left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
  if (s.left <= 0){ phaseEnd(); return; }
  if (s.left <= 3 && s.left !== lastBeep){ lastBeep = s.left; tone(520 + (3 - s.left) * 90, 70, .1); }
  render();
}
function startSeg(i){
  var c = SEG[i];
  clearInterval(s.timer);
  s.idx = i; s.left = c.sec; s.total = c.sec;
  s.mode = c.type;            /* work | rest | switch */
  endAt = Date.now() + c.sec * 1000;
  lastBeep = -1;
  s.timer = setInterval(tick, 250);
  render();
}
function phaseEnd(){
  clearInterval(s.timer); s.timer = null;
  if (s.idx < SEG.length - 1){
    var next = SEG[s.idx + 1];
    var newEx = next.ex !== cur().ex;
    if (next.type === "work"){ chimeGo(); } else { chimeDone(); }
    toast(newEx ? "➡️ حرکت بعدی: " + EX[next.ex].title : (next.type === "work" ? "▶ " + next.label : "✔ " + next.label));
    startSeg(s.idx + 1);
  } else {
    s.mode = "done"; s.left = 0; s.total = 0;
    saveDone(); chimeFinish(); releaseWake();
    toast("🎉 ۱۵ دقیقه کامل شد — آفرین!");
    render();
  }
}

/* ---------- 8. دکمه‌ها ---------- */
$("btnMain").onclick = function(){
  if (s.mode === "work" || s.mode === "rest" || s.mode === "switch"){
    /* مکث: صدا قطع، صفحه آزاد که خاموش بشه */
    s.left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
    s.prevMode = s.mode; s.mode = "paused";
    clearInterval(s.timer); s.timer = null; silenceAll(); releaseWake(); render(); return;
  }
  if (s.mode === "paused"){
    s.mode = s.prevMode; s.prevMode = null;
    endAt = Date.now() + s.left * 1000; lastBeep = -1;
    s.timer = setInterval(tick, 250);
    acquireWake(); render(); return;
  }
  armed = true;
  acquireWake();
  var c = ctx(); if (c && c.state === "suspended") c.resume();
  startSeg(0);
  chimeGo();
};
$("btnSkip").onclick = function(){
  if (s.mode === "ready" || s.mode === "done") return;
  silenceAll();
  if (s.idx < SEG.length - 1){ acquireWake(); startSeg(s.idx + 1); }
  else { s.mode = "done"; saveDone(); chimeFinish(); releaseWake(); render(); }
};
$("btnReset").onclick = function(){
  clearInterval(s.timer); silenceAll(); armed = false; releaseWake();
  s = { idx:0, mode:"ready", left:0, total:0, timer:null, prevMode:null };
  endAt = 0;
  render();
};
function jumpTo(exIdx){
  var i = SEG.findIndex(function(x){ return x.ex === exIdx; });
  if (i < 0) return;
  armed = true;
  acquireWake();
  var c = ctx(); if (c && c.state === "suspended") c.resume();
  silenceAll();
  startSeg(i);
}

/* ---------- 9. راهنما ---------- */
function buildGuide(){
  var box = $("guideList"); box.innerHTML = "";
  EX.forEach(function(x){
    var d = document.createElement("div");
    d.className = "gcard";
    d.innerHTML =
      '<div class="ghead"><div class="gthumb" onclick="zoom(\'' + 'img/ex' + x.id + '.png\')">' + FIG[x.fig] + '</div>'
      + '<div><h3>' + fa(x.id) + '. ' + x.title + '</h3>'
      + '<div class="meta">' + x.timing + ' • ' + x.equip + '</div>'
      + '<div class="goal">🎯 ' + x.goal + '</div></div></div>'
      + '<p>' + x.how + '</p>'
      + '<div class="tip">🫁 ' + x.breath + '</div>'
      + '<div class="key">🔑 ' + x.key + '</div>'
      + '<div class="rowlist"><div><b>چک‌لیست</b>' + x.fixes.map(function(f){ return "<span>✓ " + f + "</span>"; }).join("") + '</div>'
      + '<div><b>اشتباه رایج</b>' + x.mistakes.map(function(m){ return "<span>✕ " + m + "</span>"; }).join("") + '</div></div>'
      + '<button class="primary gobtn" data-ex="' + x.id + '">این حرکت را شروع کن</button>';
    box.appendChild(d);
  });
  Array.prototype.forEach.call(box.querySelectorAll(".gobtn"), function(b){
    b.onclick = function(){ tab("timer"); jumpTo(+b.getAttribute("data-ex") - 1); };
  });
}

/* ---------- 10. تب‌ها ---------- */
function tab(name){
  ["program","timer","guide"].forEach(function(t){
    $("view-" + t).hidden = (t !== name);
    $("tb-" + t).className = "tab" + (t === name ? " on" : "");
  });
  window.scrollTo(0, 0);
}
$("tb-program").onclick = function(){ tab("program"); };
$("tb-timer").onclick = function(){ tab("timer"); };
$("tb-guide").onclick = function(){ tab("guide"); };

/* ---------- 11. برنامه کلی ---------- */
function buildProgram(){
  var box = $("progList"); box.innerHTML = "";
  EX.forEach(function(x){
    var d = document.createElement("div");
    d.className = "pitem";
    d.innerHTML = '<div class="gthumb">' + FIG[x.fig] + '</div>'
      + '<div class="ptxt"><h3>' + fa(x.id) + '. ' + x.title + '</h3>'
      + '<div class="meta">' + x.timing + '</div>'
      + '<div class="goal">' + x.goal + '</div></div>';
    d.onclick = function(){ tab("guide"); };
    box.appendChild(d);
  });
  $("progTotal").textContent = fmt(TOTAL);
}

/* ---------- 12. ذخیره روزانه ---------- */
function todayKey(){
  var d = new Date();
  return "qamat_" + d.getFullYear() + "-" + (d.getMonth()+1) + "-" + d.getDate();
}
function saveDone(){ try { localStorage.setItem(todayKey(), "1"); } catch(e){} renderStreak(); }
function isDoneToday(){ try { return localStorage.getItem(todayKey()) === "1"; } catch(e){ return false; } }
function renderStreak(){
  var el = $("streak");
  if (!el) return;
  var n = 0, d = new Date();
  for (var i = 0; i < 60; i++){
    var k = "qamat_" + d.getFullYear() + "-" + (d.getMonth()+1) + "-" + d.getDate();
    var has = false;
    try { has = localStorage.getItem(k) === "1"; } catch(e){}
    if (i === 0 && !has){ d.setDate(d.getDate()-1); continue; }
    if (!has) break;
    n++; d.setDate(d.getDate()-1);
  }
  el.textContent = isDoneToday() ? "✅ امروز انجام شد • " + fa(n) + " روز پیاپی" : "⬜ امروز هنوز انجام نشده";
}

/* ---------- 13. toast ---------- */
var toastT = null;
function toast(msg){
  var t = $("toast"); t.textContent = msg; t.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(function(){ t.classList.remove("on"); }, 3500);
}

/* ---------- 14. بزرگ‌نمایی تصویر ---------- */
function zoom(src){
  var m = $("zoom");
  m.querySelector("img").src = src;
  m.hidden = false;
  m.onclick = function(){ m.hidden = true; };
}

/* ---------- 14b. صدا/پس‌زمینه ---------- */
/* با خاموش شدن صفحه یا رفتن به پس‌زمینه، تایمر «مکث» می‌شود و صدا قطع.
   (می‌خواهیم صفحه اصلاً خاموش نشود؛ اگر کسی دستی خاموش کرد، تایمر نباید
   بی‌صدا ادامه پیدا کند و کاربر گمراه شود.) */
document.addEventListener("visibilitychange", function(){
  if (document.hidden){
    silenceAll();
    if (s.mode === "work" || s.mode === "rest" || s.mode === "switch"){
      s.left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      s.prevMode = s.mode; s.mode = "paused";
      clearInterval(s.timer); s.timer = null; render();
    }
  }
});
window.addEventListener("pagehide", function(){ silenceAll(); releaseWake(); });

/* ---------- 15. PWA ---------- */
var deferredPrompt = null;
function isStandalone(){
  return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
}
window.addEventListener("beforeinstallprompt", function(e){
  e.preventDefault(); deferredPrompt = e;
  if (!isStandalone()) showInstall(true);
});
function showInstall(canPrompt){
  if (isStandalone()) return;
  $("installCard").hidden = false;
  $("btnInstall").hidden = !canPrompt;
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  $("instText").textContent = canPrompt
    ? "قامت‌یار را مثل یک برنامه روی صفحه اصلی نصب کن — بعدش آفلاین هم کار می‌کند."
    : (ios ? "در Safari: دکمه Share (مربع با فلش) ← Add to Home Screen"
           : "از منوی مرورگر (سه نقطه) ← Install app یا Add to Home screen");
}
$("btnInstall").onclick = function(){
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  deferredPrompt.userChoice.then(function(){ deferredPrompt = null; hideInstall(); });
};
$("btnInstClose").onclick = function(){ hideInstall(); };
function hideInstall(){ $("installCard").hidden = true; }
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(function(){});
setTimeout(function(){ if (!isStandalone() && !deferredPrompt) showInstall(false); }, 2500);

/* ---------- 16b. بیدار نگه‌داشتن صفحه ---------- */
/* دو روش: Screen Wake Lock (کروم اندروید ۸۴+) و ویدیوی نامرئی حلقه‌ای به‌عنوان پشتیبان.
   فقط وقتی تمرین فعال است روشن می‌شود و با مکث/پایان/خروج خاموش می‌شود. */
var wakeLock = null, wakeVideo = null, wakeTimer = null, wakeWanted = false;

function buildWakeVideo(){ return null; }   /* پشتیبان ویدیویی لازم نیست: Screen Wake Lock کافی است */

async function acquireWake(){
  wakeWanted = true;
  try {
    if ("wakeLock" in navigator && !wakeLock){
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", function(){ wakeLock = null; if (wakeWanted) reacquireSoon(); });
      return;
    }
  } catch(e){}
  /* مرورگر API را نداد → ویدیوی ۱ پیکسلی (در صورت وجود) به‌عنوان پشتیبان */
  var v = wakeVideo || buildWakeVideo();
  if (v) { try { await v.play(); } catch(e){ reacquireSoon(); } }
}
function reacquireSoon(){
  clearTimeout(wakeTimer);
  wakeTimer = setTimeout(function(){ if (wakeWanted) acquireWake(); }, 1500);
}
function releaseWake(){
  wakeWanted = false;
  clearTimeout(wakeTimer);
  if (wakeLock){ try { wakeLock.release(); } catch(e){} wakeLock = null; }
  if (wakeVideo){ try { wakeVideo.pause(); } catch(e){} }
}
/* وقتی کاربر برمی‌گردد به اپ، قفل صفحه را دوباره بگیر */
document.addEventListener("visibilitychange", function(){
  if (!document.hidden && wakeWanted) acquireWake();
});
window.addEventListener("focus", function(){ if (wakeWanted) acquireWake(); });

/* ---------- 16. boot ---------- */
buildGuide();
buildProgram();
render();
renderStreak();
if (isDoneToday()) toast("✅ امروز انجام دادی — چه خوب!");