const fs=require('node:fs')
const host=process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
const code=(process.env.GOATCOUNTER_CODE||'').trim().toLowerCase()
const counter=/^[a-z0-9][a-z0-9-]{0,60}$/.test(code)?code:''
const base=host ? 'https://'+host : ''
fs.mkdirSync('public',{recursive:true})
for(const file of fs.readdirSync('.')){
 if(file.endsWith('.html'))fs.writeFileSync('public/'+file,fs.readFileSync(file,'utf8').replace('name="gl-counter" content=""','name="gl-counter" content="'+counter+'"').replaceAll('content="/preview.jpg"','content="'+base+'/preview.jpg"'))
 else if(file==='fonts'||/\.(js|css|webp|jpg)$/.test(file))fs.cpSync(file,'public/'+file,{recursive:true})
}
