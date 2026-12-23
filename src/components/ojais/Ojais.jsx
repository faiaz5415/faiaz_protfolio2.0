"use client";
import {useEffect,useRef} from 'react'
import './ojais.css'

// Static, authored case study markup. No external HTML or user content.
const content = { __html: `<header><nav><a class=brand href="/#app-ojais" aria-label="Back to Ojais in selected work"><img alt="" src="/faiaz-portrait.jpg">Kh Faiaz Hasan</a><div class=flex><a href="#journey">App screens</a><a href="#portion">Try logging</a><a href="#engineering">Engineering</a><a href="#release">Release</a></div><button id=theme aria-label="Switch colour theme"></button></nav></header>
<main><div class=hero><div><span class=label>03 / Flutter case study</span><h1>Ojais<em>Food Scanner</em></h1><h3>What’s behind a score of 35?</h3><p>A photo can return a dish name, seven nutrient estimates and a verdict. I designed the Flutter result flow so people see the score first, understand what shaped it and decide what to log.</p><div class=flex><a class="pill primary" href="#journey">Explore the scan ↓</a><a class=pill href="#portion">Try meal logging ↗</a></div></div>
<div class=stage>
<svg class=citrus viewBox="0 0 200 200" aria-hidden=true><circle cx="100" cy="100" r="98" fill="#809e35"/><circle cx="100" cy="100" r="92" fill="#f4f5c1"/><g fill="#aec856" stroke="#f4f5c1" stroke-width="3"><path transform="rotate(0 100 100)" d="M100 92L76 20Q100 12 124 20Z"/><path transform="rotate(36 100 100)" d="M100 92L76 20Q100 12 124 20Z"/><path transform="rotate(72 100 100)" d="M100 92L76 20Q100 12 124 20Z"/><path transform="rotate(108 100 100)" d="M100 92L76 20Q100 12 124 20Z"/><path transform="rotate(144 100 100)" d="M100 92L76 20Q100 12 124 20Z"/><path transform="rotate(180 100 100)" d="M100 92L76 20Q100 12 124 20Z"/><path transform="rotate(216 100 100)" d="M100 92L76 20Q100 12 124 20Z"/><path transform="rotate(252 100 100)" d="M100 92L76 20Q100 12 124 20Z"/><path transform="rotate(288 100 100)" d="M100 92L76 20Q100 12 124 20Z"/><path transform="rotate(324 100 100)" d="M100 92L76 20Q100 12 124 20Z"/></g></svg>
<svg class=leaves viewBox="0 0 200 240" aria-hidden=true><g fill="#789b3c"><path d="M48 201Q-16 108 139 9Q148 139 48 201"/><path d="M60 211Q131 114 210 134Q181 210 60 211" fill="#94b555"/></g><path stroke="#e5f4c2" stroke-width="2" fill="none" d="M37 226Q66 127 127 32M53 213L190 143M64 153L64 105M83 113L115 97M115 182L129 156"/></svg>
<button class=phone aria-label="Enlarge original Ojais result"><img alt="Ojais cheeseburger scan with a score of 35" src="/ojais/score.png"></button>
<span class="chip one"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8V3H8M16 3H21V8M3 16V21H8M16 21H21V16M2 12H22"/></svg>Food scan</span><span class="chip two"><span>35</span>Food score</span></div></div>
<div class=stats><div><strong>Softvence</strong><span>Flutter developer</span></div><div><strong>Android & iOS</strong><span>One Flutter codebase</span></div><div><strong>7 nutrients</strong><span>Estimated per serving</span></div><div><strong>Pre-release</strong><span>Signed builds prepared</span></div></div>
<section id=journey><div class=label>01 / Product walkthrough</div><h2>From the first photo <em>to a weekly view.</em></h2>
<div class=lab><div><div class=tabs>
<button>01　Choose a photo<span>↗</span><p>Take a photo or pick one from the library. I added a review step so a user can retake a blurry photo before sending it for analysis.</p></button>
<button>02　Analyse the image<span>↗</span><p>The app uploads the image to our Laravel API. While the vision model identifies foods and estimates portions, Flutter shows a dedicated processing screen.</p></button>
<button>03　Read the verdict<span>↗</span><p>The cheeseburger example scores 35/100. The result puts identified foods before the nutrient breakdown, then shows the verdict and one suggested change. Estimates depend on what the camera can see.</p></button>
<button>04　Pick a portion<span>↗</span><p>Choose a meal and serving size. The log sheet recalculates the entry before saving it. The interactive example below uses this screen’s sample values.</p></button>
<button>05　Check the daily log<span>↗</span><p>Meals from scans, search and manual entry appear together by date. An incorrect entry can be edited or removed without starting the whole day again.</p></button>
<button>06　Explore insights<span>↗</span><p>Weekly and monthly views pull from the same log. Calories, macro distribution and food quality each have their own drill-down.</p></button>
</div><div class=mini>Original app screens from different test sessions. Tap a screen to enlarge it.</div></div>
<div class=view><div class=flex><small id=caption></small><span class=counter></span></div><button class=display aria-label="Enlarge app screenshot"><img id=screen src="/ojais/camera.png" alt="Scan your food"></button><div class=flex><button class=pill id=prev>← Back</button><button class="pill primary" id=next>Next →</button></div></div></div></section>
<section id=portion><div class=label>02 / Interactive demo</div><h2>Change the portion. <em>Watch the totals.</em></h2>
<div class=portion><div><small>Sample entry / Nutrition estimate</small><h3>Log a meal</h3><p>One serving adds 130 kcal, 23 g of protein and 9 g of net carbs. Choose a portion to preview the difference, then save it to the example day.</p><label>Meal</label><div class=flex id=meals></div><label>Portion size</label><div class=flex id=sizes></div><div class="flex log"><button class="pill primary" id=save>Log meal</button><button id=clear class=pill>Reset</button></div></div><div class=visual aria-live=polite><div class=ojRing><strong id=kcal></strong><span>kcal today</span></div><div id=bars></div><div class=mini id=notice></div></div></div><p class=mini>Illustrative daily totals and goals. This demo uses preset values and does not analyse uploaded images.</p></section>
<section id=engineering><div class=label>03 / Engineering</div><h2>One meal log. <em>Three views.</em></h2>
<div class=flow><div><small>01 / Input</small><b>Camera or library</b><span>Flutter and image_picker handle selection and review. Dio sends the photo with an authenticated request.</span></div><i>→</i><div><small>02 / Backend</small><b>Laravel + vision AI</b><span>The backend returns a structured estimate for the portion, score, ingredients and nutrients. The app never calls the model directly.</span></div><i>→</i><div><small>03 / State</small><b>GetX + RxDart</b><span>After a user saves a meal, the log drives Home, Daily Log and Insights. Reactive updates keep each view in sync.</span></div></div>
<details open><summary><small>01</small> Making a complex scan readable</summary><p>I put the score gauge first and grouped calories, protein, carbs, fat, fibre, sugar and sodium in a grid. The verdict explains ingredient flags and shows one possible improvement.</p></details>
<details><summary><small>02</small> Avoiding stale numbers after an edit</summary><p>I recalculated the totals from saved entries after every edit, addition and deletion. Applying the portion multiplier once per entry keeps a half serving consistent across the home screen and fl_chart reports.</p></details>
<details><summary><small>03</small> Handling a slow scan</summary><p>I separated the photo review, upload and analysis states. A user can retake a photo before upload, and the rest of the app can load independently. I cached images and kept the daily list lightweight.</p></details>
<details><summary><small>04</small> Restoring access after a reinstall</summary><p>I used RevenueCat through purchases_flutter to check entitlements, open the upgrade screen when the scan limit is reached and restore existing purchases.</p></details>
<table><thead><tr><th>Feature</th><th>Free</th><th>Pro</th></tr></thead><tbody><tr><td>Food scans</td><td>Limited</td><td>Unlimited</td></tr><tr><td>Insights</td><td>Basic</td><td>Advanced</td></tr><tr><td>Recommendations</td><td>—</td><td>Personalised</td></tr><tr><td>Ad-free experience</td><td>—</td><td>Included</td></tr></tbody></table></section>
<section id=release><div class=label>04 / Delivery</div><h2>Ready for <em>store submission.</em></h2><div class="lab release"><div><h3>What I tested</h3><p>I tested sign-in, scanning, meal logging, insights and subscriptions. The team prepared signed builds and configured RevenueCat products. Ojais is awaiting publication.</p></div><div><h3>What I’d build next</h3><p>I’d add barcode scanning for packaged foods, dietary and allergy profiles, and offline access to the daily log.</p></div></div>
<aside style="margin-top:30px"><small>Client feedback</small><blockquote>“The AI food scanning works cleanly, and I really appreciated him matching my USA timezone to keep updates on schedule.”</blockquote><b>Dr Sunil Dhand</b>　/　Ojais Food Scanner</aside></section></main>
<footer><a href="/#app-ojais">← All projects</a><a href="#top">↑ Back to top</a><a class="pill primary" href="mailto:faiazzhasan@gmail.com">Work with Faiaz ↗</a></footer>
<dialog aria-label="App screenshot. Click to close."><img alt=""></dialog>
` }
export default function Ojais(){
 const ref=useRef(null)
 useEffect(()=>{
 const root=ref.current

const $=s=>root.querySelector(s),tabs=[...root.querySelectorAll('.tabs button')],shots={"6":"/ojais/camera.png","8":"/ojais/analysis.png","9":"/ojais/portion.png","12":"/ojais/log.png","18":"/ojais/insights.png","19":"/ojais/calories.png","20":"/ojais/macros.png","21":"/ojais/quality.png","28":"/ojais/score.png"}
const pages=[[6,'Scan your food'],[8,'Analysing'],[28,'Food score'],[9,'Serving size'],[12,'Daily log'],[18,'Insights'],[19,'Calorie trends'],[20,'Macro distribution'],[21,'Food score history']]
const box=$('dialog'),screen=$('#screen')
$('.phone img').src=shots[28]
for(const b of [$('.phone'),$('.display')])b.onclick=()=>{const im=b.querySelector('img');box.firstChild.src=im.src;box.firstChild.alt=im.alt;box.showModal()}
box.onclick=()=>box.close()
$('#theme').onclick=()=>{
 const el=document.documentElement
 const next=el.dataset.theme==='neon'?'sky':'neon'
 el.dataset.theme=next
 try{localStorage.setItem('theme',next)}catch{}
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',next==='sky'?'#edf6ff':'#100F0D')
 window.dispatchEvent(new CustomEvent('themechange'))
}
let current=0
function show(n){
 current=(n+pages.length)%pages.length
 const [id,title]=pages[current]
 screen.src=shots[id];screen.alt=title
 $('#caption').textContent=title
 $('.counter').textContent=(current+1)+' / '+pages.length
 $('.display').classList.toggle('scanning',current===1)
 tabs.forEach((t,i)=>t.setAttribute('aria-pressed',i===Math.min(current,5)))
 $('#next').textContent=['Analyse →','Show result →','Log food →','Daily log →','Insights →','Calories →','Macros →','Food quality →','Start over ↻'][current]
}
tabs.forEach((t,i)=>t.onclick=()=>{show(i);if(innerWidth<=800)$('.view').scrollIntoView({block:'center'})})
$('#prev').onclick=()=>show(current-1);$('#next').onclick=()=>show(current+1);show(0)
let meal=1,size=1,saved=null
const meals=['Breakfast','Lunch','Snack','Dinner'],sizes=[.5,1,1.5,2]
function choices(sel,items,n,fn){$(sel).replaceChildren(...items.map((name,i)=>{const b=document.createElement('button');b.className='pill';b.setAttribute('aria-pressed',i===n);b.textContent=name;b.onclick=()=>{fn(i);render()};return b}))}
function render(){
 choices('#meals',meals,meal,i=>meal=i);choices('#sizes',sizes.map(x=>x+'×'),size,i=>size=i)
 const m=sizes[size],total=850+130*m,done=saved===meal+'-'+size
 $('#kcal').textContent=total.toLocaleString('en-US');$('.ojRing').style.setProperty('--pct',total/20+'%')
 $('#bars').innerHTML=[['Energy',total,2000,'kcal'],['Protein',48+23*m,130,'g'],['Net carbs',61+9*m,150,'g']].map(([label,v,goal,unit])=>'<article><div class=flex><b>'+label+'</b><span>'+v+' / '+goal+' '+unit+'</span></div><div class=bar><i style="width:'+v/goal*100+'%"></i></div></article>').join('<br>')
 $('#notice').textContent=(done?'Saved to ':'Preview for ')+meals[meal]+' · +'+130*m+' kcal · '+(2000-total)+' kcal remaining'
 $('#save').textContent=done?'✓ Logged':saved?'Update meal':'Log meal';$('#save').disabled=done
}
$('#save').onclick=()=>{saved=meal+'-'+size;render()}
$('#clear').onclick=()=>{meal=1;size=1;saved=null;render()}
render()


 },[])
 return <div ref={ref} id="top" className="ojais" dangerouslySetInnerHTML={content}/>
}
