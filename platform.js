function platform(){
 let ui,rec=null,epoch=0,renew=0,side=null,active=false,abort,api={};
 const $=id=>ui.$(id);
 let clipKey="";
 const local=location.hostname==="127.0.0.1"||location.hostname==="localhost";
 async function post(route,body={},signal){
 const res=await fetch("/api/"+route,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),signal});
 if(!res.ok)throw Error("API unavailable");
 return res.json()
 }
 function silence(){
 active=false;epoch++;clearInterval(renew);const old=rec;rec=null;
 try{if(old?.abort)old.abort();else old?.close()}catch{}
 $("mode").textContent="Mikrofon kapalı";$("mode").classList.remove("on");$("mic").textContent="Derse başla";$("mic").setAttribute("aria-pressed","false")
 }
 function error(t){silence();ui.msg(t)}
 function live(){
 $("mode").textContent="● Dinleniyor";$("mode").classList.add("on");$("mic").textContent="Mikrofonu kapat";$("mic").setAttribute("aria-pressed","true")
 }
 function native(id){
 if(id!==epoch)return;
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){error("Bu tarayıcı konuşma tanımayı desteklemiyor. Chrome veya yazılı anlatımı deneyin.");return}
 const r=rec=new SR();r.lang="tr-TR";r.continuous=true;r.interimResults=true;
 r.onstart=()=>{if(id===epoch)live()};
 r.onresult=e=>{if(id!==epoch)return;
 for(let j=e.resultIndex;j<e.results.length;j++)ui.listen(e.results[j][0].transcript,e.results[j].isFinal)};
 r.onerror=e=>{if(id!==epoch||e.error==="no-speech"||e.error==="aborted")return;
 error(e.error==="not-allowed"?"Mikrofon izni verilmedi. Site izinlerini kontrol edin.":"Ses tanıma durdu. İnternet ve mikrofon bağlantısını kontrol edin.")};
 r.onend=()=>{if(id===epoch&&active)setTimeout(()=>native(id),450)};
 try{r.start()}catch{error("Mikrofon başlatılamadı.")}
 }
 async function azure(id){
 if(!window.SpeechSDK)await new Promise((resolve,reject)=>{
 const tag=document.createElement("script");tag.src="/speech.js";tag.onload=resolve;tag.onerror=reject;document.head.append(tag)});
 const sdk=window.SpeechSDK,{token,region}=await post("speech");
 if(id!==epoch)return;
 const config=sdk.SpeechConfig.fromAuthorizationToken(token,region);config.speechRecognitionLanguage="tr-TR";
 const r=rec=new sdk.SpeechRecognizer(config,sdk.AudioConfig.fromDefaultMicrophoneInput());
 r.recognizing=(_,e)=>{if(id===epoch)ui.listen(e.result.text,false)};
 r.recognized=(_,e)=>{if(id===epoch&&e.result.reason===sdk.ResultReason.RecognizedSpeech)ui.listen(e.result.text,true)};
 const fail=()=>{if(id===epoch)error("Azure oturumu kapandı. Mikrofonu ve sunucu ayarlarını kontrol edin.")};
 r.canceled=fail;r.sessionStopped=fail;
 r.startContinuousRecognitionAsync(()=>{if(id!==epoch)return;live();
 renew=setInterval(async()=>{try{const key=await post("speech");if(id===epoch)r.authorizationToken=key.token}catch{fail()}},480000)},fail)
 }
 function update(){
 if(!side||side.closed)return;
 const d=side.document;
 const copy=$("board").cloneNode(true);copy.querySelector("video")?.remove();d.getElementById("screen").replaceChildren(copy);
 }
 async function mini(){
 if(side&&!side.closed){side.focus();return}
 try{side=await window.documentPictureInPicture.requestWindow({width:640,height:420})}catch{
 side=window.open("","_blank","popup,width=660,height=465,resizable=yes")}
 if(!side){ui.msg("Küçük pencere için açılır pencerelere izin verin.");return}
 const d=side.document;d.title="DersCanlı";
 document.querySelectorAll("style,link[rel=stylesheet]").forEach(v=>d.head.append(v.cloneNode(true)));
 d.body.style.margin="0";d.body.innerHTML='<main id="dc" style="padding:8px"><div id="screen"></div><div class="row"><button id="holdSide">Dondur / Devam et</button><button id="backSide">Geri al</button></div></main>';
 d.getElementById("holdSide").onclick=()=>$("freeze").click();d.getElementById("backSide").onclick=()=>$("back").click();update()
 }
 return {
 silence,update,
 clip(s){
 const key=s.k+"-"+s.i;
 const current=$("picture").querySelector("video");
 if(current&&clipKey===key)return;
 current?.pause();current?.remove();clipKey=key;
 if(!api.clips?.includes(key))return;
 const v=document.createElement("video");v.src="/clips/"+key+".mp4";v.muted=true;v.playsInline=true;v.autoplay=true;
 v.onplaying=()=>{if(clipKey===key&&!$("picture").classList.contains("hold")&&!v.isConnected)$("picture").append(v)};
 v.onended=v.onerror=()=>v.remove();
 v.play().catch(()=>v.remove())
 },
 pauseClip(hold){const v=$("picture").querySelector("video");if(v){if(hold)v.pause();else v.play().catch(()=>v.remove())}},
 cancel(){abort?.abort()},
 available(){return !!api.ai},
 async analyze(text,context,s,E){
 abort=new AbortController();
 const result=await post("illustrate",{text,context,scene:{k:s.k,i:s.i,title:s.title}},abort.signal);
 if(result.k==="art"&&result.image?.startsWith("data:image/png;base64,"))return result;
 if(["water","earth","light","words","animal","plant","compass"].includes(result.k)&&Number.isInteger(result.i)&&E.names[result.k][result.i])return E.state(result.k,result.i);
 return null
 },
 init(controls){
 ui=controls;$("viewTools").hidden=false;$("mic").hidden=false;silence();
 $("extras").innerHTML='<p class="hint" id="privacy">Ses tanıma için mikrofon açıldığında ses, tarayıcınızın konuşma hizmetine iletilebilir. Uygulama kayıt tutmaz.</p>';
 if(local){$("mic").disabled=true;post("config").then(v=>{api=v;$("privacy").textContent=(v.azure?"Ses tanıma için ses Azure’a gönderilir.":"Mikrofon açıkken ses tarayıcının konuşma hizmetine iletilebilir.")+(v.ai?" Hazır sahne bulunamazsa kısa ders bağlamı OpenAI ile işlenir.":" Hazır sahneler etkin.")+" Uygulama kayıt tutmaz."}).catch(()=>{}).finally(()=>{$("mic").disabled=false})}
 $("mic").onclick=()=>{
 if(active){silence();return}ui.reset();$("clear").click();$("options").open=false;active=true;const id=++epoch;$("mode").textContent="Bağlanıyor…";$("mic").textContent="İptal";
 if(api.azure)azure(id).catch(()=>{if(epoch===id)error("Azure başlatılamadı. Sunucuyu ve mikrofon iznini kontrol edin.")});else native(id)
 };
 $("small").onclick=()=>mini().catch(()=>ui.msg("Küçük pencere açılamadı."));
 $("full").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $("dc").requestFullscreen()}catch{ui.msg("Tam ekran izni yok. Tarayıcıda F11 tuşunu deneyin.")}};
 document.addEventListener("fullscreenchange",()=>{$("full").textContent=document.fullscreenElement?"Tam ekrandan çık":"Tam ekran"});
 window.addEventListener("pagehide",()=>{silence();abort?.abort();if(side&&!side.closed)side.close()})
 }}
}