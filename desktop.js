const el=id=>document.getElementById(id)
const statusText=text=>el('status').textContent=text
const input=()=>({history:[el('historyText').value],draft:el('draft').value,project:''})
async function copyText(text){
 try{await navigator.clipboard.writeText(text);statusText('Copied. Paste into your chat.')}
 catch{statusText('Clipboard blocked. Select the text and copy manually.')}
}
function display(data,answer){
 const r=parseReview(answer)
 if(!r)return statusText('Could not read a review. Check the JSON response.')
 present(el('result'),data,r,copyText,'Copy prompt')
 statusText('Review selected quotes before copying.')
}
for(const id of ['draft','historyText'])el(id).oninput=()=>{el('result').textContent='Review again after editing.';el('response').value=''}
el('copy').onclick=()=>copyText(input().draft)
el('request').onclick=()=>copyText(directions+' Input: '+JSON.stringify(input()))
el('load').onclick=()=>display(input(),el('response').value)
const review=el('review')
async function available(){
 try{review.disabled=await globalThis.LanguageModel?.availability()!=='available'}catch{review.disabled=true}
 statusText(review.disabled?'Local AI unavailable. Use Review with another chat.':'Chrome AI available on this device.')
}
available()
review.onclick=async()=>{
 const data=input()
 if(!data.draft.trim())return statusText('Enter your draft first.')
 review.disabled=true
 statusText('Reviewing locally…')
 const controller=new AbortController(),signal=controller.signal
 const timeout=setTimeout(()=>controller.abort(),60000)
 let session
 try{
  session=await LanguageModel.create({signal,initialPrompts:[{role:'system',content:directions}]})
  const answer=await session.prompt(JSON.stringify(data),{signal})
  if(JSON.stringify(input())===JSON.stringify(data))display(data,answer)
  else statusText('Draft changed. Review again.')
 }catch{statusText('Local review failed. Use Review with another chat.')}
 finally{clearTimeout(timeout);session?.destroy();review.disabled=false}
}
