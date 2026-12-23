"use client";
import {useEffect,useRef} from 'react'
import './stemrn.css'

// Static, authored case study markup. No external HTML or user content.
const content = { __html: `<header><nav><a class=brand href="/#app-stemrn" aria-label="Back to STEMRN in selected work"><img alt="" src="/faiaz-portrait.jpg">Kh Faiaz Hasan</a><div class=flex><a href="#journey">Practice lab</a><a href="#engineering">Engineering</a><a href="#release">Delivery</a></div><button id=theme aria-label="Switch colour theme"></button></nav></header>
<main><div class=hero><div><span class=label>04 / Flutter case study</span><h1>STEM<em>RN</em></h1><h3>What should I study next?</h3><p>Nursing students had practice questions, notes and flashcards in different places. As the only Flutter developer, I built the entire mobile app around one loop. Practise, review mistakes and use the results to plan the next session.</p><div class=flex><a class="pill primary" href="#journey">Try a practice test ↓</a><a class=pill href="#engineering">See the architecture ↗</a></div></div>
<div class=stage><svg class=pulse viewBox="0 0 560 190" aria-hidden=true><path id=beat d="M-5 104H36L46 88L59 104H77L87 129L100 21L116 157L131 104H164Q181 57 201 104H362L391 104L402 81L419 104H439L449 131L462 30L477 157L488 104H510Q531 62 546 104H570" fill="none" stroke="#6be9d7" stroke-width="2.5" stroke-linejoin="round"/><use href="#beat" class=trace stroke="white"/></svg>
<button class=phone aria-label="Enlarge the STEMRN dashboard"><img src="/stemrn.jpg" alt="STEMRN dashboard with NGN NCLEX scores and study resources"></button>
<span class="chip one"><i>73%</i><span>Readiness<small>NGN NCLEX</small></span></span>
<span class="chip two"><span class=wave><b style="height:9px;animation-delay:-0s"></b><b style="height:17px;animation-delay:-0.17s"></b><b style="height:29px;animation-delay:-0.34s"></b><b style="height:14px;animation-delay:-0.51s"></b><b style="height:27px;animation-delay:-0.68s"></b><b style="height:34px;animation-delay:-0.8500000000000001s"></b><b style="height:18px;animation-delay:-1.02s"></b><b style="height:9px;animation-delay:-1.1900000000000002s"></b></span><span>CARA AI<small>Voice tutor</small></span></span></div></div>
<div class=stats><div><strong>4 months</strong><span>Project timeline</span></div><div><strong>6 people</strong><span>Softvence team</span></div><div><strong>1 Flutter dev</strong><span>Full mobile build</span></div><div><strong>Pre-release</strong><span>Final bug fixes</span></div></div>
<section id=journey><div class=label>01 / Interactive walkthrough</div><h2>One question, <em>two ways to learn.</em></h2><div class=lab><div class=tabs>
<button>01　Practice exam<span>↗</span><p>Tutor mode explains each answer immediately. Timed mode saves feedback for the end. Both use the same engine for single choice, multiple selection and numeric input.</p></button>
<button>02　Review flashcards<span>↗</span><p>Flip a card and rate your recall. The app uses SM-2 spaced repetition to bring difficult cards back sooner. This demo illustrates the review order.</p></button>
<button>03　Study with CARA<span>↗</span><p>Students can ask the tutor by voice or text and turn lecture notes into study material. Explore a scripted example of the same note becoming a quiz or a flashcard.</p></button>
<button>04　Read the dashboard<span>↗</span><p>Accuracy, practice volume, topic mastery and recent performance inform readiness. The dashboard helps students choose where to focus next.</p></button>
</div><div class=demo><div class=flex><small>Interactive demo / Sample data</small><button class=link id=reset>↻ Reset</button></div><div id=scene></div><div class=mini id=note></div></div></div></section>
<section id=engineering><div class=label>02 / Engineering</div><h2>Three question types. <em>One exam engine.</em></h2>
<div class=flow><div><small>01 / Input</small><b>Render by type</b><span>Flutter picks a single choice, multi-select or numeric field. A student can mark a question and return to it later.</span></div><i>→</i><div><small>02 / State</small><b>Keep each answer</b><span>GetX controllers manage selections, flags, navigation and timing. A question keeps its answer when the student moves on.</span></div><i>→</i><div><small>03 / Results</small><b>Reuse attempts</b><span>The same answers drive scoring, rationales and category results. Recorded activity feeds the dashboard and fl_chart views.</span></div></div>
<details open><summary><small>01</small> Building the mobile app alongside the web platform</summary><p>I split exams, flashcards, lessons, analytics and billing into separate feature modules. Shared Flutter components kept the experience consistent while I built and tested each module independently.</p></details>
<details><summary><small>02</small> Handling a voice conversation with CARA</summary><p>I connected the Flutter chat and voice interfaces to AI services through our Laravel backend. I handled microphone permission and audio states separately from the streamed response, so students could see when CARA was listening or answering.</p></details>
<details><summary><small>03</small> Connecting lessons to practice</summary><p>I built video playlists with playback controls and progress tracking. Related notes, flashcards and quizzes let students go from watching a lesson to testing their recall. My Library groups personal PDFs and study materials into folders.</p></details>
<details><summary><small>04</small> Keeping progress consistent across screens</summary><p>I refreshed the dashboard and question bank analytics after tests, flashcard reviews and completed lessons. Average score uses test results, while average time per question uses timed sessions only.</p></details>
<details><summary><small>05</small> Unlocking paid content</summary><p>Stripe handles checkout and billing. I used backend subscription status to control access to full simulations, the question bank, AI tools and readiness tracking. Firebase Auth supports social sign-in, and Dio interceptors handle tokens and API errors.</p></details>
</section>
<section id=release><div class=label>03 / Delivery</div><h2>Feature complete. <em>Final fixes underway.</em></h2><div class="lab bottom"><div><h3>What I tested</h3><p>I tested sign-in, exam navigation, flashcards, study material, AI interactions and subscription access. Cached images, lightweight lists and separate loading states kept content-heavy screens responsive.</p></div><div><h3>What I’d build next</h3><p>I’d add automated tests around the exam engine, especially timed submissions and returning to flagged questions. Downloadable lessons and offline flashcards would let students study between shifts without a connection.</p></div></div>
<div class="flex end"><strong>Building a learning app with Flutter?</strong><a class="pill primary" href="mailto:faiazzhasan@gmail.com">Talk to Faiaz ↗</a></div></section></main>
<footer><a href="/#app-stemrn">← All projects</a><a href="#top">↑ Back to top</a><a href="#journey">Try the demo ↑</a></footer><dialog aria-label="Dashboard screenshot. Click to close."><img alt="STEMRN original dashboard"></dialog>
` }
export default function STEMRN(){
 const ref=useRef(null)
 useEffect(()=>{
 const root=ref.current

const $=s=>root.querySelector(s),scene=$('#scene'),tabs=[...root.querySelectorAll('.tabs button')],box=$('dialog')
$('.phone').onclick=()=>{box.firstChild.src=$('.phone img').src;box.showModal()}
box.onclick=()=>box.close()
$('#theme').onclick=()=>{
 const el=document.documentElement
 const next=el.dataset.theme==='neon'?'sky':'neon'
 el.dataset.theme=next
 try{localStorage.setItem('theme',next)}catch{}
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',next==='sky'?'#edf6ff':'#100F0D')
 window.dispatchEvent(new CustomEvent('themechange'))
}
const qs=[
['Study methods','Which activity is an example of active recall?',['Reread a chapter','Answer a question from memory','Highlight a paragraph'],[1],'Answering from memory requires retrieval. Rereading and highlighting keep the original information in view.'],
['Review strategy','Which two actions help you learn from a missed question?',['Read the rationale','Ignore the result','Practise the topic again'],[0,2],'A rationale explains the mistake. A later attempt tests whether you can apply the correction.'],
['Calculations','A student answers 18 out of 24 questions correctly. What is the score as a percentage?',[],[75],'Divide 18 by 24 and multiply by 100. The score is 75%.']]
const button=(l,fn,on=false)=>{const b=document.createElement('button');b.textContent=l;b.className='pill';b.setAttribute('aria-pressed',on);b.onclick=fn;return b}
const buttons=(id,items,fn,n=-1)=>$(id).replaceChildren(...items.map((x,k)=>button(x,()=>fn(k),n===k)))
let active=0,timer,pos,timed,answers,flags,locked,startAt,elapsed
function launch(i){
 clearInterval(timer);active=i;tabs.forEach((t,k)=>t.setAttribute('aria-pressed',k===i))
 $('#note').textContent=['Three sample study questions. This is a UI demonstration, not an official NCLEX test.','Demo intervals illustrate prioritisation. Actual review dates depend on each card’s history.','Scripted demo. No microphone, image upload or live AI request.','Dashboard snapshot from the original app. The trend line uses illustrative scores.'][i]
 ;[()=>init(false),cards,cara,analytics][i]()
}
tabs.forEach((b,i)=>b.onclick=()=>{launch(i);if(innerWidth<=800)$('.demo').scrollIntoView({block:'start'})})
$('#reset').onclick=()=>launch(active)
const secs=()=>Math.floor((Date.now()-startAt)/1000)
function init(mode){clearInterval(timer);timed=mode;pos=0;answers=[[],[],[]];flags=[false,false,false];locked=[false,false,false];startAt=Date.now();exam()
 if(mode)timer=setInterval(()=>{if(secs()>=90)finish();else $('#time').textContent=clock(90-secs())},300)}
function clock(n){return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
const correct=i=>JSON.stringify(answers[i])===JSON.stringify(qs[i][3])
function exam(){
 const [cat,prompt,opts,key,why]=qs[pos],done=locked[pos]
 scene.innerHTML='<div class=flex><div class=row id=modes></div><b id=time>'+(timed?clock(Math.max(0,90-secs())):'')+'</b></div><div class=dots></div><div class=flex><small>'+cat+'</small><button id=flag class=link>'+(flags[pos]?'★ Marked':'☆ Mark for later')+'</button></div><h3>'+prompt+'</h3><div id=options></div><div id=feedback aria-live=polite></div><div class="flex foot"><button class=pill id=back>← Previous</button><button class="pill primary" id=go></button></div>'
 buttons('#modes',['Tutor','Timed'],k=>{if(Boolean(k)!==timed)init(Boolean(k))},+timed)
 qs.forEach((q,i)=>{const b=button((i+1)+(flags[i]?' ★':''),()=>{pos=i;exam()});b.className=(answers[i].length?'answered ':'')+(i===pos?'here':'');$('.dots').append(b)})
 $('#flag').onclick=()=>{flags[pos]=!flags[pos];exam()}
 const go=$('#go');go.textContent=!timed&&!done?'Check answer':pos===2?'Submit test':'Next →';go.disabled=!timed&&!answers[pos].length
 opts.forEach((o,i)=>{const b=button('',()=>{const a=answers[pos];answers[pos]=pos===0?[i]:a.includes(i)?a.filter(x=>x!==i):[...a,i].sort();exam()},answers[pos].includes(i));b.className='option';b.innerHTML='<span>'+String.fromCharCode(65+i)+'</span>'+o+(done&&key.includes(i)?' ✓':'');b.disabled=done;$('#options').append(b)})
 if(!opts.length){const field=document.createElement('input');field.type='number';field.placeholder='Enter percentage';field.setAttribute('aria-label','Percentage');field.value=answers[pos][0]??'';field.disabled=done;field.oninput=()=>{answers[pos]=field.value===''?[]:[Number(field.value)];go.disabled=!timed&&!answers[pos].length};$('#options').append(field)}
 if(done)$('#feedback').innerHTML='<div class=panel><b>'+(correct(pos)?'Correct':'Review this one')+'</b><p>'+why+'</p></div>'
 $('#back').disabled=!pos;$('#back').onclick=()=>{pos--;exam()}
 go.onclick=()=>{if(!timed&&!done){locked[pos]=true;exam()}else if(pos===2)finish();else{pos++;exam()}}
}
function finish(){
 clearInterval(timer);elapsed=timed?Math.min(90,secs()):secs()
 const count=qs.filter((_,i)=>correct(i)).length
 scene.innerHTML='<small>Practice result</small><h3>'+Math.round(count/3*100)+'% · '+count+' of 3 correct</h3><p>'+clock(elapsed)+' elapsed · '+flags.filter(Boolean).length+' marked · '+answers.filter(a=>!a.length).length+' unanswered</p>'+qs.map(([cat,q,o,k,why],i)=>'<details><summary>'+ (correct(i)?'✓ ':'○ ')+cat+'</summary><p>'+why+'</p></details>').join('')+'<div class="row foot" id=again></div>'
 buttons('#again',['Retake','Flashcards →'],k=>k?launch(1):init(timed))
}
function cards(){
 const data=[['What is active recall?','Retrieving an answer from memory before checking it.'],['What is spaced repetition?','Revisiting material over a series of intervals.'],['What does a rationale explain?','Why an answer is correct and why alternatives fall short.']]
 let n=0;const rated=[]
 function card(){if(n===3){scene.innerHTML='<h3>Review queue</h3>'+rated.sort((a,b)=>a[1]-b[1]).map(([i,r])=>'<div class=panel>'+data[i][0]+'<br><b>'+['Review first','Review next','Review later'][r]+'</b></div>').join('');scene.append(button('Start over',cards,true));return}
 scene.innerHTML='<small>Study skills / '+(n+1)+' of 3</small><button class=deck aria-label="Flip flashcard"><span class=rotor><span class=face><small>Question</small>'+data[n][0]+'<small>Tap to flip ↻</small></span><span class="face answer"><small>Answer</small>'+data[n][1]+'</span></span></button><div class=row id=ratings>Flip the card to rate your recall.</div>'
 $('.deck').onclick=()=>{$('.deck').classList.toggle('flipped');buttons('#ratings',['Hard','Good','Easy'],r=>{rated.push([n++,r]);card()})}}
 card()
}
function cara(){
 scene.innerHTML='<small>Sample lecture note</small><div class=panel>Active recall means retrieving information from memory. Spaced repetition means revisiting it at intervals.</div><div class=row id=tools></div><div id=output style="margin-top:18px"></div>'
 function tool(k){clearInterval(timer);buttons('#tools',['CARA voice','Make a quiz','Flashcard'],tool,k)
 const out=$('#output')
 if(k===0){out.innerHTML='<div class="bubble me">How can I use both methods?</div><div class=bubble><div class=wave><b style="height:9px;animation-delay:-0s"></b><b style="height:17px;animation-delay:-0.17s"></b><b style="height:29px;animation-delay:-0.34s"></b><b style="height:14px;animation-delay:-0.51s"></b><b style="height:27px;animation-delay:-0.68s"></b><b style="height:34px;animation-delay:-0.8500000000000001s"></b><b style="height:18px;animation-delay:-1.02s"></b><b style="height:9px;animation-delay:-1.1900000000000002s"></b></div><span id=reply></span></div><button class=link id=replay>Replay response ↻</button>'
 const words='Close your notes and answer a question from memory. Check the rationale, then revisit the same question in a later session.'.split(' ');let n=0
 $('#replay').onclick=()=>tool(0)
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)$('#reply').textContent=words.join(' ')
 else timer=setInterval(()=>{$('#reply').textContent+=words[n++]+' ';if(n===words.length)clearInterval(timer)},90)}
 if(k===1){out.innerHTML='<h3>Which method spaces out reviews?</h3><div class=row id=quiz></div><p id=verdict></p>';buttons('#quiz',['Active recall','Spaced repetition'],i=>$('#verdict').textContent=i?'Correct. The note describes reviewing at intervals.':'Try again. Active recall is about retrieval.')}
 if(k===2){out.innerHTML='<button class=deck><span class=rotor><span class=face>What is active recall?<small>Tap to flip</small></span><span class="face answer">Retrieving information from memory.</span></span></button>';$('.deck').onclick=()=>$('.deck').classList.toggle('flipped')}}
 tool(0)
}
function analytics(){
 scene.innerHTML='<div class=row><div class=readinessGauge>73%</div><div><small>Readiness</small><h3>High probability</h3></div></div><div class="flex panel"><b>80% average</b><b>65th percentile</b><b>1:38 / question</b></div><div class=row id=metrics></div><div id=curve></div>'
 function plot(i){buttons('#metrics',['Trend','Readiness','Pace'],plot,i)
 const out=$('#curve')
 if(i){out.innerHTML='<h3>'+(i===1?'More than an average':'98 seconds per question')+'</h3><p>'+(i===1?'The dashboard combines recent performance, accuracy, question volume and mastery by category. A student can use their weaker categories to build the next practice test.':'The app divides time spent in timed exams by the number of questions. Tutor sessions stay out of this calculation so a long rationale review won’t skew the result.')+'</p>';return}
 const scores=[62,71,68,78,82],points=scores.map((x,k)=>[35+k*86,135-(x-55)*3.6])
 out.innerHTML='<svg class=chart viewBox="0 0 414 168" role="img" aria-label="Illustrative score trajectory from 62 to 82 percent"><path d="M12 38H401M12 87H401M12 135H401" stroke="var(--line)"/><polygon points="35,135 '+points.join(' ')+' 379,135" fill="var(--wash)"/><polyline points="'+points.join(' ')+'" stroke="var(--a)" stroke-width="4" fill="none" stroke-linejoin="round"/>'+points.map(([x,y],n)=>'<circle cx="'+x+'" cy="'+y+'" r="6" fill="var(--a)"/><text x="'+x+'" y="'+(y-14)+'" text-anchor="middle" fill="var(--ink)" font-size="14">'+scores[n]+'%</text><text x="'+x+'" y="158" text-anchor="middle" font-size="12" fill="var(--sub)">Test '+(n+1)+'</text>').join('')+'</svg>'}
 plot(0)
}
launch(0)

 return ()=>{clearInterval(timer)}
 },[])
 return <div ref={ref} id="top" className="stemrn" dangerouslySetInnerHTML={content}/>
}
