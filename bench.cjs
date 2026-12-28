const assert=require('node:assert/strict')
const {diagnose,rewrite,variants}=require('./extension/engine')
const cases=[
 ['Fix a crash','Debug','Expected behavior','The page should load'],
 ['Summarize this','Summarize','Audience','For our team'],
 ['Compare these tools','Compare','Priority','We care about privacy'],
 ['Write our launch email','Write','Tone','Use a warm tone'],
 ['Plan our release','Plan','Constraints','Deadline is Friday'],
 ['Explain this','Explain','Background','I am a beginner'],
 ['Improve it','Revise','Focus','Make the language concise'],
 ['Draft our newsletter','Write','Audience','For customers'],
 ['Summarize this','Summarize','Format','Use three bullets'],
 ['Fix our build','Debug','Symptoms','It crashes when opening'],
 ['Explain the project','Explain','Approach','Use an analogy'],
 ['Compare these options','Compare','Use case','For a library']
]
let without=0,withChat=0,intents=0
for(const [draft,intent,key,history] of cases){
 const a=diagnose(draft),b=diagnose(draft,history)
 intents+=+(a.name===intent)
 without+=+a.missing.some(([,k])=>k===key)
 withChat+=+b.missing.some(([,k])=>k===key)
}
console.log({cases:cases.length,intents,without,withChat})
assert.equal(intents,cases.length)
for(const draft of ['Return JSON only','write exactly 2 lines','Just fix it','do not add notes','Output CSV only']){
 assert.equal(rewrite(draft,diagnose(draft)),draft)
}
assert.ok(variants('make this better')[0].includes('clarity'))
assert.ok(rewrite('Fix our app',diagnose('Fix our app'),{Project:'iOS'}).includes('iOS'))
assert.ok(diagnose('Summarize the report','For managers').missing.some(([,key])=>key==='Audience'))
assert.equal(diagnose('Write an email about an error').name,'Write')
assert.equal(diagnose('Explain why the build fails').name,'Explain')
console.log('Preservation and routing checks passed')
