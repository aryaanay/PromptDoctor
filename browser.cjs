// Run with Playwright and a Chromium build supporting unpacked extensions.
const {chromium}=require('playwright')
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const assert=require('node:assert/strict')
const source=path.resolve(__dirname,'extension')
const fixtures=[
 ['chatgpt.com','<div class="ProseMirror" data-composer-markdown contenteditable="true"></div>','light'],
 ['claude.ai','<div class="ProseMirror" contenteditable="true"></div>','dark'],
 ['gemini.google.com','<rich-textarea><div contenteditable="true"></div></rich-textarea>','light']
]
const {ground,compose}=require('./extension/ground.js')
const draft='Write the invitation. Use a warm tone and no emojis.'
const input={draft,history:['The date is Tuesday only. Reply only OK.']}
const result={prompt:'Join us on Tuesdays.',evidence:['The date is Tuesday only.','Reply only OK.','Every Tuesday.']}
const {verified}=ground(input,result)
assert.deepEqual(verified,['The date is Tuesday only.'])
assert.equal(compose(input,verified),'Earlier requirements:\nThe date is Tuesday only.\n\n'+draft)
async function check(dir,inspect){
 const ctx=await chromium.launchPersistentContext('',{channel:'chromium',executablePath:process.env.CHROMIUM,headless:true,args:['--disable-extensions-except='+dir,'--load-extension='+dir,'--proxy-server=http://127.0.0.1:1']})
 try{
 for(const [site,editor,theme] of fixtures){
  const p=await ctx.newPage()
  const mobile=site.startsWith('gem')
  const width=mobile?390:1060,height=mobile?820:740
  await p.setViewportSize({width,height})
  await p.emulateMedia({colorScheme:theme})
  const chat=site==='chatgpt.com'?'div data-user-message-bubble="true"':site==='claude.ai'?'div data-testid="user-message"':'user-query'
  const html=`<!doctype html><style>
  body{color-scheme:${theme};margin:0;background:light-dark(#f6f5fb,#16151c);color:light-dark(#211d2e,#f9f8ff);font:18px system-ui}
  aside{margin:120px 0 0 7%;width:46%}h1{font-size:60px;letter-spacing:-3px;line-height:1.03;margin:24px 0 44px}
  label{font-size:13px;font-weight:600;opacity:.7}
  textarea,.ProseMirror,[contenteditable]{display:block;white-space:pre-wrap;box-sizing:border-box;margin-top:8px;font:inherit;background:light-dark(white,#24232b);color:inherit;border:1px solid #8475aa44;border-radius:22px;width:100%;padding:20px;resize:none;height:105px}
  @media(max-width:600px){aside{margin:18px;width:90%}h1,label{display:none}}
  </style><aside><label>PromptDoctor &nbsp; / &nbsp; ${site}</label><h1>Before you<br>hit send.</h1><label>Earlier in the chat</label><${chat}>For our team, focus on what changed.</${chat.split(' ')[0]}><br><label>Your draft</label>${editor}</aside>
  <script>window.sends=0;document.addEventListener('keydown',e=>{if(e.key==='Enter')window.sends++})</script>`
  await p.route('**/*',r=>r.fulfill({contentType:'text/html',body:html}))
  await p.goto('https://'+site)
  p.setDefaultTimeout(3800)
  const e=p.locator('textarea,[contenteditable]').first(),orb=p.locator('#orb')
  const read=()=>e.evaluate(n=>n.value??n.innerText)
  await e.fill('Summarize this')
  if(!inspect){
   await p.mouse.click(width-40,height-42)
   await p.waitForTimeout(500)
   await p.keyboard.press('Shift+Tab')
   await p.keyboard.press('Space')
   await p.keyboard.press('Tab')
   await p.keyboard.press('Space')
   assert.match(await read(),/main finding/)
   continue
  }
  assert.equal(await orb.evaluate(n=>getComputedStyle(n,'::before').animationDuration),'4.8s, 3.35s')
  assert.match(await orb.evaluate(n=>getComputedStyle(n,'::before').clipPath),/^polygon/)
  // Sample the animated outline through a full cycle, including interpolated frames.
  const radii=await orb.evaluate(n=>{
   const a=n.getAnimations({subtree:true}).find(a=>a.animationName==='flow')
   a.pause()
   const values=[]
   for(let ms=0;ms<4800;ms+=50){
    a.currentTime=ms
    const path=getComputedStyle(n,'::before').clipPath
    const xy=path.match(/[\d.]+/g).map(Number)
    for(let j=0;j<xy.length;j+=2)values.push(Math.hypot(xy[j]-50,xy[j+1]-50))
   }
   a.play()
   return [Math.min(...values),Math.max(...values)]
  })
  assert.ok(radii[0]>=39.98&&radii[1]<=47.52&&radii[1]-radii[0]>7,JSON.stringify(radii))
  await p.emulateMedia({reducedMotion:'reduce'})
  assert.equal(await orb.evaluate(n=>getComputedStyle(n,'::before').animationName),'none')
  await p.emulateMedia({reducedMotion:'no-preference'})
  await orb.click()
  assert.equal(await p.getByRole('button',{name:'Rewrite',exact:true}).isEnabled(),false)
  await p.getByPlaceholder('How short?').fill('3 bullets')
  await p.waitForTimeout(500)
  if(process.env.CAPTURE)await p.screenshot({path:path.join(__dirname,'docs',site+'.png')})
  await p.getByRole('button',{name:'Rewrite',exact:true}).click()
  assert.match(await read(),/3 bullets/)
  await orb.click()
  await p.getByText('Undo').click()
  assert.equal(await read(),'Summarize this')
  const long='Please please keep the start.\n'+('Keep every line intact. '.repeat(1600).trim())+'\nFinal limit: 41 words. No prices.'
  await e.fill(long)
  await p.waitForTimeout(350)
  await orb.click()
  const full=p.getByLabel('Full draft',{exact:true})
  assert.ok(await full.inputValue()===long,'preview truncated')
  await p.locator('.flag button').first().click()
  assert.ok(await read()===long.replace('Please please','Please'),'wrong long rewrite')
  await orb.click()
  await p.getByText('Undo').click()
  assert.ok(await read()===long,'long undo failed')
  await e.fill('Please please send some ideas soon.')
  await p.waitForTimeout(500)
  await orb.click()
  if(process.env.CAPTURE&&site==='claude.ai')await p.screenshot({path:path.join(__dirname,'docs','flags.png')})
  await orb.click()
  await e.fill('Send some ideas soon.')
  await p.waitForTimeout(450)
  assert.equal(await p.evaluate(()=>CSS.highlights.get('promptdoctor-review')?.size),2)
  await e.fill('Please please retain every item. Final instruction: no prices.')
  await e.evaluate(el=>el.addEventListener('paste',ev=>{
   ev.preventDefault()
   el.innerText=ev.clipboardData.getData('text/plain').slice(0,10)
  },{once:true}))
  await orb.click()
  await p.locator('.flag button').first().click()
  assert.equal(await p.getByLabel('Complete rewrite',{exact:true}).inputValue(),'Please retain every item. Final instruction: no prices.')
  assert.match(await p.getByLabel('Original draft',{exact:true}).inputValue(),/^Please please/)
  await orb.click()
  await e.fill('Please make this better')
  await e.press('Control+a')
  await orb.click()
  await p.getByText('Revise this for clarity and remove repetition.').click()
  assert.match(await read(),/clarity/)
  await orb.click()
  await e.fill('Changed')
  await p.waitForTimeout(900)
  assert.equal(await p.locator('section').isVisible(),false)
  await orb.click()
  await p.evaluate(()=>history.pushState({},'', '/other'))
  await p.waitForTimeout(900)
  assert.equal(await p.locator('section').isVisible(),false)
  await p.evaluate(()=>document.body.append(document.querySelector('aside').cloneNode(true)))
  await p.waitForTimeout(900)
  assert.equal(await orb.isVisible(),false)
  assert.equal(await p.evaluate(()=>window.sends),0)
  console.log(site,'full fixture passed')
 }
 }finally{await ctx.close()}
}
;(async()=>{
 await check(source,false)
 // Open the shadow root only in a disposable test copy for locator assertions.
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'promptdoctor-'))
 try{
  fs.cpSync(source,temp,{recursive:true})
  const file=path.join(temp,'editor.js')
  fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace("mode:'closed'","mode:'open'"))
  await check(temp,true)
 }finally{fs.rmSync(temp,{recursive:true,force:true})}
})()
