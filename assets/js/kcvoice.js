/* Kids Corner v3.12: one lady (female) voice for Tables, Tables Quiz, Lessons and Class.
   API: KCVoice.say(text,{lang:"en"|"hi", rate, pitch, queue:true|false, done:fn}) and KCVoice.stop().
   Safe everywhere: if speech is not supported it does nothing (and still calls done). */
(function(){
 var V=[],FEM=/female|zira|samantha|heera|veena|neerja|aria|jenny|karen|tessa|susan|priya|kalpana|swara|moira|fiona|victoria|hazel|libby|sonia|lekha|google (uk english female|हिन्दी|hindi)/i;
 var ok=("speechSynthesis" in window)&&("SpeechSynthesisUtterance" in window);
 function load(){try{V=speechSynthesis.getVoices()||[]}catch(e){}}
 if(ok){load();try{speechSynthesis.addEventListener("voiceschanged",load)}catch(e){speechSynthesis.onvoiceschanged=load}}
 function pick(hi){
  var a=V.filter(function(v){return hi?/^hi/i.test(v.lang):/^en/i.test(v.lang)}),
      f=a.filter(function(v){return FEM.test(v.name)});
  return f.filter(function(v){return /IN/i.test(v.lang)})[0]||f[0]||a.filter(function(v){return /IN/i.test(v.lang)})[0]||a[0]||null}
 function say(t,o){
  o=o||{};var fin=false,tm,len=String(t||"").length;
  function done(){if(!fin){fin=true;clearTimeout(tm);if(o.done)try{o.done()}catch(e){}}}
  if(!ok||!t){if(o.done)setTimeout(done,300);return}
  try{
   if(!o.queue)speechSynthesis.cancel();
   var hi=o.lang==="hi",v=pick(hi),u=new SpeechSynthesisUtterance(String(t));
   u.lang=hi?"hi-IN":"en-IN";if(v){u.voice=v;u.lang=v.lang}
   u.rate=o.rate||.9;
   /* only a male-sounding or unknown voice gets a higher pitch, so it sounds like a lady teacher */
   u.pitch=o.pitch||((v&&FEM.test(v.name))?1.1:1.4);
   if(o.done){u.onend=done;u.onerror=done;tm=setTimeout(done,3500+len*140)}
   speechSynthesis.speak(u)
  }catch(e){done()}
 }
 function stop(){try{if(ok)speechSynthesis.cancel()}catch(e){}}
 window.KCVoice={say:say,stop:stop,pick:pick};
})();
