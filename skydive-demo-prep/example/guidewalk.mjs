// presses only what the red box on the demo page shows, like Skydive: proves box, order, slide check and result page. SC=1,2 = only these scenes
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
const R=process.env.HOME+'/work/'+(process.env.DEMO||'my-demo')+'/',O=R+'story/gw-',{chromium}=createRequire(R+'wt/apps/erp/package.json')('@playwright/test'),b=await chromium.launch();mkdirSync(R+'story',{recursive:true})
const c=await b.newContext({viewport:{width:1440,height:860},timezoneId:'Asia/Bangkok',locale:'th-TH',permissions:['clipboard-read','clipboard-write']}),p=await c.newPage();p.setDefaultTimeout(6000)
const T=Date.now(),say=(...x)=>console.log(((Date.now()-T)/1000).toFixed(0)+'s',...x);p.on('console',m=>/opened again/.test(m.text())&&say(m.text()));p.on('requestfailed',r=>/\.js|token|localhost.*team-tasks/.test(r.url())&&say('REQFAIL',r.url().slice(0,110),r.failure()?.errorText));p.on('pageerror',e=>say('PAGEERROR',e.message.slice(0,160)))
const SC=process.env.SC?.split(',').map(Number),W=t=>p.waitForTimeout(t);let bad=0
await p.goto('http://stage.localhost:'+(process.env.PORT||4581)+'/stage.html');await p.screenshot({path:O+'cover.png'});const N=await p.evaluate('S.length')
for(let k=0;k<N;k++){if(k)await p.evaluate('i++;show()');else await p.locator('#next').click();if(SC&&!SC.includes(k+1)){await W(250);continue}
 if(process.env.BREAK&&k+1===+process.env.BREAK.split(':')[0]){await p.evaluate(process.env.BREAK.slice(process.env.BREAK.indexOf(':')+1)+';show()');say('broken on purpose')}
 for(const f of await p.locator('.p.on iframe').elementHandles())await (await f.contentFrame()).locator('[aria-label*="แจ้งเตือน"]:visible').first().waitFor({timeout:50000}).catch(async e=>{for(const g of await p.locator('.p.on iframe').elementHandles()){const c=await g.contentFrame();say('FRAME',c.url(),(await c.locator('body').innerText().catch(x=>'?'+x)).slice(0,200))}await p.screenshot({path:O+`fail-open-${k+1}.png`});throw e})
 if(process.env.AT)await p.evaluate(n=>jump(n-1),+process.env.AT);let last='',t0=Date.now(),shotAt=0
 for(;;){const s=await p.evaluate(()=>({id:[i,st,tg].join('.'),st,tg,u:step()?.[0],t:target(),checks:document.body.classList.contains('ck')}));if(s.checks)break
  if(s.id!==last){last=s.id;t0=Date.now()}
  if(process.env.BREAK&&await p.locator('#miss').count()){say('way on after',((Date.now()-t0)/1000).toFixed(0)+'s',await p.locator('#now').innerText());await p.screenshot({path:O+`miss-${k+1}-${s.st+1}.png`});await p.locator('#miss').click();continue}
  if(Date.now()-t0>(process.env.BREAK?20000:14000)){bad++;say('FAIL',`scene ${k+1} step ${s.st+1} target ${s.tg+1}`,JSON.stringify(s.t));await p.screenshot({path:O+`fail-${k+1}-${s.st+1}-${s.tg+1}.png`});if(process.env.ALL!=='1'){await b.close();process.exit(1)}await p.evaluate(()=>{tg++;if(tg>=step()[3].length){st++;tg=0}since=Date.now();paint();point()});continue}
  if(s.t.see){await W(700);if(await p.evaluate(()=>[i,st,tg].join('.'))===s.id)await p.screenshot({path:O+`see-${k+1}-${s.st+1}.png`});continue}
  const fr=await (await p.locator('.p.on').filter({has:p.locator(`iframe[title="${await p.evaluate(u=>WHO[u][0],s.u)}"]`)}).locator('iframe').elementHandle()).contentFrame(),ring=fr.locator('#guide-ring'),box=await ring.isVisible().catch(()=>0)?await ring.boundingBox():null
  if(!box){await W(150);continue}
  await W(350);const b2=await ring.boundingBox().catch(()=>null);if(!b2||Math.abs(b2.x-box.x)+Math.abs(b2.y-box.y)>2)continue
  if(shotAt!==s.st&&s.tg===1){shotAt=s.st;await p.screenshot({path:O+`${k+1}-${s.st+1}.png`})}
  if(s.t.paste){await p.locator('.cp.now').first().click();await p.locator('.cp.ok').filter({hasText:s.t.paste}).first().waitFor();await W(250)}
  await p.mouse.click(b2.x+b2.width/2,b2.y+b2.height/2)
  if(s.t.paste){await p.keyboard.press('Control+A');await p.keyboard.press('Control+V')}
  await W(700)}
 say('scene',k+1,'steps done');await p.screenshot({path:O+`${k+1}-check.png`});
 // the walk is no judge of the slides: every claim gets "not seen", and one gets "wrong" to prove that an empty reason is refused
 if(k===0){await p.getByRole('button',{name:'ไม่ตรง',exact:true}).click();await p.keyboard.press('Enter');if(await p.evaluate('ck'))bad++;await p.keyboard.type('test of the reason box');await p.keyboard.press('Enter');if(await p.evaluate('ck')!==1){bad++;say('FAIL reason box')}}
 if(k+1<N){const w=()=>p.evaluate('[i,ck].join()'),x=await w();await p.locator('#next').click();if(await w()!==x){bad++;say('FAIL next skipped the slide')}}
 for(;await p.locator('#now').getByRole('button',{name:'ยังไม่ได้เห็น'}).count();await W(200))await p.locator('#now').getByRole('button',{name:'ยังไม่ได้เห็น'}).click()
 await p.screenshot({path:O+(k+1)+'-end.png'})}
if(!SC||SC.includes(N)){await p.getByRole('button',{name:'ดูผลตรวจสไลด์'}).click();await p.screenshot({path:O+'result.png'})}
say('failed targets',bad);await b.close()
