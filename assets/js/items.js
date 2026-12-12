/* Kids Corner v3.6: one shared list of every lesson, quiz and game, grouped into categories. */
var IT=[];
LESSONS.forEach(function(l){
 IT.push({p:LPIC[l.id],k:"lesson",c:l.c,s:l.s,t:l.t,d:l.d,e:l.e,m:l.m,h:"lesson.html?id="+l.id});
 IT.push({p:LPIC[l.id],k:"game",c:l.c,s:l.s,t:l.t+" Quiz",d:"10 or more questions. Pick 10, 15, 20 or 30 and win stars.",e:"🎮",m:"3 min",h:l.id==="c2-tables"?"tables-quiz.html":"lesson.html?id="+l.id+"&play=1"});
});
LESSONS.forEach(function(l){IT.push({p:LPIC[l.id],k:"class",c:l.c,s:l.s,t:l.t+" – Class",d:"Join Kiki and Miki at the blackboard. 12 or more boards. Read it aloud and win stars.",e:"🏫",m:"5 min",h:"lesson.html?id="+l.id+"&class=1"})});
[["kg","KG"],["ukg","UKG"],["c1","Class 1"]].forEach(function(x){
 IT.push({p:"treasure-box",k:"game",c:x[0],s:"gk",t:"Picture Games – "+x[1],d:"38 picture games with sound, English and Hindi. Pick any game.",e:"🖼️",m:"Many",h:"games.html"});
});
IT.push({p:"story-boy.webp",k:"game",c:"c2",s:"gk",t:"Where is the Water? – Story Game",d:"A boy and a girl chat with voice and pictures. Follow the water from the pot to the whole world.",e:"💬",m:"3 min",h:"story-chat.html"});
var COL={},SC={},CATS=[];
CL.forEach(function(x){COL[x.id]=x;CATS.push({id:x.id,type:"class",n:x.n,e:x.e,img:x.img,c:x.c,d:x.s,f:function(i){return i.c===x.id}})});
SJ.forEach(function(x){SC[x.id]=x;CATS.push({id:x.id,type:"subject",n:x.n,e:x.e,img:x.img,c:x.c,d:"All "+x.n+" lessons and games",f:function(i){return i.s===x.id}})});
[["picgames","Picture Games","🖼️","#ff6b6b","Pictures, sound and stars",function(i){return i.h==="games.html"},"treasure-box.png"],
 ["classroom","Classroom","🏫","#1f4d3a","Blackboard class with Kiki and Miki",function(i){return i.k==="class"},"ic-board.webp"],
 ["quiz","Quiz Games","🎮","#22a559","Quick quizzes with a voice",function(i){return i.k==="game"&&i.h!=="games.html"&&i.h!=="story-chat.html"},"badge-trophy.png"],
 ["lessons","Lessons","📖","#3b82f6","Short lessons with pictures",function(i){return i.k==="lesson"},"badge-book.png"],
 ["tables","Tables","✖️","#8b5cf6","Tables 2 to 10",function(i){return /tables/.test(i.h)},"ic-tables.webp"],
 ["stories","Stories","💬","#ec4899","Story games with two voices",function(i){return i.h==="story-chat.html"},"story-boy.webp"]
].forEach(function(x){CATS.push({id:x[0],type:"special",n:x[1],e:x[2],img:x[6],c:x[3],d:x[4],f:x[5]})});
function catById(id){for(var i=0;i<CATS.length;i++)if(CATS[i].id===id)return CATS[i];return null}
function catItems(id,sub){var c=catById(id);return c?IT.filter(function(i){return c.f(i)&&(!sub||i.s===sub)}):[]}
var KIND={game:["Play","Game","badge-rocket.png"],"class":["Join","Class","ic-board.webp"],lesson:["Watch","Lesson","badge-book.png"]};
function picFile(p){return p?(/\./.test(p)?p:p+".png"):""}
function cardHtml(i){var c=COL[i.c],k=KIND[i.k]||KIND.lesson,s=SC[i.s],pic=picFile(i.p)||c.img||"badge-star.png";
 return '<article class="card kcc" style="--c:'+c.c+'"><div class="art" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i><span class="tg">'+(c.img?'<img src="assets/kids/'+c.img+'" alt="">':'')+c.n+'</span><span class="orb"><img class="artimg" src="assets/kids/'+pic+'" alt="" width="96" height="96" loading="lazy"></span><span class="pl"><img src="assets/kids/'+k[2]+'" alt=""></span></div><div class="body"><h3>'+i.t+'</h3><p>'+i.d+'</p><div class="meta"><span class="kcchips"><span class="kcchip k"><img src="assets/kids/'+k[2]+'" alt="">'+k[1]+'</span><span class="kcchip">'+(s.img?'<img src="assets/kids/'+s.img+'" alt="">':'')+s.n+'</span><span class="kcchip">'+i.m+'</span></span><a class="play" href="'+i.h+'">'+k[0]+' ›</a></div></div></article>'}
