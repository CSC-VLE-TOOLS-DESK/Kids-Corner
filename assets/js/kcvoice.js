/* Kids Corner v3.12: ONE female voice for lessons, tables and the class.
   Picks a female voice (Heera, Neerja, Swara, Kalpana, Zira, Google ... Female). If the computer has only a male voice,
   the pitch is raised so it sounds like a lady teacher. Used by Tables, Lessons and the Classroom. */
(function(){
var V=[];function lv(){try{V=speechSynthesis.getVoices()||[]}catch(e){}}
if("speechSynthesis" in window){lv();speechSynthesis.onvoiceschanged=lv}
var FEM=/female|zira|samantha|heera|veena|neerja|aria|jenny|karen|tessa|susan|priya|kalpana|swara|moira|fiona|victoria|hazel|libby|sonia|lekha|google/i,
MALE=/\bmale\b|david|mark|james|ravi|hemant|rishi|prabhat|guy|george|daniel|richard|alex|fred|ryan/i;
function isF(v){return !!v&&FEM.test(v.name)&&!MALE.test(String(v.name).replace(/female/ig,""))}
function pick(hi){var a=V.filter(function(v){return hi?/^hi/i.test(v.lang):/^en/i.test(v.lang)}),f=a.filter(isF);
 return f.filter(function(v){return /IN/i.test(v.lang)})[0]||f[0]||a.filter(function(v){return /IN/i.test(v.lang)&&!MALE.test(v.name)})[0]||a[0]||null}
function say(t,o){o=o||{};if(!("speechSynthesis" in window))return;
 try{if(!o.queue)speechSynthesis.cancel();var hi=o.lang==="hi",u=new SpeechSynthesisUtterance(String(t)),v=pick(hi);u.lang=hi?"hi-IN":"en-IN";if(v){u.voice=v;u.lang=v.lang}
  u.rate=o.rate||.9;u.pitch=o.pitch||(isF(v)?1.1:1.45);if(o.done){u.onend=o.done;u.onerror=o.done}speechSynthesis.speak(u)}catch(e){}}
window.KCVoice={say:say,pick:pick,isFemale:function(hi){return isF(pick(hi))}}})();
