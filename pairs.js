const pairs=[["AtomMer","atommer",false,["Atom","Aphichaya Kamnoetsirikun","1997-11-20"],["Mersedes","Siripath Sarakune","2001-10-13","https://glarchive.net/actresses/siripath-sarakune"]],["BMineNear","bminenear",false,["B Mine","Jiratchaya Komontut","2003-07-23"],["Near","Inthira Thammajaroen","1998-11-10"]],["ChristineMae","christinemae",false,["Christine","Christine Gulasatree Michalsky","1995-09-10"],["Mae","Methakarn Anektanasuwan","1999-04-05"]],["FayeYoko","fayeyoko",true,["Faye","Peraya Malisorn","1994-10-14"],["Yoko","Apasra Lertprasert","2001-07-19"]],["FreenBecky","freenbecky",false,["Freen","Sarocha Chankimha","1998-08-08"],["Becky","Rebecca Patricia Armstrong","2002-12-05"]],["GarnMie","garnmie",false,["Garn","Nuttacha Ratchayangkanont","1997-01-31"],["Mimie","Bhapat Ahchariyasripong","2001-04-03"]],["GiftAomsin","giftaomsin",false,["Gift","Sirinart Sugandharat","1995-10-10"],["Aomsin","Nuttharat Papirom","1998-11-01"]],["IceMemi","icememi",true,["Ice","Ice Amena Gul","1993-04-27"],["Memi","Memi Muanfun Baesakul","1998-04-11"]],["IzeMarissa","izemarissa",false,["Ice","Papichaya Pattaralikitsakul","1993-07-05","https://glspotlight.com/actresses/ice-papichaya"],["Marissa Lloyd","Marissa Lloyd","2004-06-01","https://www.sapphiceffect.com/stars/marissa"]],["MinagiBam","minagibam",false,["Minagi","Warisaya Boonyatap","2003-09-10"],["Bam","Rinrada Wisutthiareeruk","1998-06-06"]],["MookPink","mookpink",false,["Mooky","Napapach Thitakawin","2004-03-18"],["Pinky","Subhisara Suksathan","1999-06-10","https://glspotlight.com/actresses/pinky"]],["NattPitcha","nattpitcha",false,["Natt","Nattamon Chokejindachai","1995-12-11"],["Pitcha","Pitchatorn Santinatornkul","1998-02-09"]],["NoonPraewa","noonpraewa",false,["Noon","Thunyaphat Inyawilert","2001-01-08"],["Praewa","Putticha Boonyamas","2003-01-24"]],["PamArhoung","pamarhoung",false,["Pam","Pam Tarradee Watancharoen","2002-01-08"],["Arhoung","Arhoung Nattawadee Pipobpornchai","2004-09-05"]],["TanYada","tanyada",true,["Tan","Duangkaew Piyaoui","2000-03-20"],["Yada","Narilya Gulmongkolpech","2000-03-26"]],["TianKitty","tiankitty",false,["Tian","Atcharee Buakhiao","1995-12-24"],["Kitty","Nunthaphuck Aranyakasemsuk","2006-10-09","https://glspotlight.com/actresses/kitty"]],["YingAom","yingaom",false,["Ying","Ying Anada Prakobkit","1996-02-22"],["Aom","Aom Punyawee Jungcharoen","1995-09-20"]],["ZenPat","zenpat",false,["Zen","Napat Zen Youngblood","2008-06-16"],["Pat","Apirum Chareonthaitawee","2005-09-01"]],["LingOrm","lingorm",false,["Lingling","Sirilak Kwong","1995-05-11"],["Orm","Kornnaphat Sethratanapong","2002-05-27"]],["NamtanFilm","namtanfilm",false,["Namtan","Tipnaree Weerawatnodom","1996-07-01"],["Film","Rachanun Mahawan","2000-07-14"]],["MilkLove","milklove",false,["Milk","Pansa Vosbein","1996-07-31"],["Love","Pattranite Limpatiyakorn","2000-05-23"]],["EngLot","englot",false,["Engfa","Engfa Waraha","1995-02-15"],["Charlotte","Charlotte Austin","1998-12-21"]],["LMSY","lmsy",false,["Lookmhee","Punyapat Wangpongsathaporn","1999-02-18"],["Sonya","Saranphat Pedersen","1999-04-19"]],["EmiBonnie","emibonnie",false,["Emi","Thasorn Klinnium","1998-04-25"],["Bonnie","Pattraphus Borattasuwan","2004-01-27"]],["LenaMiu","lenamiu",false,["Lena","Lorena Schuett","1999-11-25"],["Miu","Natsha Taechamongkalapiwat","2001-11-25"]],["JanJingJing","janjingjing",false,["Jan","Ployshompoo Supasap","1995-01-05"],["JingJing","JingJing Yu","1997-04-01"]],["GinJay","ginjay",false,["Ginny","Natnicha Pratipnatsiri","2000-12-17"],["Jayna","Angelina Stevens","2006-02-17"]],["FayeAtom","fayeatom",false,["Faye","Peraya Malisorn","1994-10-14"],["Atom","Pariya Piyapanopas","2001-11-13"]],["KaoJane","kaojane",false,["Kao","Supassra Thanachat","1995-04-29"],["Janeyeh","Methika Jiranorraphat","1999-06-19"]],["BleJie","blejie",false,["Mable","Siriwalee Siriwibool","1997-04-23"],["Pangjie","Paphavarin Sawasdiwech","2005-08-16"]],["OrmFolk","ormfolk",false,["Ormsin","Supitcha Limsommut","1995-05-30"],["Folk","Sutima Korkiatvanich","2000-05-16"]],["AndaLookkaew","andalookkaew",false,["Anda","Anunta Teavirat","1998-04-11"],["Lookkaew","Kamollak Sangsubsin","2000-04-27"]],["FayMay","faymay",false,["Fay","Fay Kanyaphat Na Nakhon","2001-12-02"],["May","May Yada Watcharamusik","1997-10-31"]],["ViewMim","viewmim",false,["View","Benyapa Jeenprasom","2002-06-04"],["Mim","Rattanawadee Wongthong","2004-05-22"]],["OomBam","oombam",false,["Oom","Eisaya Hosuwan","1996-07-04"],["Bam","Saralee Prasitdumrong","1998-10-08"]],["AppleMim","applemim",false,["Apple","Lapisara Intarasut","1994-09-01"],["Mim","Panthita Chencharoentham","2000-07-04"]],["NamneungNoey","namneungnoey",false,["Namneung","Milin Watinthanakit","1996-11-11"],["Noey","Kanteera Wadcharathadsanakul","1997-04-09"]],["TKNur","tknur",false,["Tangkwa","Phinyanech Aungsuwan","2003-11-13"],["Nur","Desoraya Techapaibul","2000-12-09"]],["NattyYeepun","nattyyeepun",false,["Natty","Natthamon Jantraviphart","2002-11-18"],["Yeepun","Purichaya Saranark","2005-11-10"]],["ShellyPundao","shellypundao",true,["Shelly","Phetsai Chanrueng","2003-07-21"],["Aom","Pundao Panyabaramee","1999-06-18"]],["MeenBabe","meenbabe",false,["Meena","Meena Rina Chatamonchai","1997-10-12"],["Aoom","Aoom Thaweeporn Phingchamrat","1996-03-17"]],["LillyBelle","lillybelle",false,["Lilly","Ladapa Thongkham","2002-05-23"],["Belle","Jiratchaya Kittavornsakul","2005-05-01"]],["MieAya","mieaya",false,["Miephat","Phattaranan Padpai","1999-03-01"],["Aya","Orapan Phongmaykin","2000-02-21"]],["NileNamwan","nilenamwan",false,["Nile","Chanidapa Sommitthanakul","1998-02-06"],["Namwan","Natchaya Vongbut","2003-01-16"]],["TungpangJessie","tungpangjessie",false,["Tungpang","Pattaravadee Laosa","1998-09-15"],["Jessie","Natsiya Prommart","2001-03-30"]],["PrigkhingFah","prigkhingfah",false,["Prigkhing","Sureeyares Yakares","2002-11-24"],["Thongfah","Alicha Sripratak","2003-03-15"]],["MingmingNepjune","mingmingnepjune",false,["Mingming","Kanyakorn Namboonruang","2006-12-27"],["Nepjune","Nutkitta Poonsukwattana","2004-09-24"]],["BamBamBaipor","bambambaipor",false,["Bambam","Niwirin Limkangwalmongkol","1997-05-14"],["Baipor","Thitiya Jirapornsilp","2005-01-04"]],["PraifahBebell","praifahbebell",false,["Plaifah","Penpat Kairapee","2003-08-20"],["Bebell","Patthanarat Ketkaew","2004-05-10"]],["IngCartoon","ingcartoon",false,["Ing","Tanatcha Devahastin","1999-07-07","https://www.sapphiceffect.com/stars/ing"],["Cartoon","Kittaya Iemnopmanee","2006-08-14"]],["PuinoonBint","bintpuinoon",false,["Bint","Sireethorn Leearamwat","1993-12-04"],["Puinoon","Warangsiri Tanajarusworaphat","1999-03-03"]],["MyyuChanya","myyuchanya",false,["Myyu","Khawisara Singplod","1999-10-18"],["Chanya","Chanya Amarit Duval","1996-08-11"]],["FayGene","faygene",false,["Fay","Apisara Lertwisettheerakul","1999-12-08"],["Gene","Ornalin Leelaburanathanakul","2002-03-10"]],["KapookCiize","kapookciize",false,["Kapook","Ploynira Hiruntaveesin","1994-10-29"],["Ciize","Rutricha Phapakithi","1999-09-23"]],["TanYuyu","tanyuyu",false,["Tan","Duangkaew Piyaoui","2000-03-20"],["Yuyu","Ornicha Ongsritrakul","1999-11-11"]]]
// Keep the year score intact. Secondary comparisons only order equal scores.
function affinity(a,b){
 return (13-a)%12===b?3:a===b?1:a%4===b%4?2:0
}
function detailsFor(person,nick){
 if(!profile || !person || nick==='Pinky')return 0
 return affinity(profile.branch,person.branch)+affinity(profile.day.animal,person.day.animal)+Number(!!elementLink(profile.day.element,person.day.element))
}
// Stable daily seed for remaining ties, independent of browser locale and refreshes.
function pickOrder(key,z){
 let n=profile?profile.t:z
 for(const c of key)n=Math.imul(n^c.charCodeAt(0),16777619)
 n=Math.imul(n^(n>>>16),0x45d9f3b)
 return (n^(n>>>16))>>>0
}
const castCalendar=new Map()
function castEntry(birth){
 if(!castCalendar.has(birth))castCalendar.set(birth,almanac(Date.parse(birth)/ms))
 return castCalendar.get(birth)
}
function matchData(z){
 const people=new Map()
 const list=pairs.map(([name,slug,past,...cast])=>{
 const url='https://sapphosarc.com/ships/'+slug+'/'
 const members=cast.map(([nick,full,birth,src])=>{
 const sign=full==='Marissa Lloyd'?null:castEntry(birth).a.z
 const base=sign===null?null:sign===(13-z)%12?3:sign!==z&&sign%4===z%4?2:0
 const person=sign===null?null:castEntry(birth),yr=person?.year
 const link=profile&&yr?elementLink(profile.year.element,yr.element):''
 const points=base===null?null:base+Number(!!link)
 const p={tie:detailsFor(person,nick),order:pickOrder(full,z),id:people.get(full)?.id??people.size,nick,full,birth,sign,points,base,link,element:yr?elements[yr.element]:'',src:src||url}
 people.set(full,p);return p})
 return {name,url,past,members,tie:members[0].tie+members[1].tie,order:pickOrder(name,z),score:members.some(p=>p.sign===null)?-1:members[0].points+members[1].points}
 }).sort((a,b)=>b.score-a.score||b.tie-a.tie||a.order-b.order)
 const all=[...people.values()]
 const ranked=all.filter(p=>p.points!==null).sort((a,b)=>b.points-a.points||b.tie-a.tie||a.order-b.order)
 return {list,all,harmony:ranked.filter(p=>p.base===3),best:list.slice(0,1),stars:ranked.slice(0,3)}
}
function starName(p){return p.nick===p.full?p.nick:p.full.startsWith(p.nick+' ')?p.full.split(' ').slice(0,2).join(' '):p.nick+' '+p.full.split(' ')[0]}
function cpName(c){return c.name+(c.past?' ('+ui.past+')':'')}
function maxScore(){return profile?8:6}
function pointsText(p){
 if(p.points===null)return ui.unknown
 return (p.base===3?ui.six+' +3':p.base===2?ui.three+' +2':ui.other)+(p.link?' · '+p.link+' +1':'')
}
function matchPanel(z){
 const {list,best,stars,harmony,all}=matchData(z)
 const label=names[z]+' + '+names[(13-z)%12]
 const max=maxScore()/2
 const clean=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
 const row=c=>`<details data-search="${clean(c.name+(c.name==='PuinoonBint'?'PNB BintPuinoon':'')+c.members.map(p=>p.nick+p.full).join(''))}"><summary>${cpName(c)} <span>${c.score<0?ui.unknown:c.score+' / '+maxScore()}</span></summary>${c.members.map(p=>`<p><b>${starName(p)}</b> · ${p.sign===null?ui.dispute:animal(p.sign,elements.indexOf(p.element))}<br>${pointsText(p)}<small>${p.sign===null?ui.unknown:p.nick==='Pinky'?'06/1999':fmt(Date.parse(p.birth)/ms)} · <a href="${p.src}" target="_blank" rel="noopener">${ui.profile} ↗</a></small></p>`).join('')}</details>`
 return `<section class="paper affinity" id="compatibility"><div class="tag">${ui.compat}</div><h2>${ui.destiny}</h2>
 <ol class="podium">${stars.map((p,i)=>`<li><span>${i+1}</span><div><strong>${starName(p)}</strong><small>${names[p.sign]} · ${pointsText(p)}</small>${explainPick(p,z,all)}</div><b>${p.points}/${max}</b></li>`).join('')}</ol>
 <div class="duo"><b>${ui.featureCP} · ${best[0].score}/${maxScore()}</b><h3>${cpName(best[0])}</h3><small>${best[0].members.map(m=>starName(m)+' ('+m.points+'/'+max+')').join(' + ')}</small></div>
 <small>${profile?ui.tieNote:ui.signNote} <a href="${guideURL('method')}">${ui.method} ↗</a></small>
 <details><summary>${ui.six} · ${label}</summary><p>${ui.partners}</p><div class="starList">${harmony.map(p=>'<span>'+starName(p)+'</span>').join('')}</div></details>
 <details class="directory"><summary>${ui.directory}</summary><input type="search" id="lookup" placeholder="${ui.search}" aria-label="${ui.search}"><small id="count" aria-live="polite"></small><div id="matches">${list.map(row).join('')}</div></details></section>`
}
function filterPairs(){
 const term=$('lookup').value.toLowerCase().replace(/[^a-z0-9]/g,'')
 let count=0
 for(const el of $('matches').children){el.hidden=!el.dataset.search.includes(term);if(!el.hidden)count++}
 $('count').textContent=count?count+' / 55':ui.none
}
function explainPick(p,z,all){
 const reason=p.base===3?ui.whySix:p.base===2?ui.whyThree:ui.whyElse
 let body='<p>'+names[z]+' + '+names[p.sign]+' · '+reason+'</p>'
 if(profile){
  const me=elements[profile.year.element]
  body+='<p>'+(p.link||me+' + '+p.element)+' · '+(!p.link?ui.noExtra:me===p.element?ui.sameBonus:ui.feeds)+'</p>'
  if(all.some(q=>q.id!==p.id&&q.points===p.points)){
   const b=castEntry(p.birth)
   body+='<p><b>'+ui.tieDetail+'</b><br>'+(p.nick==='Pinky'?ui.unknown:
   ui.month+' +'+affinity(profile.branch,b.branch)+' · '+ui.birth+' +'+(affinity(profile.day.animal,b.day.animal)+Number(!!elementLink(profile.day.element,b.day.element))))+'</p>'
   if(all.some(q=>q.id!==p.id&&q.points===p.points&&q.tie===p.tie))body+='<p>'+ui.fixed+'</p>'
  }
 }
 return '<details class="why"><summary>'+ui.whyMatch+'</summary>'+body+'</details>'
}
