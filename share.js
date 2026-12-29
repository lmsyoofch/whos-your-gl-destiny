function cardData(key,z,t){
 const zodiac=z<0?ui.all:animal(z,profile?.year.element),data={key,zodiac,title:zodiac,sub:ui.outlook,items:[]}
 if(key==='summary'&&profile){
  const {stars,best}=matchData(z),e=profile.year.element
  data.sub=ui.summaryCard
  data.items=[[ui.destiny,starName(stars[0])],[ui.featureCP,cpName(best[0])],[topics[4],roleName(z)],[ui.symbol,colour[e]+' · '+numbers[e]]]
 }else if(key.startsWith('actress-')){
  const p=matchData(z).all[Number(key.slice(8))]
  data.sub=ui.compat
  data.items=[[ui.actress,starName(p)],[ui.zodiac,p.sign===null?ui.dispute:names[z]+' + '+names[p.sign]+' · '+(p.base===3?ui.six:p.base===2?ui.three:p.sign===z?ui.same:ui.other)],[ui.score,p.sign===null?ui.unknown:p.points+' / '+(maxScore()/2)+' · '+(profile?(p.link||elements[profile.year.element]+' + '+p.element):names[p.sign])]]
 }else if(key==='matches'||key.startsWith('cp-')){
  const {best,stars,list,harmony}=matchData(z)
  data.sub=ui.compat
  if(key==='matches'){
   data.items=[[ui.destiny+' · '+stars[0].points+'/'+(maxScore()/2),starName(stars[0])],[ui.runners,stars.slice(1).map(starName).join(' · ')],[ui.featureCP+' · '+best[0].score+'/'+maxScore(),cpName(best[0])]]
  }else{
   const cp=list.find(c=>c.name===key.slice(3))
   data.items=[[ui.cp,cpName(cp)+' · '+(cp.score<0?ui.unknown:cp.score+' / '+maxScore())],...cp.members.map(m=>[starName(m),m.sign===null?ui.dispute:animal(m.sign,elements.indexOf(m.element))+' · '+pointsText(m)])]
  }
 }else if(key==='zodiac'){
  data.sub=ui.zodiac
  data.items=[[ui.zodiac,zodiac+'  ·  '+chars[z]],[ui.six,names[(13-z)%12]],[ui.three,[z,z+4,z+8].map(i=>names[i%12]).join('  ·  ')]]
 }else{
  const isDay=key.startsWith('day'),i=Number(key.split('-')[1])
  const values=isDay?dayLines(t,z):annual(z).slice(1)
  data.sub=isDay?fmt(t)+' · '+officers[almanac(t).officer]:ui.outlook
  data.items=topics.map((topic,j)=>[topic,values[j]])
  if(Number.isInteger(i)){
   data.title=topics[i];data.items=[[isDay?ui.day:annual(z)[0],values[i]]]
   data.sub=zodiac+' · '+(isDay?fmt(t):'2027')
  }else if(!isDay)data.sub='2027 · '+annual(z)[0]
 }
 const caption=items=>[data.title+' · '+data.sub,...items.map(([a,b])=>a+' · '+b),'Who’s Your GL Destiny? · Tung Shing 2027 · @hcfoo · X','#ThaiGL #ChineseZodiac'].join('\n\n')
 data.caption=caption(data.items)
 if(data.caption.length>270)data.caption=caption([data.items[data.items.length===5?4:0]])
 if(data.caption.length>270&&(key==='year'||key==='year-4')){
  const luck=annual(z)[5]
  data.caption=luck+'\n\n#ThaiGL · @hcfoo'
 }
 if(data.caption.length>275)data.caption=caption([])
 if(key==='summary')data.caption=[data.title+' · 2027',...data.items.map(row=>row[1]),'https://whos-your-gl-destiny.vercel.app','@hcfoo #ThaiGL'].join('\n')
 return data
}
function drawCard(canvas,d,story,art){
 const H=story?1920:1080
 canvas.width=1080;canvas.height=H
 const c=canvas.getContext('2d'),red='#a22c1e',ink='#41261b',gold='#a06b28'
 const fill=(x,y,w,h,colour)=>{c.fillStyle=colour;c.fillRect(x,y,w,h)}
 const font=(s,b=false)=>c.font=(b?'bold ':'')+s+'px '+(lang===1?'CardThai, CardChinese, Arial, sans-serif':lang===2?'CardChinese, Arial, sans-serif':b?'Arial, CardChinese, sans-serif':'Georgia, CardChinese, serif')
 const text=(v,x,y,s,col,b=false,w=900)=>{
  font(s,b);c.fillStyle=col;c.fillText(v,x,y,w)
 }
 const lines=(v,s,w)=>{
  font(s);let a=['']
  if(lang===1||lang===2){
    const tokens=typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter(locale,{granularity:'word'}).segment(v),x=>x.segment):Array.from(v)
    for(const token of tokens){
     const next=a.at(-1)+token
     if(a.at(-1)&&c.measureText(next).width>w)a.push(token.trimStart())
     else a[a.length-1]=next
    }
    return a.filter(x=>x.trim())
  }
  const sep=v.includes('  ·  ')?'  ·  ':' '
  for(const word of v.split(sep)){let next=a.at(-1)?a.at(-1)+sep+word:word;if(c.measureText(next).width>w&&a.at(-1))a.push(word);else a[a.length-1]=next}
  return a
 }
 fill(0,0,1080,H,red)
 fill(19,19,1042,H-38,'#fff4d9')
 for(const pad of [32,40]){c.strokeStyle=gold;c.lineWidth=pad===32?3:1;c.strokeRect(pad,pad,1080-2*pad,H-2*pad)}
 const x=story?94:80,w=story?850:920,top=story?232:101,bottom=story?1575:987
 if(art&&art.width){
  c.save();c.globalCompositeOperation='multiply'
  const size=story?325:245;c.drawImage(art,story?649:768,story?149:51,size,size);c.restore()
 }
 text('WHO’S YOUR GL DESTINY?',x,top,story?32:26,red,true,550)
 text(d.title,x,top+(story?130:104),story?105:94,red,false,story?535:650)
 text(d.sub,x,top+(story?196:158),story?38:31,ink,true,story?535:665)
 const y0=top+(story?254:204),n=d.items.length,space=bottom-y0-50
 fill(x,y0,w,3,gold)
 let size=n===1?(story?76:60):n===3?(story?59:48):(story?46:36)
 const label=story?33:26,margin=story?26:15
 let rows,total
 do{
  rows=d.items.map(([a,b])=>[a,lines(b,size,w-4)])
  total=rows.reduce((h,[a,ls])=>h+label+margin+ls.length*size*(lang===1?1.38:1.17),0)
  if(total<=space-n*margin||size<=18)break
  size--
 }while(true)
 const gap=(space-total)/n
 let y=y0+gap/2
 rows.forEach(([a,ls],i)=>{
  if(i)fill(x,y-gap/2,w,1,'#cda467')
  y+=label;text(a.toUpperCase(),x,y,label,red,true,w)
  y+=margin
  for(const line of ls){y+=size*(lang===1?1.38:1.17);text(line,x,y-size*.17,size,ink,false,w)}
  y+=gap
 })
 fill(x,bottom-40,w,2,gold)
 text(d.key==='summary'?'whos-your-gl-destiny.vercel.app':'GL  ·  '+ui.fun,x,bottom,story?26:22,gold,true,545)
 c.textAlign='right';text('@hcfoo · X',x+w,bottom,story?30:24,red,true,360);c.textAlign='left'
 return {size,gap}
}
function initShare(){
 const modal=$('shareBox'),preview=$('cardImage'),status=$('cardStatus')
 let data,story=false,file,version=0
 async function render(){
  const v=++version,canvas=document.createElement('canvas'),art=document.querySelector('.hero img')
  preview.removeAttribute('src');preview.alt='';$('captionText').value=data.caption;status.textContent='';file=null
  $('nativeShare').disabled=true;$('saveImage').removeAttribute('href')
  $('squareMode').setAttribute('aria-pressed',!story);$('storyMode').setAttribute('aria-pressed',story)
  if(document.fonts){
   await Promise.allSettled(['CardChinese','CardThai'].map(f=>document.fonts.load('32px '+f)))
   if(v!==version)return
  }
  drawCard(canvas,data,story,location.protocol!=="file:"&&art.complete&&art.naturalWidth?art:null)
  preview.src=canvas.toDataURL('image/png');preview.alt=[data.title,data.sub,...data.items.flat()].join(' · ')
  const name='GLDestiny-'+data.zodiac.replaceAll(' ','')+'-'+data.key+(story?'-story':'-square')+'.png'
  $('saveImage').download=name;$('saveImage').href=preview.src
  $('captionText').value=data.caption
  canvas.toBlob(blob=>{
   if(v!==version||!blob)return
   file=new File([blob],name,{type:'image/png'})
   const native=!!navigator.share&&!!navigator.canShare?.({files:[file]})
   $('nativeShare').hidden=!native;$('nativeShare').disabled=!native
  },'image/png')
 }
 const type=$('cardType'),subject=$('subject')
 function choose(){
  const k=type.value
  subject.hidden=!['actress','cp'].includes(k)
  if(!subject.hidden){
   const {all,list,stars}=matchData(sign)
   const options=k==='cp'?list.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(c=>new Option(cpName(c),'cp-'+c.name)):all.slice().sort((a,b)=>starName(a).localeCompare(starName(b))).map(p=>new Option(starName(p),'actress-'+p.id))
   subject.replaceChildren(...options)
   subject.value=k==='cp'?'cp-'+list[0].name:'actress-'+stars[0].id
   subject.setAttribute('aria-label',ui[k])
  }
  update()
 }
 function update(){
  data=cardData(subject.hidden?type.value:subject.value,sign,$('pick').valueAsNumber/ms)
  $('captionArea').open=false;render()
 }
 type.onchange=choose;subject.onchange=update
 $('openShare').onclick=()=>openCards(true)
 $('result').addEventListener('click',e=>{if(e.target.closest('#resultShare'))openCards(false)})
 function openCards(daily){
  const choices=[]
  const add=(k,v)=>choices.push(new Option(v,k))
  if(sign>=0){
   if(profile)add('summary',ui.summaryCard)
   for(const k of ['matches','actress','cp','zodiac','year'])add(k,k==='matches'?ui.compat:k==='year'?ui.outlook:ui[k])
   topics.forEach((v,i)=>add('year-'+i,'2027 · '+v))
  }
  if($('pick').validity.valid&&Number.isFinite($('pick').valueAsNumber)){
   add('day',ui.day);topics.forEach((v,i)=>add('day-'+i,ui.day+' · '+v))
  }
  if(!choices.length){$('pick').focus();return}
  type.replaceChildren(...choices)
  if(daily){
   if(!choices.some(o=>o.value==='day')){$('pick').focus();return}
   type.value='day'
  }
  choose();modal.showModal();countGL('open');modal.scrollTop=0
 }
 $('squareMode').onclick=()=>{story=false;render()}
 $('storyMode').onclick=()=>{story=true;render()}
 modal.onclose=()=>{
  ++version;file=null;data=null;preview.removeAttribute('src');preview.alt=''
  $('captionText').value='';$('saveImage').removeAttribute('href');$('saveImage').removeAttribute('download')
 }
 $('exitShare').onclick=()=>modal.close()
 $('nativeShare').onclick=async()=>{
  try{await navigator.share({files:[file]});countGL('share')}catch(e){if(e.name!=='AbortError')status.textContent=ui.hold}
 }
 $('saveImage').onclick=()=>{if(file||$('saveImage').hasAttribute('href'))countGL('save')}
 $('copyText').onclick=async()=>{
  try{await navigator.clipboard.writeText($('captionText').value);status.textContent=ui.copied;countGL('copy')}
  catch{$('captionArea').open=true;$('captionText').select();status.textContent=ui.manual}
 }
}
