function engine(){
const demos={
"Su döngüsü":["Güneş denizlerdeki suyu ısıtır.","Su buharlaşarak yukarı doğru çıkar.","Hava soğur ve bulutlar oluşur.","Damlacıklar birleşip büyür.","Peki hemen yağmur yağar mı?","Yağmur yağmaya başlıyor.","Sular tekrar denizlere ulaşır."],
"Eşit paylaşma":["12 tane elmamız var.","Bunları üç arkadaşımıza eşit paylaştıralım.","Her birine kaç elma düştü?","Her birine dört elma düştü."],
"Gece ve gündüz":["Dünya kendi ekseni etrafında döner.","Güneşe dönük yüzünde gündüz olur.","Diğer yüzünde gece olur."],
"Trafik ışıkları":["Trafik lambasında kırmızı ışık yanıyor.","Şimdi sarı ışık yanıyor.","Yeşil ışık yanıyor."],
"Eş anlamlı sözcükler":["Okul kelimesinin eş anlamlısı mekteptir.","Kırmızının eş anlamlısı aldır.","Hediye ve armağan eş anlamlıdır."],
"Kesirler":["Pizzayı iki eş parçaya bölelim.","Pizzanın dörtte birini alalım.","Sekizde üçü boyalı."],
"Yönler":["Pusulanın üzerinde kuzeyi bulalım.","Güneş doğudan doğar.","Güneş batıdan batar.","Güneyi gösterelim."],
"Animals":["Kedi İngilizcede cat demektir.","Köpek İngilizcede dog demektir.","Fish balık demektir.","Bird kuş demektir."],
"Bitkinin yaşamı":["Toprağa bir tohum ekelim.","Tohum çimleniyor.","Bitkinin yaprakları çıkıyor.","Çiçek açıyor."]};
const names={water:["Deniz ısınıyor","Buharlaşma","Bulutların oluşumu","Damlacıklar birleşiyor","Yağış","Suyun denize dönüşü"],math:["Nesneleri sayalım","Eşit paylaşma","Bölme işlemi"],earth:["Dünya’nın dönüşü","Gündüz","Gece"],light:["Kırmızı · Dur","Sarı · Dikkat","Yeşil · Yol açıksa geç"],words:["Okul · Mektep","Kırmızı · Al","Hediye · Armağan","Öğrenci · Talebe","Yıl · Sene","Beyaz · Ak","Kalp · Yürek","Konut · Ev"],pizza:["Kesirler"],compass:["Kuzey","Doğu","Güney","Batı"],animal:["Cat · Kedi","Dog · Köpek","Fish · Balık","Bird · Kuş","Rabbit · Tavşan","Horse · At","Lion · Aslan"],plant:["Tohum","Çimlenme","Yapraklar","Çiçeklenme"],empty:["Anlatım bekleniyor"],art:["Yeni görsel"]};
const subjects={water:"Fen Bilimleri",earth:"Fen Bilimleri",plant:"Fen Bilimleri",light:"Hayat Bilgisi",compass:"Hayat Bilgisi",words:"Türkçe",animal:"İngilizce",math:"Matematik",pizza:"Matematik",empty:"3. sınıf",art:"3. sınıf"};
const units="sifir bir iki uc dort bes alti yedi sekiz dokuz".split(" ");
const norm=s=>s.toLocaleLowerCase("tr-TR").replace(/ı/g,"i").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9/]+/g," ").trim();
const nums=s=>Array.from(s.matchAll(/\b(\d+|(?:on|yirmi|otuz)(?: (?:bir|iki|uc|dort|bes|alti|yedi|sekiz|dokuz))?|bir|iki|uc|dort|bes|alti|yedi|sekiz|dokuz)\b/g),m=>m[0].split(" ").reduce((a,b)=>a+({on:10,yirmi:20,otuz:30}[b]??(/^\d+$/.test(b)?Number(b):units.indexOf(b))),0));
function blocked(raw){
const t=norm(raw);
return raw.includes("?")||/\b(mi|mu|miyiz|midir|mudur|misiniz|musunuz|miyim|miydi|midik|miymis|misin|kac\w*|kim\w*|nasil\w*|neden|niye|nerede\w*|hangi\w*|ne|acaba|sizce|eger|diyelim|varsayalim|olsaydi|henuz|degil\w*|yok\w*|hayir|yanlis\w*)\b|\w+(?:miyor|muyor|madi|medi|maz|mez|mayacak|meyecek|masa|mese|saydi|seydi|mayin|meyin|madan|meden|irsa|irse|arsa|erse|ursa|uyor[ms]a|maliysa)\w*\b/.test(t)}
const state=(k,i=0,rest={})=>({k,i,...rest});
function next(raw,s=state('empty')){
 const t=norm(raw),h=r=>r.test(t),n=nums(t);
 if(!t||blocked(raw))return null;
 if(h(/es anlam|anlamdas|ayni anlam/)){
 const i=[/okul|mektep/,/kirmizi/,/hediye|armagan/,/ogrenci|talebe/,/\byil|sene/,/beyaz/,/kalp|yurek/,/konut|\bev\b/].findIndex(h);return i<0?null:state("words",i)}
 if(h(/trafik|isik|lamba/)||s.k==="light"&&h(/yaniyor/)){
 const i=[/kirmizi/,/sari/,/yesil/].findIndex(h);if(i>=0)return state("light",i)}
 if(h(/pusula|kuzey|guney|dogudan|batidan|\bdogu(yu|da)?\b|\bbati(yi|da)?\b/)){
 const i=[/kuzey/,/\bdogu/,/guney/,/\bbati/].findIndex(h);return state("compass",Math.max(0,i))}
 if(h(/tohum|cimlen|filiz|yaprak|cicek ac/))return state("plant",h(/cicek ac/)?3:h(/yaprak/)?2:h(/cimlen|filiz/)?1:0)
 if(h(/\bgece|gunduz|dunya.*(don|eksen)|gunes.*donuk/))return state("earth",h(/gece/) && !h(/gunduz/)?2:h(/gunduz/) && !h(/gece/)?1:0)
 if(h(/pizza|kesir|\byarim|ceyrek|ikide|ucte|dortte|beste|altida|yedide|sekizde|\d+\/\d+/)){
 const ratio=t.match(/(\d+)\/(\d+)/),i=["","","ikide","ucte","dortte","beste","altida","yedide","sekizde"].findIndex(a=>a&&t.includes(a));
 const b=ratio?+ratio[2]:i>0?i:h(/ceyrek/)?4:h(/yarim/)?2:n[0]||2;
 let a=ratio?+ratio[1]:h(/es parca/)?0:i>0?nums(t.slice(t.indexOf(["","","ikide","ucte","dortte","beste","altida","yedide","sekizde"][i])+["","","ikide","ucte","dortte","beste","altida","yedide","sekizde"][i].length).replace(/\b(bir|iki|uc|dort|bes|alti|yedi|sekiz)(ini|unu|u|i|si|sini)\b/,"$1"))[0]??1:1;
 return b>=2&&b<=12&&a>=0&&a<=b?state('pizza',0,{a,b}):null}
 const item=["elma","portakal","top","kalem","yildiz"].findIndex(a=>new RegExp("\\b"+a+(a==="top"?"(?!ra|la)":"")).test(t));
 const share=h(/paylas|bol[eu]|dagit|esit.*grup|gruba|kisiye/),answer=h(/dustu|sonuc|cevap|her birine.*(ver|oldu|aldi)|[a-z]+[ea]r tane/);
 if(s.k==="math"&&s.g&&answer){
 const value=n.at(-1);return value===s.n/s.g&&Number.isInteger(value)?{...s,i:2}:null}
 if((item>=0||s.k==="math")&&(share||n.length&&item>=0)){
 let total=(item>=0&&(!share||n.length>1))?n[0]:s.k==="math"?s.n:0;
 const g=share?n.at(-1):0;
 if(total<1||total>36||!total||share&&(!g||g<2||g>6||total%g))return null;
 if(item<0&&s.k!=="math")return null;
 return state("math",share?1:0,{n:total,g,item:item<0?s.item:item})}
 const a=[/\bkedi|\bcat\b/,/kopek|\bdog\b/,/balik|\bfish\b/,/\bkus\b|\bbird\b/,/tavsan|rabbit/,/\bat\b|\bhorse\b/,/aslan|\blion\b/].findIndex(h);
 if(a>=0&&(a!==5||h(/ingiliz|horse/)))return state("animal",a)
 if(h(/(tekrar|yeniden|don|ulas|akar|akiyor|kavus|geri)/)&&h(/deniz|nehir|akarsu|dere/))return state('water',5)
 if(h(/yagmur.*(yag|basl|dus|olustu)|yagis.*(basl|ol|dus)|yere dus|saganak/)||s.k==="water"&&h(/\byagiyor\b/))return state("water",4);
 if((h(/damla/)||s.k==="water"&&s.i>=2)&&h(/birles|buyu|agirlas|bir araya/))return state("water",3);
 if(h(/bulut|yogus|yogunlas|su buhari.*sogu/))return state("water",2)
 if(h(/buhar|su.*yuksel/))return state("water",1)
 if(h(/gunes.*(isit|deniz|su)|deniz.*isin|su dongusu|yagmurun olusum/))return state("water",0);
 return null
}
return {demos,names,subjects,next,blocked,state,norm}
}