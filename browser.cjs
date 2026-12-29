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
  textarea,.ProseMirror,[contenteditable]{display:block;box-sizing:border-box;margin-top:8px;font:inherit;background:light-dark(white,#24232b);color:inherit;border:1px solid #8475aa44;border-radius:22px;width:100%;padding:20px;resize:none;height:105px}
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
   await p.keyboard.press('Shift+Tab')
   await p.keyboard.press('Space')
   assert.match(await read(),/^PromptDoctor review:/)
   console.log(site,'closed panel edit passed')
   continue
  }
  await orb.click()
  await p.getByText('Prepare chat review').click()
  const request=await read()
  assert.match(request,/^PromptDoctor review:/)
  assert.match(request,/Summarize this/)
  await e.fill('')
  await p.evaluate(request=>{
   const u=document.querySelector('[data-user-message-bubble=true],[data-testid=user-message],user-query')
   u.textContent=(u.matches('user-query')?'You said ':'')+request
   const a=document.createElement('div')
   a.dataset.dilResponse=''
   a.textContent=JSON.stringify({intent:'Brief the team',question:'When?',prompt:'Summarize the release for the team.'})
   if(u.matches('[data-testid=user-message]')){
    a.removeAttribute('data-dil-response')
    a.dataset.testid='assistant-message'
    const paragraph=document.createElement('p')
    paragraph.textContent=a.textContent.replaceAll('"','”')
    a.textContent='Claude responded: {"intent":"Brief…'
    a.append(paragraph)
   }
   u.after(a)
  },request)
  await orb.click()
  await p.getByPlaceholder('Add your answer').fill('Friday')
  await p.getByText('Apply AI rewrite').click()
  assert.match(await read(),/Summarize this\s+Friday/)
  await e.fill('Summarize this')
  await p.evaluate(()=>document.querySelector('[data-user-message-bubble=true],[data-testid=user-message],user-query').textContent='For our team')
  await orb.click()
  await p.getByText('Quick edits without AI').click()
  await p.getByText('3 bullets',{exact:true}).click()
  await p.waitForTimeout(500)
  if(process.env.CAPTURE)await p.screenshot({path:path.join(__dirname,'docs',site+'.png')})
  await p.getByText('Apply rewrite').click()
  assert.match(await read(),/3 bullets/)
  await orb.click()
  await p.getByText('Undo').click()
  assert.equal(await read(),'Summarize this')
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
