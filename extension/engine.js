// Each row describes one intent, evidence for a detail and optional user choices.
const recipes = [
 ['Debug',/\b(debug|fix|crash\w*|bug|fails?|broken|error)\b/i,
  [/expected|should |instead of/i,'What should happen?','Expected behavior',[]],
  [/traceback|exception|error:|steps to|when |reproduce/i,'How does it fail?','Symptoms',[]],
  'Identify the likely cause, suggest a minimal fix and show how to verify it.'],
 ['Compare',/\b(compare|versus|vs\.?|choose|pick between)\b/i,
  [/cost|speed|latency|price|budget|privacy|performance|criteria/i,'What matters most?','Priority',['Cost','Speed','Privacy']],
  [/\bfor |use case/i,'Where will you use it?','Use case',[]],
  'Explain the tradeoffs and when each option wins.'],
 ['Summarize',/\b(summari[sz]e|summary|recap|tldr)\b/i,
  [/for |audience/i,'Who needs the summary?','Audience',['Executives','New readers','My team']],
  [/bullet|sentence|word|paragraph|table/i,'How short?','Format',['3 bullets','One paragraph','100 words']],
  'Lead with the main finding and keep important caveats.'],
 ['Write',/\b(write|draft|email|post|compose|pitch|letter)\b/i,
  [/for |to (a |the |my )?(client|team|customer|boss|manager)|audience/i,'Who will read it?','Audience',['My team','Customers','New users']],
  [/tone|warm|formal|friendly|direct|casual|professional/i,'How should it sound?','Tone',['Direct','Warm','Formal']],
  'Open with the main point and use concrete language.'],
 ['Plan',/\b(plan|build|design|roadmap|create|implement)\b/i,
  [/within|budget|deadline|by |days?|weeks?|\$|using |without/i,'What limits apply?','Constraints',[]],
  [/success|measur|target|goal|must |pass /i,'What would success look like?','Success criteria',[]],
  'Break the work into steps and include a way to check the result.'],
 ['Explain',/\b(explain|teach|how|why|what is)\b/i,
  [/beginner|expert|familiar|know |student|for /i,'What do you already know?','Background',['Beginner','Intermediate','Advanced']],
  [/example|analogy|step.by.step|brief/i,'What would help?','Approach',['Example','Analogy','Step by step']],
  'Start with the core idea and define unfamiliar terms.'],
 ['Revise',/\b(rewrite|improve|edit|better|polish|shorten|revise)\b/i,
  [/clear|short|concise|specific|persuasive|simpl/i,'What should change?','Focus',['Clarity','Brevity','Specificity']],
  [/keep|preserve|unchanged/i,'What should stay?','Preserve',['Facts','Voice','Structure']],
  'Preserve the original meaning.'],
 ['General',/./,
  [/^$/,'What result do you want?','Goal',[]],
  [/table|list|bullet|paragraph|code|json/i,'Which format works best?','Format',['List','Table','Paragraph']],
  'State any assumptions that affect the answer.']
]
function diagnose(raw, history='',override){
 const text=raw.trim()
 const follow=/^(please )?(make (it|this)|rewrite (it|this)|improve (it|this)|shorten it)/i.test(text)
 const [name,,a,b,guide]=recipes.find(r=>r[0]===override)||(follow?recipes[6]:recipes.slice(0,-1)
  .filter(r=>r[1].test(text)).sort((a,b)=>text.search(a[1])-text.search(b[1]))[0])||recipes.at(-1)
 const needsRef=/\b(it|this|that|above|these|same|earlier|previous|those|again)\b/i.test(text)&&text.length<90&&!text.includes(':')
 const use=needsRef||/\b(previous|earlier|project|our)\b/i.test(text)
 const context=use?history.trim():''
 const missing=[],found=[]
 if((needsRef||/^(summari[sz]e|rewrite|fix|improve|explain|compare)[.?!]?$/i.test(text))&&!context)missing.push(['What does this refer to?','Source',[]])
 for(const [rx,...field] of [a,b]){
   if(rx.test(text))continue
   if(context&&rx.test(context))found.push(field[1])
   else missing.push(field)
 }
 return {name,missing,found,context,guide}
}
function rewrite(raw,d,answers={}){
 const strict=/\b(only|exactly|verbatim|nothing else|no explanation|do not|don't|just|json|csv)\b/i.test(raw)||raw.includes('\x60\x60\x60')
 const clean=raw.trim().replace(/^(hey[ ,]+)?(can|could|would) you (please )?(?=write|summari[sz]e|explain|fix|build|compare|draft|create|rewrite|plan|design)/i,'')
 let base=strict?raw:clean.replace(/^[a-z]+(?= )/,w=>w[0].toUpperCase()+w.slice(1))
 if(!strict&&clean!==raw.trim()&&base.endsWith('?'))base=base.slice(0,-1)+'.'
 // Turn short follow-ups into standalone instructions without quoting chat text.
 if(!strict&&d.context){
  if(/^summari[sz]e (this|that|it)[.!]?$/i.test(base)&&d.name==='Summarize')
   base='Summarize the preceding material.'
  if(/^make (it|this) better[.!]?$/i.test(base)&&d.name==='Revise')
   base='Revise the previous draft. Remove repetition and make vague wording specific.'
 }
 const lines=[base]
 if(answers.Project?.trim())lines.push('Project context: '+answers.Project.trim())
 if(!strict&&d.context&&d.found.length)lines.push('Keep the '+d.found.join(' and ').toLowerCase()+' from my earlier instructions.')
 for(const [,key] of d.missing){
  const detail=answers[key]?.trim()
  if(!detail)continue
  const option=detail.toLowerCase()
  const instructions={
   '3 bullets':'Use 3 bullets.', 'one paragraph':'Write one paragraph.',
   '100 words':'Keep it within 100 words.', 'direct':'Use a direct tone.',
   'warm':'Use a warm tone.', 'formal':'Use a formal tone.',
   'example':'Include a worked example.', 'analogy':'Use an analogy.',
   'step by step':'Walk through each step.', 'facts':'Keep the facts unchanged.',
   'voice':'Keep the original voice.', 'structure':'Keep the original structure.'
  }
  const preset=d.missing.find(([,k])=>k===key)[2].includes(detail)
  lines.push(preset&&Object.hasOwn(instructions,option)?instructions[option]:key+': '+detail)
 }
 if(strict)return lines.join('\n')
 if(d.missing.some(([,k])=>['Goal','Source'].includes(k)&&!answers[k]?.trim()))lines.push('If the request is unclear, ask one clarifying question before proceeding.')
 else if(d.missing.length)lines.push(d.guide)
 return lines.join('\n')
}
function variants(s){
 const core=s.replace(/^(please |could you |can you |i want you to |i need you to )+/i,'').replace(/[.?]+$/,'')
 const v=core.replace(/^[A-Z][a-z]/,x=>x.toLowerCase())
 const concise=v.replace(/\bin order to\b/gi,'to').replace(/\b(really|very|basically|actually|just) +/gi,'').replace(/\ba lot of\b/gi,'many')
 const specific=v.replace(/\bmake (it|this) better\b/i,'revise $1 for clarity and remove repetition')
  .replace(/\bgood\b/i,'clear and practical').replace(/\bsome examples\b/i,'two concrete examples')
  .replace(/\bmore detail\b/i,'a worked example and the reasoning behind it')
 const sentence=x=>x.replace(/^[a-z]/,c=>c.toUpperCase())+'.'
 return [...new Set([sentence(specific),sentence(concise),'Please '+v+'.','Could you '+v+'?'])].filter(x=>x!==s).slice(0,3)
}
if(typeof module!=='undefined')module.exports={diagnose,rewrite,variants}
