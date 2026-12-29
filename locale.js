const $=id=>document.getElementById(id),go=id=>$(id).scrollIntoView()
const codes=['en','th','zh','pt'],locales=['en-GB','th-TH-u-ca-gregory','zh-CN','pt-BR']
let lang=0,locale,ui,names,elements,colour,topics,chars,careers,learning,gentle,seasonLove,fanSeason,themes5,themes,moves,accents,personalFocus,readings,termNames,officers
const words=`brand|Fan Almanac|ปฏิทินแฟนคลับ|粉丝通胜|Almanaque de fãs
guide|Reader’s Guide|คู่มือ|阅读指南|Guia
day|Daily guide|รายวัน|每日指南|Guia diário
edition|Thai GL edition|ฉบับซีรีส์ GL ไทย|泰国 GL 特辑|Edição GL tailandês
lead|Find your lunar birthday, explore your 2027 outlook and discover your Thai GL matches.|ค้นหาวันเกิดตามปฏิทินจีน อ่านแนวทางปี 2027 และดูว่าคุณเข้ากับคู่ GL ไทยคู่ไหน|查农历生日，看看你的 2027 年运势和泰国 GL 生肖配对。|Descubra seu aniversário lunar, as tendências para 2027 e suas combinações no GL tailandês.
dob|Date of birth (Gregorian)|วันเกิดตามปฏิทินสากล (ค.ศ.)|公历出生日期|Data de nascimento (calendário gregoriano)
d|Day|วัน|日|Dia
m|Month|เดือน|月|Mês
y|Year|ปี ค.ศ.|年|Ano
show|Reveal my 2027 reading|ดูคำแนะนำปี 2027|查看我的 2027 年运势|Ver minha leitura de 2027
private|Same birthday, same 2027 results. Your birthday stays on this device. Daily guidance follows the date.|วันเกิดเดิมได้ผลปี 2027 เหมือนเดิม วันเกิดอยู่ในเครื่องนี้เท่านั้น คำแนะนำรายวันเปลี่ยนตามวันที่|生日相同，2027 年结果相同。生日仅在本机使用，每日指引随日期变化。|A mesma data de nascimento dá o mesmo resultado em 2027. Ela fica neste dispositivo. As dicas diárias seguem o calendário.
summaryCard|My 2027 GL card|การ์ด GL ปี 2027 ของฉัน|我的 2027 GL 卡片|Meu cartão GL de 2027
whyMatch|Why you match|ทำไมถึงเข้ากัน|配对理由|Por que combinam
whySix|These signs form one of the six traditional pairs.|สองนักษัตรนี้เป็นหนึ่งในหกคู่สมพงศ์|这两个生肖是传统六合中的一对。|Estes signos formam um dos seis pares tradicionais.
whyThree|Both signs belong to the same group of three.|ทั้งสองนักษัตรอยู่ในกลุ่มสามสมพงศ์เดียวกัน|这两个生肖同属一个三合局。|Os dois signos fazem parte do mesmo trio.
whyElse|These signs earn no pair or trio points.|สองนักษัตรนี้ไม่ได้แต้มคู่หรือกลุ่มสมพงศ์|这两个生肖没有六合或三合加分。|Estes signos não pontuam por par ou trio.
sameBonus|Your year elements match, adding one point.|ธาตุปีเกิดเหมือนกัน เพิ่มหนึ่งแต้ม|年干五行相同，加一分。|Os elementos do ano são iguais e somam um ponto.
feeds|The first element nourishes the second, adding one point.|ธาตุแรกส่งเสริมธาตุที่สอง เพิ่มหนึ่งแต้ม|前者生后者，加一分。|O primeiro elemento nutre o segundo e soma um ponto.
noExtra|This combination adds no element point.|ธาตุคู่นี้ไม่มีแต้มเพิ่ม|这组五行没有额外加分。|Esta combinação não soma ponto por elemento.
tieDetail|Tied scores only|ใช้เมื่อคะแนนเท่ากันเท่านั้น|仅用于同分排序|Só para desempate
fixed|Still tied? Your input sets a repeatable order.|หากยังเสมอ ข้อมูลเดิมจะให้ลำดับเดิม|仍同分时，输入相同就会得到固定顺序。|Se ainda houver empate, os mesmos dados dão a mesma ordem.
monthsTitle|Your lucky months in 2027|เดือนนำโชคปี 2027|2027 幸运月|Seus meses da sorte em 2027
monthsNote|Fan ideas for planning. We use the month when each solar month starts. Love follows your Six Harmonies partner. The other two follow your Three Harmonies companions in zodiac order.|ไอเดียเพื่อความสนุก ใช้เดือนที่เริ่มเดือนตามสารทจีน ความรักอิงคู่สมพงศ์ อีกสองหัวข้ออิงอีกสองนักษัตรในกลุ่มสามสมพงศ์ตามลำดับ|趣味规划以节气月开始的公历月份为准。爱情参考六合生肖，其余两项依次参考三合局中的另两个生肖。|Ideias de fãs para se organizar. Usamos o mês em que começa cada mês solar. O amor segue o par das Seis harmonias. Os demais seguem os outros dois signos do trio na ordem do zodíaco.
loveIdea|Invite someone you like to a no-pressure coffee date.|ชวนคนที่ชอบไปดื่มกาแฟแบบสบาย ๆ|约喜欢的人轻松喝杯咖啡。|Convide alguém de quem gosta para um café sem compromisso.
workIdea|Show someone a skill you have been practising and ask for feedback.|ลองแสดงทักษะที่ฝึกมาแล้วขอคำแนะนำ|展示一项刚练习的技能，听听别人的建议。|Mostre uma habilidade que vem praticando e peça uma opinião.
glIdea|Invite a fellow fan to choose a GL episode to watch together.|ชวนเพื่อนในด้อมเลือกซีรีส์ GL สักตอนมาดูด้วยกัน|邀同好选一集 GL 剧一起看。|Convide alguém do fandom para escolher um episódio de GL para verem juntos.
roles|The Fandom Connector/The Project Star/The Fanmeet Friend/The Watch Party Host/The Scene Scout/The Interview Detective/The Travelling Fan/The Memory Keeper/The Creative Editor/The Fan Call Charmer/The Reunion Planner/The Fandom Storyteller|นักเชื่อมใจในด้อม/ดาวโปรเจกต์/เพื่อนร่วมแฟนมีต/เจ้าภาพปาร์ตี้ดูซีรีส์/นักตามหาฉากเด็ด/นักสืบบทสัมภาษณ์/แฟนสายเที่ยว/นักเก็บความทรงจำ/นักตัดต่อสายครีเอทีฟ/ดาววิดีโอคอล/นักนัดรวมตัว/นักเล่าเรื่องในด้อม|同好牵线人/应援之星/见面会搭子/追剧派对主持人/名场面猎手/访谈侦探/旅行追星家/回忆收藏家/创意剪辑师/视频通话达人/重聚策划人/追星故事家|Elo do fandom/Estrela dos projetos/Companhia de fanmeeting/Anfitriã da sessão/Caça-cenas/Detetive de entrevistas/Fã viajante/Guardião de memórias/Artista das edições/Estrela da videochamada/Organizador de reencontros/Narrador do fandom
roleNote|Your birth day animal picks a playful fan role. With a sign only, we use your year animal. These suggestions cannot change the odds of a draw.|นักษัตรวันเกิดกำหนดบทบาทสนุก ๆ หากเลือกแค่ปีนักษัตรจะใช้ปีเกิด บทบาทนี้ไม่เพิ่มโอกาสจับรางวัล|趣味称号按出生日生肖选取，仅选生肖时按年生肖。建议不会改变抽奖概率。|O signo do dia define seu papel de fã. Se escolher só um signo, usamos o do ano. As sugestões não alteram as chances em sorteios.
stats|GoatCounter counts visits, languages and sharing actions. Your birthday and results stay out of these counts.|GoatCounter นับการเข้าชม ภาษา และการแชร์ โดยไม่ส่งวันเกิดหรือผลลัพธ์|GoatCounter 统计访问、语言和分享操作，不包含生日或结果。|GoatCounter contabiliza visitas, idiomas e ações de partilha sem incluir sua data de nascimento ou resultados.
clear|Clear my details|ล้างข้อมูลของฉัน|清除我的资料|Limpar meus dados
preview|Or preview a sign without a birthday|หรือเลือกนักษัตรโดยไม่ต้องกรอกวันเกิด|也可直接选择生肖预览|Ou escolha um signo sem informar a data
today|Today|วันนี้|今天|Hoje
prev|Previous day|วันก่อนหน้า|前一天|Dia anterior
next|Next day|วันถัดไป|后一天|Dia seguinte
choose|Choose a date|เลือกวันที่|选择日期|Escolha uma data
disclaimer|For reflection only. These prompts cannot predict events or improve draw odds.|อ่านเพื่อเป็นแนวคิดเท่านั้น ไม่ได้ทำนายอนาคตหรือเพิ่มโอกาสจับรางวัล|仅供参考，不能预测未来或提高中奖概率。|Apenas para reflexão. As sugestões não preveem o futuro nem aumentam as chances em sorteios.
about|What is Tung Shing?|ทงเซ้ง (通勝) คืออะไร|什么是通胜？|O que é Tung Shing?
goat|Goat among plum blossoms|แพะท่ามกลางดอกเหมย|梅花中的羊|Cabra entre flores de ameixeira
invalid|Please check the date.|กรุณาตรวจสอบวันที่|请核对日期。|Confira a data.
signs|Rat Ox Tiger Rabbit Dragon Snake Horse Goat Monkey Rooster Dog Pig|ชวด ฉลู ขาล เถาะ มะโรง มะเส็ง มะเมีย มะแม วอก ระกา จอ กุน|鼠 牛 虎 兔 龙 蛇 马 羊 猴 鸡 狗 猪|Rato Boi Tigre Coelho Dragão Serpente Cavalo Cabra Macaco Galo Cão Porco
phases|Wood Fire Earth Metal Water|ไม้ ไฟ ดิน ทอง น้ำ|木 火 土 金 水|Madeira Fogo Terra Metal Água
colours|Blue-green Red Yellow White Black|เขียวอมฟ้า แดง เหลือง ขาว ดำ|青 红 黄 白 黑|Verde-azulado Vermelho Amarelo Branco Preto
areas|Love/Career/Education/Wellbeing/Thai GL luck|ความรัก/การงาน/การศึกษา/สุขภาวะ/โชคด้าน GL ไทย|爱情/事业/学业/身心健康/泰国 GL 追星运|Amor/Carreira/Estudos/Bem-estar/Sorte no GL tailandês
zodiac|Chinese zodiac|นักษัตรจีน|生肖|Zodíaco chinês
lunar|Lunar birthday|วันเกิดตามปฏิทินจีน|农历生日|Aniversário lunar
leap|Leap month|เดือนอธิกมาส|闰月|Mês intercalar
noLeap|2027 has no leap month. Ask your family which date they observe.|ปี 2027 ไม่มีเดือนอธิกมาส ลองถามครอบครัวว่าฉลองวันไหน|2027 年没有闰月，可按家中习惯庆祝。|Não há mês intercalar em 2027. Consulte a tradição da sua família.
noDay|This lunar month has only 29 days in 2027.|เดือนจันทรคตินี้มีเพียง 29 วันในปี 2027|2027 年这个农历月只有 29 天。|Este mês lunar tem apenas 29 dias em 2027.
year|Birth year|ปีเกิด|出生年|Ano de nascimento
month|Solar month|เดือนตามสารทจีน|节气月|Mês solar
birth|Birth day|วันเกิด|出生日|Dia de nascimento
symbol|Symbolic colour and numbers|สีและเลขเชิงสัญลักษณ์|象征色与数字|Cor e números simbólicos
edge|We count the new solar month from the start of this date.|นับเดือนใหม่ตั้งแต่ต้นวันนี้|本日按新节气月计算。|Contamos o novo mês solar desde o início desta data.
general|Enter a birth date to include the year element, solar month and birth day.|กรอกวันเกิดเพื่อดูธาตุปีเกิด เดือนตามสารทจีน และวันเกิด|输入生日即可查看年干五行、节气月与出生日干支。|Informe a data para incluir o elemento do ano, o mês solar e o dia de nascimento.
outlook|2027 outlook|แนวทางปี 2027|2027 年运势|Tendências de 2027
source|Annual theme from Mak Ling Ling via HK01. Our suggestions follow.|หัวข้อประจำปีจากมักหลิงหลิงผ่าน HK01 ส่วนคำแนะนำด้านล่างเราเขียนเอง|年度主题参考《香港01》麦玲玲的解读。以下建议由本站撰写。|Tema anual de Mak Ling Ling no HK01. As sugestões abaixo são nossas.
window|Reflection period|ช่วงเวลาทบทวนตัวเอง|适合回顾的时段|Período de reflexão
method|How it works|วิธีอ่าน|解读方法|Como funciona
newyear|Lunar New Year|ตรุษจีน|春节|Ano-Novo Lunar
focus|Your focus|เรื่องที่ควรใส่ใจ|今日重点|Seu foco
terms|Traditional day officer with original prompts|คำแนะนำของเราอิงจากวันตามหลักเจี้ยนฉู|参考传统建除十二神编写的每日建议|Sugestões próprias com base nos doze oficiais do dia
all|All signs|ทุกนักษัตร|全部生肖|Todos os signos
same|Same sign|นักษัตรเดียวกัน|同生肖|Mesmo signo
six|Six Harmonies|คู่สมพงศ์|六合|Seis harmonias
three|Three Harmonies|กลุ่มสามสมพงศ์|三合|Três harmonias
compat|Thai GL matches|คู่สมพงศ์ GL ไทย|泰国 GL 配对|Combinações de GL tailandês
partners|Actresses with your partner sign|นักแสดงที่มีนักษัตรสมพงศ์กับคุณ|与你生肖六合的演员|Atrizes do seu signo parceiro
top|Top actresses|นักแสดงที่ได้คะแนนสูงสุด|最高分演员|Atrizes com maior pontuação
bonus|Matching or nourishing elements add one point. Your Six Harmonies list stays the same.|ธาตุเดียวกันหรือส่งเสริมกันได้เพิ่ม 1 คะแนน รายชื่อคู่สมพงศ์ยังคงเดิม|五行相同或相生加一分，不影响六合名单。|Elementos iguais ou que se nutrem somam um ponto. A lista das Seis Harmonias permanece igual.
best|Top screen pairings|คู่จอที่ได้คะแนนสูงสุด|最高分荧幕搭档|Duplas em destaque
combined|Both actresses count. Ties share first place.|รวมคะแนนนักแสดงทั้งสองคน คู่ที่คะแนนเท่ากันครองอันดับร่วมกัน|两位演员的分数相加，同分并列。|Somamos os pontos das duas atrizes. Empates dividem o primeiro lugar.
directory|Compare 55 CPs and 108 actresses|เปรียบเทียบ 55 คู่และนักแสดง 108 คน|比较 55 对 CP 和 108 位演员|Compare 55 duplas e 108 atrizes
search|Search by CP or actress|ค้นหาชื่อคู่หรือนักแสดง|搜索 CP 或演员|Busque uma dupla ou atriz
none|No matches. Try a nickname.|ไม่พบข้อมูล ลองใช้ชื่อเล่น|未找到，请试试昵称。|Nenhum resultado. Tente um apelido.
past|past pairing|อดีตคู่จอ|曾合作搭档|dupla anterior
unknown|Unranked|ไม่จัดอันดับ|暂不排名|Sem classificação
dispute|Birth year disputed|ข้อมูลปีเกิดไม่ตรงกัน|出生年份有争议|Ano de nascimento incerto
profile|Profile|ประวัติ|资料|Perfil
equal|Same element|ธาตุเดียวกัน|五行相同|Mesmo elemento
other|No animal bonus|ไม่มีคะแนนนักษัตรเพิ่ม|无生肖加分|Sem bônus de signo
share|Share|แชร์|分享|Compartilhar
card|Choose a card|เลือกการ์ด|选择卡片|Escolha um cartão
actress|Actress|นักแสดง|演员|Atriz
cp|Screen pairing|คู่จอ|荧幕搭档|Dupla em cena
score|Fan score|คะแนนสำหรับแฟนคลับ|趣味配对分|Pontos de fã
square|Square|จัตุรัส|方形|Quadrado
save|Save PNG|บันทึก PNG|保存 PNG|Salvar PNG
copy|Copy caption|คัดลอกแคปชัน|复制文案|Copiar legenda
caption|Caption|แคปชัน|分享文案|Legenda
copied|Caption copied.|คัดลอกแล้ว|文案已复制。|Legenda copiada.
manual|Select Copy to copy the caption.|เลือกคัดลอกเพื่อคัดลอกแคปชัน|请选择“复制”。|Selecione Copiar.
hold|Press and hold to save on mobile. Your birthday is omitted.|กดรูปค้างไว้เพื่อบันทึกบนมือถือ การ์ดไม่แสดงวันเกิดของคุณ|手机长按图片可保存。卡片不显示你的生日。|No celular, toque e segure para salvar. Sua data de nascimento não aparece.
close|Close|ปิด|关闭|Fechar
fun|FOR FUN|เพื่อความบันเทิง|仅供娱乐|POR DIVERSÃO
back|Back to almanac|กลับหน้าหลัก|返回通胜|Voltar ao almanaque
destiny|Your GL Destiny|คู่บุพเพ GL ของคุณ|你的 GL 缘分|Seu destino GL
runners|More matches|คนที่เข้ากันได้อีกสองคน|另外两位有缘人|Outras combinações
featureCP|Your GL pairing|คู่จอ GL ของคุณ|你的 GL 荧幕 CP|Sua dupla GL
tieNote|These are fan picks. We use your birth month and day to break ties.|ผลนี้จัดทำเพื่อความสนุก หากคะแนนเท่ากันจะใช้เดือนและวันเกิดช่วยจัดอันดับ|趣味配对。同分时参考出生月和出生日排序。|Para brincar, usamos o mês e o dia do seu nascimento para desempatar.
signNote|Based on your sign alone. Enter your birthday above to personalise tied picks.|ผลนี้ใช้นักษัตรปีเกิดเท่านั้น กรอกวันเกิดด้านบนเพื่อช่วยจัดอันดับเมื่อคะแนนเท่ากัน|目前仅按生肖配对。填写完整生日可为同分结果排序。|Resultado pelo signo. Insira a data de nascimento acima para personalizar o desempate.
refs|Sources|แหล่งข้อมูล|参考资料|Fontes`
function setLanguage(i){
 lang=i;locale=locales[i];document.documentElement.lang=locale.split('-u-')[0]
 ui=Object.fromEntries(words.split('\n').map(row=>{let parts=row.split('|');return [parts[0],parts[i+1]]}))
 names=ui.signs.split(' ');elements=ui.phases.split(' ');topics=ui.areas.split('/');colour=ui.colours.split(' ');chars=i===2?'鼠牛虎兔龙蛇马羊猴鸡狗猪':'鼠牛虎兔龍蛇馬羊猴雞狗豬'
 ;({careers,learning,gentle,seasonLove,fanSeason,themes5,themes,moves,accents,personalFocus,readings,termNames,officers}=translations[codes[i]])
 document.querySelectorAll('[data-i]').forEach(el=>el.textContent=ui[el.dataset.i])
 document.querySelectorAll('[data-a]').forEach(el=>el.setAttribute('aria-label',ui[el.dataset.a]))
 $('language').value=codes[i];$('language').setAttribute('aria-label',['Language','ภาษา','语言','Idioma'][i])
 document.title='Who’s Your GL Destiny? | Tung Shing 2027 | '+($('finder')?ui.brand:ui.guide)
 document.querySelectorAll('a[href^="guide.html"],a[href^="index.html"]').forEach(el=>{let u=new URL(el.href);u.searchParams.set('lang',codes[i]);el.setAttribute('href',u.pathname.split('/').pop()+u.search+u.hash)})
}
function startLang(render){
 let pref=new URLSearchParams(location.search).get('lang')
 try{pref=pref||localStorage.getItem('tung-language')}catch{}
 const index=codes.indexOf(pref)
 function switchTo(i){setLanguage(i);render()}
 $('language').onchange=()=>{
 const i=codes.indexOf($('language').value)
 try{localStorage.setItem('tung-language',codes[i])}catch{}
 try{const url=new URL(location.href);url.searchParams.set('lang',codes[i]);history.replaceState(null,'',url)}catch{}
 switchTo(i);countGL("language")}
 switchTo(index<0?0:index)
 document.querySelector('.privacy').hidden=!document.querySelector('meta[name="gl-counter"]').content
 countGL('visit')
}
function animal(z,e){return e==null?names[z]:[elements[e]+' '+names[z],names[z]+' ธาตุ'+elements[e],elements[e]+names[z],names[z]+' de '+elements[e]][lang]}
function guideURL(anchor){return 'guide.html?lang='+codes[lang]+'#'+anchor}
function roleName(z){return ui.roles.split('/')[profile?.day.animal??z]}
function fanMonths(z){
 const signs=[(13-z)%12,(z+4)%12,(z+8)%12]
 const labels=[topics[0],topics[1]+' / '+topics[2],topics[4]]
 const ideas=[ui.loveIdea,ui.workIdea,ui.glIdea]
 return '<section class="lucky"><h3>'+ui.monthsTitle+'</h3>'+signs.map((s,i)=>{
  const m=(s+11)%12
  const date=new Date(Date.UTC(2027,m,solarDates[126][2*m]))
  return '<article><b>'+labels[i]+'</b><h3>'+date.toLocaleDateString(locale,{month:'long',timeZone:'UTC'})+' · '+names[s]+'</h3><p>'+ideas[i]+'</p></article>'
 }).join('')+'<small>'+ui.monthsNote+'</small></section>'
}
