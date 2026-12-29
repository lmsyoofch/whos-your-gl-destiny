const branches='子丑寅卯辰巳午未申酉戌亥',ms=86400000
let sign=-1
function lunar(t){
 let lo=0,hi=months.length
 while(lo+1<hi){const mid=(lo+hi)>>1;if(months[mid][0]<=t)lo=mid;else hi=mid}
 const [s,y,m]=months[lo];return {y,m,d:t-s+1,z:(y-4)%12}}
function fmt(t){return new Date(t*ms).toLocaleDateString(locale,{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}
function cn({m,d}){return (m<0?'閏':'')+'正二三四五六七八九十冬臘'[Math.abs(m)-1]+'月'+(d===10?'初十':d===30?'三十':d===20?'二十':['初','十','廿'][Math.floor(d/10)]+'十一二三四五六七八九'[d%10])}
function matches(a){return months.flatMap(([s,y,m],i)=>{let t=s+a.d-1;return m===a.m&&t<months[i+1]?.[0]&&new Date(t*ms).getUTCFullYear()===2027?[fmt(t)]:[]})}
function step(n){
 const p=$('pick')
 if(!p.value||!p.validity.valid){showToday();return}
 p.valueAsNumber=Math.max(Date.parse(p.min),Math.min(Date.parse(p.max),p.valueAsNumber+n*ms));leaf()
}
function localDay(now=new Date()){
  return Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/ms
}
let lastDay=localDay(),timer
function showToday(){
  lastDay=localDay()
  $('pick').valueAsNumber=lastDay*ms
  leaf()
}
function syncDay(){
  const now=new Date(),day=localDay(now)
  if(day!==lastDay){
    if($('pick').valueAsNumber===lastDay*ms)showToday()
    else $('today').disabled=$('pick').valueAsNumber===day*ms
    lastDay=day
  }
  clearTimeout(timer)
  timer=setTimeout(syncDay,new Date(now.getFullYear(),now.getMonth(),now.getDate()+1)-now+100)
}
$('pick').onchange=leaf
function desc(a){
 const c=cn(a).replace('閏','闰').replace('臘','腊')
 return lang===2?c:cn(a)+' · '+(a.m<0?ui.leap:ui.m)+' '+Math.abs(a.m)+' · '+ui.d+' '+a.d
}
function cards(lines,annualSign=-1){return '<div class="paper readings">'+lines.map((v,i)=>'<article><h3><span class="mark">'+(lang===2?'爱业学安福':'愛業學安福')[i]+'</span>'+topics[i]+'</h3>'+(i===4&&annualSign>=0?'<div class="fanRole">'+roleName(annualSign)+'</div>':'')+'<p>'+v+'</p>'+(i===4&&annualSign>=0?'<small>'+ui.roleNote+'</small>':'')+'</article>').join('')+'</div>'}
function reveal(z,a,t,scroll=true){
 if(!Number.isFinite(t)){$('finder').reset();$('note').textContent=ui.private}
 profile=Number.isFinite(t)?almanac(t):null;sign=z;leaf()
 Array.from($('zoo').children).forEach((b,k)=>b.setAttribute('aria-pressed',k===z))
 const [title,...advice]=annual(z),r=$('result'),e=profile?.year.element
 r.innerHTML=`<div class="tag">${ui.zodiac} · ${z+1}/12</div><h2>${lang===2?'':chars[z]+' · '}${animal(z,e)}</h2>
 ${profile?`<div class="paper"><div class="tag">${ui.lunar} · ${a.y}</div><h3>${desc(a)}</h3><b>2027</b><p>${matches(a).join(' / ')||(a.m<0?ui.noLeap:ui.noDay)}</p></div>
 <div class="birthgrid"><div><b>${ui.year} · ${profile.year.code}</b>${animal(z,e)}</div><div><b>${ui.month} · ${branches[profile.branch]}</b>${names[profile.branch]}</div><div><b>${ui.birth} · ${profile.day.code}</b>${animal(profile.day.animal,profile.day.element)}</div></div>
 <p class="tokens">${ui.symbol} · <strong>${colour[e]} · ${numbers[e]}</strong></p><small>${profile.edge?ui.edge:''} <a href="${guideURL('birth')}">${ui.method}</a></small>`:`<small>${ui.general}</small>`}
 <div class="jump"><button onclick="go('compatibility')">${ui.compat} ↓</button><button onclick="go('outlook')">${ui.outlook} ↓</button></div>
 ${matchPanel(z)}<button type="button" class="inlineShare" id="resultShare">${ui.share}</button>
 <div class="line" id="outlook"><div class="tag">${ui.outlook}</div><h2>${title}</h2>
 <a target="_blank" rel="noopener" href="${sourceFor(z)}">${themes[z]}</a><small>${ui.source}</small>
 <p class="tokens">${ui.window} · <strong>${lucky(z)}</strong><br>${ui.month} · ${names[(13-z)%12]} · ${ui.six}</p>${cards(advice,z)}${fanMonths(z)}
 <small>${ui.disclaimer}</small><button class="btn" onclick="go('day')">${ui.day} ↓</button></div>`
 $('lookup').oninput=filterPairs;filterPairs();r.hidden=false
 if(scroll){r.focus({preventScroll:true});go('result')}
}
function leaf(){
 const t=$('pick').valueAsNumber/ms
 $('today').disabled=t===localDay()
 $('prev').disabled=!Number.isFinite(t)||t<=Date.parse($('pick').min)/ms
 $('next').disabled=!Number.isFinite(t)||t>=Date.parse($('pick').max)/ms
 if(!$('pick').validity.valid||!Number.isFinite(t)){ $('today').disabled=false;$('leaf').textContent=ui.invalid;return}
 const {a,day,branch,officer,term,edge}=almanac(t)
 const tie=sign<0?'':day.animal===(13-sign)%12?ui.six:day.animal===sign?ui.same:day.animal%4===sign%4?ui.three:''
 $('leaf').innerHTML=`<h2>${fmt(t)}</h2><p>${desc(a)} · ${names[a.z]}${a.m===1&&a.d===1?' · '+ui.newyear:''}</p>
 <div class="tag">${sign<0?ui.all:names[sign]} · ${ui.day}</div>
 <div class="dayinfo"><b>${day.code} · ${animal(day.animal,day.element)}</b><h3>${officers[officer]}</h3>
 <p>${term?term+' · ':''}${ui.month} · ${names[branch]}${tie?' · '+tie:''}</p>
 ${profile?'<b>'+ui.focus+' · '+topics[mod(day.element-profile.day.element,5)]+'</b>':''}
 <small>${ui.terms} · <a href="${guideURL('days')}">${ui.method}</a></small></div>${cards(dayLines(t,sign))}`
}
function resetResult(){
 profile=null;sign=-1;$('result').hidden=true;$('result').innerHTML=''
 for(const b of $('zoo').children)b.removeAttribute('aria-pressed');leaf()
}
$('finder').onchange=()=>{resetResult();$('note').textContent=ui.private}
$('finder').onsubmit=e=>{
 e.preventDefault()
 const t=Date.UTC(+$('yy').value,$('mm').value-1,+$('dd').value)/ms
 if(!$('yy').value||!$('mm').value||!$('dd').value||!Number.isFinite(t)||new Date(t*ms).getUTCDate()!==+$('dd').value){resetResult();$('note').textContent=ui.invalid;return}
 $('note').textContent=ui.private;const a=lunar(t);reveal(a.z,a,t)
}
$('clearBirth').onclick=()=>{$('finder').reset();resetResult();$('note').textContent=ui.private;$('dd').focus()}
for(let i=1;i<=31;i++)$('dd').add(new Option(i,i))
for(let i=1;i<=12;i++)$('mm').add(new Option(i,i))
for(let i=2027;i>=1902;i--)$('yy').add(new Option(i,i))
$('pick').valueAsNumber=lastDay*ms
function refresh(){
 for(const [sel,k] of Object.entries({'.logo b':'brand','header nav button':'day','header nav a':'guide','.lead':'lead','label':'dob','form .btn':'show','#note':'private','#clearBirth':'clear','.hero + div':'preview','#day .tag':'day','#today':'today','#day > small':'disclaimer','.guideLink':'about','#shareTitle':'card','#nativeShare':'share','#saveImage':'save','#copyText':'copy','#cardStatus + small':'hold','#captionArea summary':'caption'}))document.querySelector(sel).textContent=ui[k]
 for(const [id,k] of Object.entries({dd:'d',mm:'m',yy:'y',prev:'prev',next:'next',pick:'choose',exitShare:'close',captionText:'caption'}))$(id).setAttribute('aria-label',ui[k])
 for(const id of ['dd','mm','yy'])$(id).options[0].textContent=ui[id[0]]
 for(let i=1;i<=12;i++)$('mm').options[i].textContent=new Date(2027,i-1,1).toLocaleString(locale,{month:'long'})
 document.querySelector('.hero img').alt=ui.goat
 document.querySelector('.hero .tag').textContent='✦ '+ui.edition+' · '+(lang===2?'丁未羊年通胜':'丁未羊年通勝')
 document.querySelector('.seal').textContent=lang===2?'通胜':'通勝'
 document.querySelector('footer span:last-child').textContent='@hcfoo · X'
 document.querySelector('meta[name=description]').content=ui.lead
 $('storyMode').textContent='TikTok · Instagram 9:16'
 $('squareMode').textContent='X · '+ui.square+' 1:1'
 $('zoo').innerHTML=names.map((n,i)=>'<button onclick="reveal('+i+')"><span>'+chars[i]+'</span>'+(lang===2?'':n)+'</button>').join('')
 if(sign>=0)reveal(sign,profile?.a,profile?.t,false);else leaf()
}
startLang(refresh);syncDay();initShare()
window.addEventListener('pageshow',syncDay)
window.addEventListener('focus',syncDay)
document.addEventListener('visibilitychange',syncDay)
