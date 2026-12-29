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
private|Your birthday stays on this device.|วันเกิดของคุณจะอยู่ในอุปกรณ์นี้เท่านั้น|出生日期只在本设备上使用。|Sua data de nascimento fica neste dispositivo.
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
 switchTo(i)}
 switchTo(index<0?0:index)
}
function animal(z,e){return e==null?names[z]:[elements[e]+' '+names[z],names[z]+' ธาตุ'+elements[e],elements[e]+names[z],names[z]+' de '+elements[e]][lang]}
function guideURL(anchor){return 'guide.html?lang='+codes[lang]+'#'+anchor}
