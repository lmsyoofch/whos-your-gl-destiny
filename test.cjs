// Run with Node 20+ from the project root. No browser, database or personal data required.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
const load=f=>fs.readFileSync(f+'.js','utf8')
const document={getElementById:()=>({setAttribute(){}}),documentElement:{},querySelectorAll:()=>[]}
const engine=['translations','locale','tradition','calendar','pairs'].map(load).concat(load('app').split('function step')[0],load('share').split('function drawCard')[0]).join('\n')
function check(){
 const resultHash=crypto.createHash('sha256'),annualSet=new Set()
 setLanguage(0)
 assert.equal(lunar(Date.UTC(2027,1,5)/ms).z,6)
 assert.deepEqual(lunar(Date.UTC(2027,1,6)/ms),{y:2027,m:1,d:1,z:7})
 let count=0
 for(let t=Date.UTC(1902,0,1)/ms;t<Date.UTC(2028,0,1)/ms;t++){
  profile=almanac(t)
  const z=profile.a.z,{stars,best,all,list}=matchData(z)
  assert.equal(new Set(stars.map(a=>a.full)).size,3)
  assert.equal(best.length,1)
  assert.equal(all.length,108);assert.equal(list.length,55)
  assert.equal(stars[0].points,Math.max(...all.map(p=>p.points)))
  assert.equal(best[0].score,Math.max(...list.map(c=>c.score)))
  assert(stars.every(p=>p.points!=null)&&best[0].score>=0)
  const r=annual(z)
  annualSet.add(r[5]);count++
  resultHash.update(JSON.stringify([profile.a,profile.branch,profile.day.k,stars.map(p=>[p.full,p.points]),best[0].name,best[0].score,r]))
 }
 assert.equal(annualSet.size,1728)
 const hash=resultHash.digest('hex')
 console.log(count,hash)
 const ref='e536ef439e3c3eec1b998fd1b144315d886ab6f0f8d99e05239669b2e34f7afa'
 if(ref.length===64)assert.equal(hash,ref,'Results changed from the frozen 2027 edition')
 let expected=[]
 for(let l=0;l<4;l++){
  setLanguage(l)
  for(let i=0;i<72;i++){
   profile=i<60?almanac(Date.UTC(1924+i,6,10)/ms):null
   let z=i%12
   const {stars,best}=matchData(z),id=JSON.stringify([stars.map(p=>p.full),best[0].name])
   if(!l)expected[i]=id;else assert.equal(id,expected[i])
   const d=cardData('matches',z)
   assert.equal(d.items[0][1],starName(stars[0]));assert.equal(d.items[2][1],cpName(best[0]))
   assert(!matchPanel(z).includes('undefined'))
  }
  const combined=new Set()
  for(let e=-1;e<5;e++){
   profile=e<0?null:{day:{element:e}}
   const unique=new Set()
   for(let t=Date.UTC(2027,0,1)/ms;t<Date.UTC(2028,0,1)/ms;t++){
    const v=dayLines(t,0)[4]
    assert.equal(v,dayLines(t,0)[4]);unique.add(v);combined.add(v)
   }
   assert.equal(unique.size,120)
  }
  assert.equal(combined.size,240)
 }
 console.log('PASS')
}
eval(engine+'\n('+check.toString()+')()')
