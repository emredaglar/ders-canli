function startBoard(platform){
 const E=engine(),root=document.getElementById("dc"),$=id=>id==="dc"?root:root.querySelector("#"+id),msg=t=>$("notice").textContent=t;
 const examples=Object.keys(E.demos),lines=()=>E.demos[$("lesson").value];let s=E.state("water",2),history=[],lock=false,timer=null,index=0,version=0,last=[],partial=null;
 const add=(id,arr)=>$(id).replaceChildren(...arr.map((a,j)=>new Option(a,id==="lesson"?a:j)));
 add("lesson",examples);add("step",lines());
 function paint(){
 const p=$("picture"),title=E.names[s.k][s.i],old=p.querySelector("svg");
 $("subject").textContent=E.subjects[s.k];$("title").textContent=s.k==="art"?s.title:title;
 if(s.k==="art"){const img=new Image();img.alt=s.title;img.src=s.image;p.replaceChildren(img)}
 else{
 if(s.k!=="water"||p.dataset.kind!=="water"||!old)p.innerHTML=`<svg viewBox="0 0 1000 500" role="img">${render(s,E)}</svg>`;
 p.querySelector("svg").setAttribute("aria-label",title);p.dataset.phase=s.i;
 }
 p.dataset.kind=s.k;$("back").disabled=!history.length;
 platform?.clip(s);platform?.update();
 }
 function apply(v){
 if(!v||JSON.stringify(v)===JSON.stringify(s))return;
 history.push(s);if(history.length>24)history.shift();
 s=v;paint()
 }
 function cancel(){version++;clearTimeout(partial);platform?.cancel()}
 function ingest(raw,manual=false){
 if(lock||!raw.trim())return;
 cancel();const id=version;
 raw=raw.trim().slice(-400);$("speech").textContent=manual?raw:"";msg("");
 if(E.blocked(raw)){msg("Sahne korunuyor.");return}
 const parts=raw.split(/[.;!]+|,\s+(?:ardından|sonra)/i).filter(t=>t.trim());
 let result=s,matched=false;
 for(const t of parts){const v=E.next(t,result);if(v){result=v;matched=true}}
 if(matched)apply(result);
 else if(platform?.available()&&!manual){
 msg("Konu değerlendiriliyor…");
 platform.analyze(raw,last,s,E).then(v=>{
 if(id!==version||lock)return;
 if(v){apply(v);msg("")}else msg("Sahne korunuyor.")
 }).catch(()=>{if(id===version)msg("Bulut yanıt vermedi. Hazır sahneler kullanılabilir.")})
 }else msg("Sahne korunuyor. Örneklerden bir cümle deneyebilirsiniz.");
 last=[...last.slice(-3),raw]
 }
 function stop(){clearInterval(timer);timer=null;$("play").textContent="Örnek dersi oynat";$("play").setAttribute("aria-pressed","false")}
 function demo(){
 if(timer){stop();return}
 platform?.silence();freeze(false);cancel();last=[];index=0;
 const tick=()=>{if(lock)return;if(index>=lines().length){stop();return}
 $("step").selectedIndex=index;ingest(lines()[index++],true)};
 timer=setInterval(tick,3700);$("play").textContent="Örneği durdur";$("play").setAttribute("aria-pressed","true");tick()
 }
 function freeze(value){
 lock=value;cancel();$("picture").classList.toggle("hold",lock);$("freeze").textContent=lock?"Devam et":"Dondur";
 $("freeze").setAttribute("aria-pressed",String(lock));msg(lock?"Görüntü donduruldu. Yeni cümleler işlenmiyor.":"");
 for(const id of ["try","sentence","play","lesson","step"])$(id).disabled=lock;
 $("form").querySelector("button").disabled=lock;platform?.pauseClip(lock);platform?.update()
 }
 $("freeze").onclick=()=>freeze(!lock);$("play").onclick=demo;
 $("lesson").onchange=()=>{stop();add("step",lines());$("step").selectedIndex=0;ingest(lines()[0],true)};
 $("try").onclick=()=>{stop();const j=$("step").selectedIndex;if($("lesson").selectedIndex===1){for(let l=0;l<j;l++)ingest(lines()[l],true)}ingest(lines()[j],true)};
 $("step").onchange=$("try").onclick;
 $("form").onsubmit=e=>{e.preventDefault();if(lock)return;stop();ingest($("sentence").value);$("sentence").value=""};
 function reset(){stop();freeze(false);last=[];$("speech").textContent="";$("sentence").value=""}
 $("back").onclick=()=>{reset();s=history.pop()||s;paint()};
 $("clear").onclick=()=>{reset();apply(E.state("empty"))};
 const listen=(t,final)=>{if(lock||timer)return;clearTimeout(partial);
 if(final)ingest(t);
 else if(!E.blocked(t)&&/olusuyor|basliyor|yagiyor|buharlasiyor|yaniyor|cikl?iyor|birlesiyor|aciyor/.test(E.norm(t))&&E.next(t,s)){
 partial=setTimeout(()=>ingest(t),520)
 }};
 if(platform)platform.init({listen,msg,$,reset,paint});
 else $("play").className="primary";
 paint();
 return {ingest,listen,freeze,state:()=>s}
}
startBoard(platform());
