function landscape(){
const many=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join("")
const fir=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="22" ry="5" fill="#28563a" opacity=".24"/><path d="M0 0V-44" stroke="#935c42" stroke-width="8"/><path d="M-24-15L-13-39H-19L-8-59H-13L0-88L13-59H8L19-39H13L24-15Z" fill="#16796d"/><path d="M0-88L13-59H8L19-39H13L24-15H0Z" fill="#105957"/></g>`
return `<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#56bff6"/><stop offset=".95" stop-color="#fff4ce"/></linearGradient>
<linearGradient id="sea" x2=".2" y2="1"><stop stop-color="#58d9db"/><stop offset="1" stop-color="#1385cd"/></linearGradient>
<linearGradient id="mist" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#c6e1fc"/></linearGradient>
<linearGradient id="hill" x2=".2" y2="1"><stop stop-color="#bbdf60"/><stop offset="1" stop-color="#4cab71"/></linearGradient>
<path id="puff" d="M-115 35C-170 33-160-29-114-31Q-98-87-45-67C0-142 89-103 84-48Q130-58 134-21C191-19 187 35 143 35Z"/>
<path id="flow" d="M888 313C795 330 687 319 758 356S668 405 521 438"/>
</defs>
<rect width="1000" height="500" fill="url(#sky)"/>
<g transform="translate(157 112)"><circle r="91" fill="#fffbd3" opacity=".18"/><circle r="69" fill="#fff6ba" opacity=".35"/>
<g class="spin">${many(12,j=>`<path d="M0 -70v-15" stroke="#fff2a1" stroke-width="9" stroke-linecap="round" transform="rotate(${j*30})"/>`)}</g><circle r="54" fill="#ffce41" stroke="#fff6a8" stroke-width="6"/></g>
<path d="M0 289L117 225L228 300L368 248L488 277L649 154L775 236L1000 166V381H0" fill="#78babb"/>
<path d="M358 344L568 201L674 251L837 89Q850 72 863 88L1000 233V350" fill="#628eaa"/>
<path d="M625 302L850 80L797 202Z" fill="#92b4c2"/>
<path d="M740 185L837 89Q850 72 863 88L946 176L885 149L865 175L840 135L804 180L794 161Z" fill="#f9fcf9"/>
<path d="M0 289Q92 223 225 286L402 321L0 370Z" fill="#54a989"/>
<path d="M0 311Q245 290 467 310T1000 286V500H0Z" fill="url(#sea)"/>
${many(35,j=>`<rect x="${j*211%638-51}" y="${323+j*67%165}" rx="3" width="${16+j*23%61}" height="4" class="wave" style="animation-delay:-${j/5}s" fill="#dffeff" opacity=".58"/>`)}
<path d="M418 310Q552 268 660 274T1000 215V500H410Q400 481 540 445T570 366Q514 327 418 310" fill="#f9dc8f"/>
<path d="M418 310Q537 222 712 264T1000 203V500H449Q474 481 582 444T570 354Q510 321 418 310" fill="url(#hill)"/>
<use href="#flow" fill="none" stroke="#68d6eb" stroke-width="22"/><use class="waterEnd" href="#flow" stroke="#e9ffff" stroke-width="7" stroke-dasharray="30 22" fill="none"/>
${[[503,306,.62],[542,312,.9],[593,323,.75],[946,292,1.1],[980,307,.85],[863,389,1],[941,415,1.55],[992,432,1],[683,458,1.15],[744,468,1.36],[597,489,.82],[74,479,1.4],[15,488,1.15]].map(a=>fir(...a)).join("")}
<path d="M0 428Q107 438 192 500H0M477 500Q596 458 776 475Q894 462 1000 398V500" fill="#4f9e53"/>
${many(30,j=>`<circle cx="${j*61%500+553}" cy="${483+10*Math.sin(j)}" r="${2+j%3}" fill="${j%3?'#ffe984':'#fff'}"/>`)}
<g class="vapor">${many(3,j=>`<g transform="translate(${230+78*j} ${307-15*j})"><g class="rise" style="animation-delay:-${j*.67}s" fill="none" stroke="white" stroke-width="7" stroke-linecap="round"><path d="M0 30Q-18 1 0 -26T0 -80M-16-60L0-80L19-63"/></g></g>`)}</g>
<g class="clouds"><g transform="translate(428 98) scale(.55)"><use href="#puff" fill="url(#mist)"/></g>
<g transform="translate(615 141) scale(1.09)"><use href="#puff" fill="url(#mist)"/><use href="#puff" class="dark" fill="#587da9" opacity=".54"/></g></g>
<g class="merge" transform="translate(615 97)">${many(5,j=>`<circle class="join" cx="${(j-2)*39}" cy="${j%2*26}" r="12" fill="#1798e3"/>`)}<circle class="grow" cy="12" r="27" fill="#178dde" stroke="#97defe" stroke-width="5"/></g>
<g class="rain">${many(43,j=>`<path class="fall" style="animation-delay:-${j*.13}s" d="M${465+j*47%307} 187l-5 15" stroke="#097cc6" stroke-linecap="round" stroke-width="4"/>`)}</g>
<path d="M290 125q14 -8 25 5q9 -15 25 -11m-80 41q12 -7 20 3q8 -12 21 -9" stroke="#355c73" stroke-linecap="round" fill="none" stroke-width="4"/>`
}

function render(s,E){
const {k,i,n,g,item,a,b}=s,many=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join("");
const label=(x,y,t,size=56,clr="#163657")=>`<text x="${x}" y="${y}" fill="${clr}" font-family="system-ui,sans-serif" font-size="${size}" font-weight="700" text-anchor="middle">${t}</text>`;
const bg=c=>`<rect width="1000" height="500" fill="${c}"/>`;
const icon=(x,y,t,size=125)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif">${t}</text>`;
const title=E.names[k][i];
if(k==="water")return landscape();
if(k==="empty")return bg("#e8f5fc")+label(500,265,"Anlatım bekleniyor",52);
if(k==="math"){
 const cols=g||1,w=930/cols,count=n/cols,rowsize=Math.min(count,Math.max(1,Math.round(Math.sqrt(count*w/(g?245:365))))),rows=Math.ceil(count/rowsize),step=Math.min(121,(w-15)/rowsize,(g?232:365)/rows);
 return bg("#fff4df")+many(g,j=>`<rect x="${43+w*j}" y="102" width="${w-16}" height="266" rx="29" fill="#fffdf6" stroke="#e7b462" stroke-width="4"/>`+icon(35+w*(j+.5),87,["👧🏻","👦🏽","👧🏾","👦🏼","👧🏽","👦🏻"][j],78))+
 many(n,j=>{
 const p=Math.floor(j/cols),r=Math.floor(p/rowsize),cx=35+w*(j%cols+.5)+(p%rowsize-(Math.min(rowsize,count-r*rowsize)-1)/2)*step,cy=(g?237:212)+(r-(rows-1)/2)*step;
 return `<g transform="translate(${cx} ${cy})"><g class="token" style="--dx:${500-cx}px;--dy:${182-cy}px;animation-delay:${j*.032}s">${!item?`<g transform="scale(${step*.0088})"><path d="M0-20Q-20 -35 -36 -16C-54 10 -26 49 -10 39Q0 34 10 39C30 51 55 3 34 -18Q20 -34 0-20" fill="#ea4844"/><ellipse cx="-22" cy="-7" rx="6" ry="10" fill="#ffb89b" transform="rotate(27 -22 -7)"/><path d="M0-16Q4-27 -6-39" stroke="#754623" stroke-width="6" fill="none"/><path d="M3-26Q-1-48 30-44Q25-24 3-26" fill="#3ca35c"/></g>`:icon(0,step*.27,["","🍊","⚽","✏️","⭐"][item],step*.73)}</g></g>`})+
 label(500,456,i===0?n+" "+["elma","portakal","top","kalem","yıldız"][item]:`${n} ÷ ${g} = ${i===2?n/g:"?"}`,58)}
if(k==="light")return bg("#bdeaff")+`<rect y="300" width="1000" height="200" fill="#7fbe77"/><rect y="346" width="1000" height="154" fill="#556576"/><path d="M0 420H1000" stroke="#ffdb84" stroke-width="8" stroke-dasharray="65 33"/>${many(6,j=>`<rect x="536" y="${351+j*26}" width="126" height="14" fill="#fff"/>`)}<path d="M461 361V224" stroke="#263856" stroke-width="25"/><rect x="394" y="25" width="134" height="268" rx="32" fill="#1c304a"/>${many(3,j=>`<circle cx="461" cy="${78+80*j}" r="33" fill="${["#fa4745","#ffcf37","#3ee589"][j]}" opacity="${j===i?1:.16}"/>`)}<g class="${i===2?'drive':''}">${icon(238,448,"🚙",143)}</g>`+label(753,183,["Dur","Dikkat","Yol açıksa geç"][i],49)
if(k==="earth")return bg("#13284c")+many(62,j=>`<circle cx="${j*137%998}" cy="${j*73%488}" r="${1+j%3}" fill="#cceaff"/>`)+`<circle cx="117" cy="250" r="119" fill="#ffbd49" opacity=".22"/><circle cx="117" cy="250" r="90" fill="#ffd162"/>${many(5,j=>`<path d="M250 ${156+j*48}h147l-19 -13m19 13l-19 13" stroke="#ffe397" fill="none" stroke-width="6" opacity=".8"/>`)}<defs><clipPath id="globe"><circle r="188"/></clipPath></defs><g transform="translate(651 246)"><circle r="190" fill="#40b8ef" stroke="#bdeaff" stroke-width="6"/><g clip-path="url(#globe)"><g class="rotateEarth">${many(2,j=>`<g transform="translate(${j*465} 0)" fill="#8dce7c"><path d="M-184-166L-102-108L-138-63L-77-28L-121 15L-80 76L-112 135L-178 31Z M-4 -95L87-173L208-119L199-32L132-59L94 20L45-23L64 27L7 120L-29 32L-79-31Z M140 95L186 66L224 132L155 146Z"/></g>`)}</g></g><path d="M0-188A188 188 0 0 1 0 188Z" fill="#091836" opacity=".8"/><circle cx="${i===2?92:-92}" r="14" fill="#ffcf47" stroke="white" stroke-width="6" opacity="${i?1:0}"/></g>`+label(651,476,title,39,"white")
if(k==="pizza")return bg("#fff2d6")+`<g transform="translate(358 250)"><circle r="223" fill="white"/>${many(b,j=>{
const angle=2*Math.PI/b;return `<g transform="rotate(${360*j/b})"><path d="M0 0L0 -196A196 196 0 0 1 ${196*Math.sin(angle)} ${-196*Math.cos(angle)}Z" fill="${j<a?"#f8ac35":"#ffdf8b"}" stroke="white" stroke-width="6"/><g transform="rotate(${180/b})"><circle cy="-136" r="18" fill="${j<a?"#e74b39":"#ce945e"}"/><ellipse cx="15" cy="-87" rx="8" ry="13" fill="#549258"/></g></g>`})}</g>`+(a?label(791,216,a,108)+`<path d="M710 244H872" stroke="#163657" stroke-width="9"/>`+label(791,355,b,108):label(787,265,b+" eş parça",49))
if(k==="compass")return bg("#e3f7f3")+`<g transform="translate(500 250)"><circle r="178" fill="#fffdf5" stroke="#126776" stroke-width="10"/>${many(32,j=>`<path d="M0-166v${j%8?13:24}" stroke="#306479" stroke-width="4" transform="rotate(${j*11.25})"/>`)}<g transform="rotate(${90*i})"><path d="M0-143L36 0H-36Z" fill="#ed5046"/><path d="M0 143L36 0H-36Z" fill="#265777"/><circle r="17" fill="#ffda86"/></g></g>`+["Kuzey","Doğu","Güney","Batı"].map((d,j)=>label([500,776,500,233][j],[50,265,486,265][j],d,46,j===i?"#c82c29":"#365369")).join("")
if(k==="plant")return bg("#b9e9ff")+`<circle cx="838" cy="97" r="59" fill="#ffcf58"/><rect y="330" width="1000" height="170" fill="#966241"/><ellipse cx="500" cy="363" rx="24" ry="15" fill="#ffdc98"/>${i?`<g stroke-linecap="round" stroke-width="10" fill="none"><path d="M500 370q20 40 -30 90m30-64l32 40" stroke="#f1d6a0"/><path d="M500 349V${i===1?260:140}" stroke="#358956"/></g><g transform="translate(500 ${i===1?277:206}) scale(${i===1?.5:1})"><path d="M0 5Q-97 18 -118-83Q-23 -90 0 5M0 35Q100 37 127-53Q22 -64 0 35" fill="#41ac5e"/></g>`:""}${i===3?icon(500,155,"🌻",134):""}`
if(k==="animal"||k==="words")return bg(k==="words"?"#eeeafe":"#dbf4fb")+icon(500,271,(k==="words"?["🏫","🔴","🎁","🧑‍🎓","🗓️","⚪","❤️","🏠"]:["🐈","🐕","🐟","🐦","🐇","🐎","🦁"])[i],212)+label(500,412,title,69)
return ""
}