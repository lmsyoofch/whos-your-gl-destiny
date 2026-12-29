// Optional aggregate counts. No third-party scripts or browser identifiers.
function countGL(action){
 const site=document.querySelector('meta[name="gl-counter"]')?.content
 if(!site||!/^([a-z0-9][a-z0-9-]{0,60})$/.test(site)||navigator.doNotTrack==='1'||navigator.globalPrivacyControl)return
 if(!['visit','language','open','save','share','copy'].includes(action))return
 const language=['en','th','zh','pt'][lang]
 if(!language)return
 const visit=action==='visit'
 const key=visit?('/'+language+($('finder')?'/home':'/guide')):action+'-'+language
 const pixel=new Image()
 pixel.referrerPolicy='no-referrer'
 pixel.src='https://'+site+'.goatcounter.com/count?p='+encodeURIComponent(key)+'&e='+(visit?0:1)+'&rnd='+Math.random().toString(36).slice(2)
}
