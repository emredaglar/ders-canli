function check(){
const e=engine();let count=0;const ok=(v,t)=>{if(!v)throw Error(t);count++};
for(const [idx,steps] of Object.values(e.demos).entries()){
 let s=e.state("empty");
 steps.forEach((t,j)=>{
 const v=e.next(t,s);
 if(t.endsWith("?")){ok(!v,t);return}
 ok(v&&v.k===["water","math","earth","light","words","pizza","compass","animal","plant"][idx],t);
 const out=render(v,e);
 ok(out.length>20&&!out.match(/NaN|undefined|Infinity/),t);
 s=v
 })
}
const w=e.state("water",2);
for(const t of ["Yağmur yağmıyor","Yağmur yağar mı","Eğer yağmur yağarsa","Bulutlar oluşmaz","Bulutlar oluştu mu","Her birine kaç elma düşer","Henüz yağmur yağmaya başlamadı","Biraz bekleyelim","Güneş suyu ısıtır mı?"])ok(!e.next(t,w),t);
ok(e.next("Bulutlar oluşuyor").i===2,"bulut");
ok(e.next("Şimdi bunlar birleşiyor",w).i===3,"bağlam");
ok(e.next("Yağmur yağmaya başlıyor",w).i===4,"yağış");
const apples=e.next("On iki elma var"),g=e.next("Üç kişiye paylaştıralım",apples);
ok(g.g===3&&g.n===12&&g.i===1,"gruplar");
ok(!e.next("Beş kişiye paylaştıralım",apples),"kalan");
ok(!e.next("Her birine beş elma düştü",g),"yanlış sonuç");
ok(e.next("Her birine dört elma düştü",g).i===2,"doğru sonuç");
ok(!e.next("0/0"),"kesir");
for(let n=1;n<=36;n++)for(let x=2;x<=6;x++){
 const a=e.next(n+" tane elma"),b=e.next(x+" kişiye dağıtalım",a);
 ok(a?.n===n&&!!b===(n%x===0),n+"/"+x)
}
return count
}

function simulate(){
const ids=Array.from(markup.matchAll(/id="(.*?)"/g),m=>m[1]);
const elt=()=>({dataset:{},classList:{toggle(){},add(){},remove(){}},replaceChildren(...a){this.value=a[0]?.value;this.selectedIndex=0},setAttribute(k,v){this[k]=v},querySelector(k){if(k==="svg"||k==="button")return this;const el=els[k.slice(1)];if(!el)throw Error(k);return el},click(){this.onclick()}})
const els=Object.fromEntries(ids.map(x=>[x,elt()]));
const document={getElementById:k=>els[k]},Option=function(t,v){this.value=v},clearTimeout=()=>{};
const b=new Function("document","Option","clearTimeout","clearInterval",src+"\nreturn startBoard(null)")(document,Option,clearTimeout,clearTimeout);
let n=0;
const check=(k,i)=>{if(b.state().k!==k||b.state().i!==i)throw Error(JSON.stringify(b.state()));n++};
check("water",2);b.ingest("Yağmur yağıyor");check("water",4);b.freeze(true);b.ingest("Gece oldu");check("water",4);
b.freeze(false);els.back.click();check("water",2);els.clear.click();check("empty",0);b.listen("Bulutlar oluşuyor",true);check("water",2);
b.ingest("12 elma var");check("math",0);b.ingest("Üç kişiye dağıtalım");check("math",1);b.ingest("Kişi başına kaç elma düştü?");check("math",1);b.ingest("Her birine 4 elma düştü.");check("math",2);
els.sentence.value="Kırmızı ışık yanıyor";els.form.onsubmit({preventDefault(){}});check("light",0);
return n
}

async function checkAI(){
 const mod={exports:{}},req=()=>({existsSync:()=>false,join:()=>""});let unsafe=false,mismatch=false,count=0;
 const ok=v=>{if(!v)throw Error("cloud");count++};
 const fake=async(url,opt)=>{
 const body=JSON.parse(opt.body);let data;
 if(url.endsWith("moderations"))data={results:[{flagged:unsafe}]};
 if(url.endsWith("generations"))data={data:[{b64_json:"iVBORtest"}]};
 if(url.endsWith("completions")){
 const content=body.messages[1].content;
 const plan=content.length>1?{safe:true,relevant:!mismatch}:JSON.parse(content[0].text).scene;
 data={choices:[{message:{content:JSON.stringify(plan)}}]}
 }
 return {ok:true,json:async()=>data}
 };
 const run=async(scene)=>{
 const m={exports:{}};
 new Function("__dirname","module","require","fetch","process",backendCode)("",m,req,fake,{env:{OPENAI_API_KEY:"test"}});
 return m.exports.illustrate({text:"Arılar polen taşır",scene,context:[]},{})
 };
 const valid={k:"art",title:"Arı",description:"bee"};
 ok(!(await run({k:"script",i:3})).k);ok(!(await run({k:"light",i:4})).k);
 ok((await run({k:"plant",i:3})).i===3);
 ok((await run(valid)).image.startsWith("data:image/png;base64,"));
 unsafe=true;ok(!(await run(valid)).k);unsafe=false;mismatch=true;ok(!(await run(valid)).k);
 return count
}

const fs=require("node:fs"),path=require("node:path");
const read=file=>fs.readFileSync(path.join(__dirname,file),"utf8");
const markup=read('index.html'),backendCode=read('server.cjs');
const src=["engine.js","scenes.js","board.js"].map(read).join("\n").replace("startBoard(platform());","");
new Function(read("platform.js"));
const unit=new Function(src+"\nreturn ("+check.toString()+")()")();
checkAI().then(ai=>console.log(unit+simulate()+ai,"kontrol geçti.")).catch(e=>{console.error(e);process.exitCode=1});
