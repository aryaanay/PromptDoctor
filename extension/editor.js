(()=>{
const host=document.createElement('div'),root=host.attachShadow({mode:'closed'})
document.body.append(host)
root.innerHTML=`<style>
:host{all:initial;position:fixed;bottom:20px;right:18px;z-index:2147483646;color-scheme:light dark;font:14px/1.45 system-ui;color:light-dark(#201d2b,#faf8ff);--bg:light-dark(#fff,#201f27);--line:light-dark(#e8e5ee,#403e49)}
*{box-sizing:border-box}button,input{font:inherit;color:inherit;background:none;border:1px solid var(--line);border-radius:12px;padding:6px 11px;transition:.18s}button{cursor:pointer}button:hover{transform:translateY(-2px);background:#976cff22;border-color:#aa79ef}
#orb{display:block;margin-left:auto;width:46px;height:46px;border:0;border-radius:50%;background:radial-gradient(ellipse at 30% 17%,white,transparent 22%),radial-gradient(circle at 70% 30%,#ff71cc,transparent 47%),radial-gradient(circle at 25% 78%,#ffaddc,transparent 37%),linear-gradient(135deg,#ff68de,#7048ff 60%,#ff88bb);box-shadow:inset -3px -4px 6px #8139af55,0 4px 21px #a84af65c;animation:pulse 4s infinite alternate}
@keyframes pulse{to{border-radius:46% 54% 42% 58%;filter:saturate(1.25) brightness(1.09)}}
section{width:min(360px,92vw);background:var(--bg);border:1px solid var(--line);padding:20px;border-radius:24px;margin-bottom:12px;box-shadow:0 15px 65px #31135426;max-height:calc(100dvh - 105px);overflow:auto;overscroll-behavior:contain;transform-origin:bottom right;animation:bloom .32s cubic-bezier(.2,1.4,.4,1)}
@keyframes bloom{from{opacity:0;transform:scale(.84)}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
b{font-size:16px}h2{font-size:24px;letter-spacing:-1px;margin:16px 0 4px}p{margin:12px 0 6px;font-weight:550}input,article,.apply{width:100%;margin-top:9px;padding:10px}article{white-space:pre-wrap;overflow-wrap:anywhere;background:#9686b112;border-radius:12px;max-height:165px;overflow:auto}button{margin:3px 4px 0 0;font-size:13px}.apply{background:#7142dc;color:white;font-weight:600}.apply:hover{background:#6134c8}small{opacity:.78;font-size:12px}
select{color:inherit;font:inherit;background:var(--bg);border:0;cursor:pointer;max-width:100%}
section{scrollbar-width:thin}section[hidden]{display:none}section{display:flex;flex-direction:column;overflow:hidden}
main{overflow:auto;scrollbar-width:thin;padding:0 3px 4px 0}
header{display:flex;align-items:center;gap:9px;margin-bottom:8px}
header:before{content:'';width:19px;height:19px;border-radius:50%;background:radial-gradient(circle at 33% 20%,white,transparent 27%),linear-gradient(135deg,#ff84c9,#7945fc 67%,#ffadde)}
header button{margin:0 0 0 auto}h2{margin:5px 0}input:focus{outline:2px solid #a577ff;outline-offset:-2px}
summary{cursor:pointer;margin-top:10px;font-size:13px}article{font-size:14px;line-height:1.5}
#orb[data-issue]:after{content:'';display:block;position:absolute;top:0;right:0;width:10px;height:10px;border-radius:50%;background:#864ffa;border:2px solid var(--bg)}
#orb{position:relative}[hidden]{display:none!important}button:disabled{opacity:.6;cursor:default}
#orb{filter:drop-shadow(0 3px 5px #974ae64a);background:transparent;box-shadow:none;animation:none;position:relative;transform:none}
#orb:before{content:"";position:absolute;inset:1px;background:radial-gradient(ellipse 19% 12% at 30% 19%,white,transparent),radial-gradient(ellipse 52% 39% at 70% 32%,#ff82ca,transparent),radial-gradient(ellipse 60% 39% at 30% 70%,#6022e8,transparent),linear-gradient(135deg,#ffaced,#df52cc 43%,#7935fa 70%,#ffb8dc);background-size:116% 118%,142% 143%,148% 135%,100% 100%;box-shadow:inset 2px 3px 5px #fff9,inset -3px -5px 6px #41149866,0 4px 17px #b54dea66;animation:flow 4.8s linear infinite,light 3.35s ease-in-out infinite alternate}
@keyframes flow{${Array.from({length:25},(_,k)=>{
 const t=k*Math.PI/12
 const points=Array.from({length:40},(_,i)=>{
  const u=i*Math.PI/20,r=(17.5+0.85*Math.sin(3*u+2*t)+0.65*Math.cos(2*u-3*t))*2.5
  return (50+r*Math.cos(u)).toFixed(2)+'% '+(50+r*Math.sin(u)).toFixed(2)+'%'
 })
 return (100*k/24)+'%{clip-path:polygon('+points.join(',')+')}'
}).join('')}}
@keyframes light{0%{background-position:0 0,90% 80%,10% 15%,center}55%{background-position:60% 70%,15% 40%,90% 5%,center}100%{background-position:100% 10%,45% 0,30% 95%,center}}
@media(prefers-reduced-motion:reduce){#orb:before{animation:none;border-radius:50%}}
main{overflow-x:hidden;overflow-wrap:anywhere}main label{display:flex;gap:10px;padding:12px 0;border-bottom:1px solid var(--line);cursor:pointer}main input[type=checkbox]{width:16px;height:16px;flex:none;margin:2px 0;accent-color:#854be8}section{width:min(326px,92vw);backdrop-filter:blur(24px);background:color-mix(in srgb,var(--bg) 91%,transparent)}textarea{width:100%;font:inherit;color:inherit;border:1px solid var(--line);border-radius:12px;background:transparent;padding:10px;resize:vertical;min-height:120px}
details{margin-top:10px}summary{color:inherit}
.flag{margin:10px 0;padding-bottom:10px;border-bottom:1px solid var(--line)}
.flag q{font-weight:600;text-decoration:underline wavy #a77aff;text-underline-offset:4px}
.flag small{display:block;margin:6px 0}
</style><section hidden></section><button id="orb" aria-label="PromptDoctor" title="Review prompt"></button>`
const panel=root.querySelector('section'),orb=root.querySelector('button')
let e,undo,sel,body,lastDraft,revision=0,active,lastUrl,reviewDraft,reviewUrl
function hide(){panel.hidden=true;revision++;active?.abort();panel.replaceChildren()}
const read=()=>e.value??e.innerText
function add(tag,text,click){
 const n=document.createElement(tag)
 n.textContent=text
 if(click)n.onclick=click
 body.append(n)
 return n
}
// Offsets always refer to the complete original draft. Never wrap editor nodes.
function flags(text){
 const issues=[]
 const skip=[...text.matchAll(/```[\s\S]*?(?:```|$)|`[^`\n]+`|https?:\/\/\S+/g)]
 for(const [pattern,reason,fix] of [
  [/\b(the|and|to|please|for|of|a)\s+\1\b/gi,'Repeated word',m=>m[1]],
  [/\bin order to\b/gi,'Shorter wording',()=> 'to'],
  [/\bdue to the fact that\b/gi,'Shorter wording',()=> 'because'],
  [/\bmake (it|this) better\b/gi,'Which part should improve?',m=>'revise '+m[1]+' for clarity and remove repetition'],
  [/\b(?:asap|soon|later this week)\b/gi,'What deadline and time zone should apply?'],
  [/\b(?:a few|some|several) (?:examples|options|ideas|versions)\b/gi,'How many would be useful?'],
  [/\b(?:etc\.?|and so on|stuff like that)(?=\s|$|[,.;])/gi,'What else must be included?']
 ]){
  for(const m of text.matchAll(pattern)){
   if(issues.length>=12)break
   if(skip.some(x=>m.index>=x.index&&m.index<x.index+x[0].length))continue
   let replacement=fix?.(m)
   if(replacement&&/^[A-Z]/.test(m[0]))replacement=replacement[0].toUpperCase()+replacement.slice(1)
   issues.push({start:m.index,phrase:m[0],reason,replacement})
  }
 }
 return issues.sort((a,b)=>a.start-b.start)
}
function mark(draft,extra=[]){
 if(!globalThis.Highlight||!CSS.highlights)return
 CSS.highlights.delete('promptdoctor-review')
 if(!e||!draft)return
 const found=flags(draft).concat(extra)
 if(!found.length||!e.isContentEditable)return
 const walker=document.createTreeWalker(e,NodeFilter.SHOW_TEXT)
 const ranges=[]
 let pos=0,node
 while((node=walker.nextNode())){
  const start=draft.indexOf(node.data,pos)
  if(start<0)continue
  pos=start+node.length
  for(const f of found)if(f.start>=start&&f.start+f.phrase.length<=pos){
   const range=new Range()
   range.setStart(node,f.start-start)
   range.setEnd(node,f.start-start+f.phrase.length)
   ranges.push(range)
  }
 }
 if(ranges.length)CSS.highlights.set('promptdoctor-review',new Highlight(...ranges))
}
function fullText(title,open=false){
 const group=add('details','')
 group.open=open
 const summary=document.createElement('summary'),box=document.createElement('textarea')
 box.readOnly=true
 box.setAttribute('aria-label',title)
 group.append(summary,box)
 return v=>{box.value=v;summary.textContent=title+' · '+v.length.toLocaleString()+' characters'}
}
function conversation(){
 return [...document.querySelectorAll('[data-user-message-bubble=true],[data-message-author-role="user"],[data-dil-response],[data-message-author-role="assistant"],[data-testid="user-message"],[data-testid="assistant-message"],user-query,model-response')]
 .filter(n=>n.offsetWidth&&!n.closest('[contenteditable=true]'))
 .slice(-8).map(n=>({role:n.matches('[data-user-message-bubble=true],[data-message-author-role="user"],[data-testid="user-message"],user-query')?'user':'assistant',text:(n.matches('[data-testid=assistant-message],model-response')?
  (n.querySelector('pre code')?.innerText||[...n.querySelectorAll('p')].find(p=>p.innerText.trim().startsWith('{'))?.innerText||n.innerText):
  n.innerText).trim().replace(/^You said\s+(?=PromptDoctor review:)/,'')}))
}
async function suggestions(raw,apply,id){
 if(!raw.trim())return add('small','Start typing in the chat.')
 const history=conversation().filter(t=>t.role==='user'&&!t.text.startsWith('PromptDoctor review:')).map(t=>t.text.slice(-1500))
 const input={draft:raw,project:'',history:priorFacts(history)}
 const choices=[]
 const row=(text,value)=>{
  const label=add('label','')
  const box=document.createElement('input')
  box.type='checkbox'
  label.append(box,text)
  choices.push([box,value])
 }
 if(sel&&raw.split(sel).length===2){
  for(const v of variants(sel))add('button',v,()=>apply(raw.replace(sel,()=>v)))
 }
 for(const f of flags(raw)){
  const card=add('div','')
  card.className='flag'
  const phrase=document.createElement('q')
  phrase.textContent=f.phrase
  card.append(phrase)
  if(f.replacement){
   card.append(add('small',f.reason))
   card.append(add('button',f.replacement,()=>apply(raw.slice(0,f.start)+f.replacement+raw.slice(f.start+f.phrase.length))))
  }else{
   const answer=document.createElement('input')
   answer.type='text'
   answer.placeholder=f.reason
   answer.setAttribute('aria-label',f.reason)
   card.append(answer)
  }
 }
 const update=fullText('Full draft',raw.length>500)
 update(raw)
 const status=add('small','Checking context…')
 function proposed(){
  const quotes=choices.filter(([box])=>box.checked).map(([,q])=>q)
  const details=[...body.querySelectorAll('input[type=text]')].filter(x=>x.value.trim()).map(x=>x.placeholder+' '+x.value.trim())
  return compose(input,quotes,details.join('\n'))
 }
 const button=add('button','Rewrite',()=>apply(proposed()))
 button.disabled=true
 body.oninput=body.onchange=()=>{const next=proposed();update(next);button.disabled=next===raw}
 button.className='apply'
 panel.append(button)
 const ask=q=>{
  add('p',q)
  const field=add('input','')
  field.type='text'
  field.placeholder=q
 }
 if(history.length)row('Use this chat’s context when I send','Use the relevant details already established in this conversation. Follow my latest corrections and preserve all constraints. If a missing fact would change the result, ask me briefly instead of guessing.')
 const controller=active=new AbortController()
 const signal=controller.signal
 const timer=setTimeout(()=>controller.abort(),20000)
 let session
 try{
  if(await globalThis.LanguageModel?.availability()!=='available'||signal.aborted)throw Error()
  session=await LanguageModel.create({signal,initialPrompts:[{role:'system',content:directions+' When the question concerns unclear wording, also return phrase, an exact short substring of the latest draft that needs clarification. Otherwise return an empty phrase.'}]})
  const r=parseReview(await session.prompt(JSON.stringify(input),{signal}))
  if(id!==revision)return
  if(!r)throw Error()
  status.textContent=r.intent
  for(const quote of ground(input,r).verified)row(quote,quote)
  if(r.question.trim()){
   const phrase=typeof r.phrase==='string'?r.phrase.trim():''
   if(phrase&&phrase.length<=100&&raw.indexOf(phrase)>=0&&raw.indexOf(phrase)===raw.lastIndexOf(phrase)){
    mark(raw,[{phrase,start:raw.indexOf(phrase)}])
    add('q',phrase)
   }
   ask(r.question)
  }
 }catch{
  if(id!==revision)return
  const d=diagnose(raw,history.join(' '))
  status.textContent='Quick edits'
  for(const [q,key] of d.missing){
   if(key==='Audience'&&input.history.some(x=>/\baudience (?:is|includes|will be)\b/i.test(x)))continue
   ask(q)
  }
  if(d.missing.length)row(d.guide,d.guide)
 }finally{clearTimeout(timer);session?.destroy()}
}

function review(){
 active?.abort()
 const id=++revision
 body=document.createElement('main')
 panel.replaceChildren()
 const header=document.createElement('header')
 panel.append(header,body)
 header.append(add('b','PromptDoctor'))
 const raw=reviewDraft=read(),url=reviewUrl=location.href
 const target=e
 const apply=value=>{
  if(target!==e||id!==revision)return
  const recover=message=>{
   if(id!==revision||url!==location.href)return
   revision++;active?.abort()
   reviewDraft=read()
   body.replaceChildren()
   add('p',message)
   fullText('Complete rewrite',true)(value)
   fullText('Original draft')(raw)
   panel.querySelector('.apply')?.remove()
  }
  if(!e.isConnected||url!==location.href||read()!==raw){hide();return}
  if(e.querySelector('[contenteditable=false],img,button,a,strong,b,em,i,pre,code,ul,ol,table,svg,[data-mention]'))return recover('Rich formatting detected. Copy the complete text below to avoid replacing formatted content.')
  if(e.maxLength>=0&&value.length>e.maxLength)return recover('This editor limits the length. Your draft is untouched.')
  e.focus()
  if(e.tagName==='TEXTAREA'){
   Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(e,value)
   e.dispatchEvent(new Event('input',{bubbles:true}))
  }else{
   const selection=window.getSelection()
   selection.selectAllChildren(e)
   // Let rich editors process a plain-text paste as one transaction.
   const data=new DataTransfer()
   data.setData('text/plain',value)
   const fallback=e.dispatchEvent(new ClipboardEvent('paste',{clipboardData:data,bubbles:true,cancelable:true}))
   if(fallback&&read()===raw){
    selection.selectAllChildren(e)
    document.execCommand('insertText',false,value)
   }
  }
  const normalized=s=>s.replace(/\r\n/g,'\n').replace(/\u00a0/g,' ').replace(/\n{2,}/g,'\n\n')
  const same=()=>normalized(read())===normalized(value)
  if(!same())return recover('The editor did not accept the complete change. Both versions are below.')
  reviewDraft=read()
  undo={e,url,before:raw,after:read()}
  hide()
 }
 if(undo?.e===e&&undo.url===url&&undo.after===raw)header.append(add('button','Undo',()=>apply(undo.before)))
 suggestions(raw,apply,id)
}
orb.onpointerdown=()=>{
 if(e)sel=(e.tagName==='TEXTAREA'?read().slice(e.selectionStart,e.selectionEnd):e.contains(getSelection().anchorNode)?getSelection().toString():'').trim()
}
orb.onclick=()=>{if(lastUrl!==location.href)return locate();if(!panel.hidden)return hide();panel.hidden=false;review()}
for(const event of ['keyup','keypress','input','beforeinput','paste'])root.addEventListener(event,ev=>ev.stopPropagation())
root.addEventListener('keydown',ev=>{ev.stopPropagation();if(ev.key==='Escape')hide()})
function locate(){
 const selector={
  'chatgpt.com':'#prompt-textarea,[data-composer-markdown][contenteditable=true],textarea[data-testid="composer"]',
  'claude.ai':'[data-testid="chat-input"][contenteditable=true],.ProseMirror[contenteditable=true]',
  'gemini.google.com':'rich-textarea [contenteditable=true]:not(.ql-clipboard)'
 }[location.hostname]
 const candidates=[...document.querySelectorAll(selector)].filter(n=>n.offsetWidth&&n.offsetHeight&&(n.isContentEditable||n.tagName==='TEXTAREA'))
 const next=candidates.length===1?candidates[0]:null
 if(next!==e||lastUrl!==location.href){lastUrl=location.href;hide();e=next;undo=null;lastDraft=null;sel='';mark('')}
 if(e){
  const draft=read()
  if(!panel.hidden&&draft!==reviewDraft)hide()
  if(draft!==lastDraft){
   lastDraft=draft
   mark(draft)
   orb.toggleAttribute('data-issue',!!draft.trim()&&(flags(draft).length>0||diagnose(draft).missing.length>0))
   if(undo&&undo.after!==draft)undo=null
  }
 }
 host.style.display=e?'block':'none'
}
locate()
let typing
document.addEventListener('input',ev=>{
 if(e&&(ev.target===e||e.contains(ev.target))){
  clearTimeout(typing)
  typing=setTimeout(locate,220)
 }
},true)
setInterval(locate,800)
})()
