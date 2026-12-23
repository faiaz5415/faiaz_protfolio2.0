"use client";
import {useEffect,useRef} from 'react'
import './voyage.css'

// Static, authored case study markup. No external HTML or user content.
const content = { __html: `<header><nav><a class=brand href="/#app-voyage-ai" aria-label="Back to Voyage AI in selected work"><img alt="" src="/faiaz-portrait.jpg">Kh Faiaz Hasan</a><div class=flex><a href="#journey">Walkthrough</a><a href="#engineering">Engineering</a><a href="#release">Release</a></div><button id=theme aria-label="Switch colour theme"></button></nav></header>
<main><div class=hero><div><span class=label>01 / Flutter case study</span><h1>Voyage <em>AI</em></h1><h3>From scattered bookings to a day-by-day route.</h3><p>As the sole Flutter developer, I built the Android and iOS app from scratch. Travellers can import bookings, plan across cities and ask an AI assistant to adjust their itinerary.</p><div class=flex><a href="#journey" class="pill primary">Explore the app ↓</a><a class=pill href="https://play.google.com/store/apps/details?id=com.voyageApp&hl=en" target=_blank rel=noopener>Google Play ↗</a></div></div>
<div class=stage><div id="city"></div><button class=phone aria-label="Enlarge original My Trips screen"><img alt="Voyage AI My Trips dashboard showing Brisbane" src="/voyage.png"></button></div></div>
<div class=stats><div><strong>3 months</strong><span>Delivered on schedule</span></div><div><strong>4 people</strong><span>Softvence project team</span></div><div><strong>1 Flutter dev</strong><span>All mobile features</span></div><div><strong>Google Play</strong><span>Android release</span></div></div>
<section id=journey><div class=label>02 / Product walkthrough</div><h2>One trip, <em>four moving parts.</em></h2><div class=lab><div class=tabs>
<button aria-pressed=true>01　Bring bookings together<span>↗</span><p>Travellers upload a confirmation or forward an email to Voyage Mail. Their flights and hotels join the trip they already booked.</p></button>
<button aria-pressed=false>02　Map each day<span>↗</span><p>Dates, cities, budget and interests shape the itinerary. I grouped stops by day so the map only renders the route a traveller needs.</p></button>
<button aria-pressed=false>03　Ask the assistant<span>↗</span><p>I streamed replies into one chat bubble and connected suggested places to the itinerary. Travellers can add a stop without retyping it.</p></button>
<button aria-pressed=false>04　Verify trip credits<span>↗</span><p>Android opens PayPal in a WebView. The server verifies payment before the app refreshes the balance. I used RevenueCat for iOS purchases.</p></button></div>
<div class=demo><small>Interactive example / Sample data</small><div id=scene></div><div id=controls class=flex></div></div></div></section>
<section id=engineering><div class=label>03 / Under the hood</div><h2>Where Flutter meets <em>the API.</em></h2>
<div class=flow><div><small>My work / UI</small><b>Flutter & Dart</b><span>Feature modules for trips, chat, documents and payments. GetX controllers and scoped Provider state.</span></div><i>⇄</i><div><small>My work / Data</small><b>Dio & SSE</b><span>Typed models, token handling and streamed replies. SharedPreferences keeps a local copy of chats.</span></div><i>⇄</i><div><small>Client team</small><b>Laravel & Claude</b><span>The client ran the AI and backend. Their APIs supplied itineraries, conversation context and verified balances.</span></div></div>
<div style="margin-top:32px">
<details open><summary><small>01</small> Why did a reply lose words?</summary><p>A network chunk could end halfway through an SSE event. I compared the raw stream with the rendered reply, then buffered partial events and appended only complete text to the active bubble. Long replies stayed readable as they arrived.</p></details>
<details><summary><small>02</small> Keeping map pins in itinerary order</summary><p>I checked each day’s coordinates against its markers, then tested polyline decoding separately. Google Places handled search. I sent the ordered stops to Directions, numbered the markers and fitted the camera to the route. Debounced searches and cached results reduced repeat requests.</p></details>
<details><summary><small>03</small> When checkout returns before verification</summary><p>I tested success, cancellation and failure against the backend status. A WebView redirect only triggers a status check. The app refreshes the server balance after verification, so a repeated redirect cannot add credits locally.</p></details>
<details><summary><small>04</small> Reopening an interrupted conversation</summary><p>I compared local chats with the backend history after connection drops and restarts. On reopen, I merged the stored messages with server history and used the backend for AI context.</p></details></div></section>
<section id=release><div class=label>04 / Delivery</div><h2>From Figma to <em>Google Play.</em></h2>
<div class=lab style="margin-bottom:40px"><div><h3>What I shipped</h3><p>I worked with a designer, project manager and QA engineer at Softvence. I implemented the Figma screens, profiled chat and maps with Flutter DevTools, tested on real devices with QA and prepared the signed Android App Bundle.</p></div><div><h3>What I’d change</h3><p>After release, I continued fixing production issues. Next time, I’d agree on API contracts earlier, add automated tests and crash monitoring from day one, and plan offline access for trips and chat.</p></div></div>
<aside><small>★★★★★　Client feedback</small><blockquote>“The live AI chat, Maps routing, and PayPal setup all came out just how I wanted, and it was ready for the Play Store on time.”</blockquote><b>Abadi Shai</b>　/　Voyage AI</aside></section></main>
<footer><a href="/#app-voyage-ai">← All projects</a><a href="#top">↑ Back to top</a><a class="pill primary" href="mailto:faiazzhasan@gmail.com">Work with Faiaz ↗</a></footer>
<dialog aria-label="My Trips screenshot. Click to close."><img alt="Original Voyage AI dashboard"></dialog>
` }
export default function Voyage(){
 const ref=useRef(null)
 useEffect(()=>{
 const root=ref.current
 
const q=s=>root.querySelector(s), box=q('dialog'),img=q('.phone img'),scene=q('#scene'),ctrl=q('#controls'),tabs=[...root.querySelectorAll('.tabs button')];
q('#theme').onclick=()=>{
 const el=document.documentElement
 const next=el.dataset.theme==='neon'?'sky':'neon'
 el.dataset.theme=next
 try{localStorage.setItem('theme',next)}catch{}
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',next==='sky'?'#edf6ff':'#100F0D')
 window.dispatchEvent(new CustomEvent('themechange'))
}
q('.phone').onclick=()=>{box.querySelector('img').src=img.src;box.showModal()};box.onclick=()=>box.close()
let timer;
function buttons(labels,fn){ctrl.replaceChildren();labels.forEach((l,i)=>{const el=document.createElement('button');el.className='pill';el.textContent=l;el.onclick=()=>fn(i);ctrl.append(el)})}
function show(i){clearInterval(timer);tabs.forEach((t,j)=>t.setAttribute('aria-pressed',i===j));scene.innerHTML='';
if(i===0){scene.innerHTML='<div class=bubble>✉　Voyage Mail<br><b>Flight confirmation</b>　SYD → BNE</div><div class="bubble me">▤　Hotel confirmation.pdf<br><b>Brisbane</b>　12–19 Feb</div>';buttons(['Import both →'],()=>{scene.innerHTML='<small>✓　2 bookings imported</small><div class=result>Brisbane, Australia</div>12 Feb　 Flight arrives at BNE<br>12 Feb　 Hotel check-in<br>19 Feb　 Hotel check-out';buttons(['Reset','See route →'],j=>show(j))})}
if(i===1)day(0);
if(i===2){scene.innerHTML='<div class="bubble me">Where can I walk after the museum?</div><div class=bubble id=answer></div>';let words='Try the South Bank riverwalk. You can follow the river and stop for a view of the city.'.split(' ');ctrl.replaceChildren();function finish(){clearInterval(timer);q('#answer').textContent=words.join(' ');buttons(['Replay','+ Add riverwalk'],j=>{if(!j)show(2);else{ctrl.lastChild.textContent='✓ Added to Day 1';ctrl.lastChild.disabled=true}})}if(matchMedia('(prefers-reduced-motion:reduce)').matches)finish();else{let k=0;timer=setInterval(()=>{q('#answer').textContent+=words[k++]+' ';if(k===words.length)finish()},95)}}
if(i===3){scene.innerHTML='<small>Android / PayPal</small><div class=result>1 trip credit</div><div id=payment>Choose a checkout outcome below.</div>';buttons(['Verified','Cancelled','Failed'],j=>{q('.result').textContent=j?'1 trip credit':'2 trip credits';q('#payment').textContent=['Server confirmed payment. Balance refreshed.','Checkout cancelled. Balance unchanged.','Verification failed. No credit added.'][j];[...ctrl.children].forEach((el,n)=>el.setAttribute('aria-pressed',j===n))})}}
tabs.forEach((b,i)=>b.onclick=()=>show(i));show(0)
const routes=[{"km":"1.9","path":[[-27.478422,153.023279],[-27.478395,153.02326],[-27.47824,153.023127],[-27.478184,153.023063],[-27.478102,153.022945],[-27.478014,153.022711],[-27.47781,153.022634],[-27.477747,153.022589],[-27.477702,153.022572],[-27.477669,153.022583],[-27.47763,153.022606],[-27.477592,153.022608],[-27.477485,153.022528],[-27.477353,153.022381],[-27.477284,153.022236],[-27.477266,153.022196],[-27.477123,153.022072],[-27.47711,153.022057],[-27.477038,153.022001],[-27.476901,153.02195],[-27.476782,153.021879],[-27.476756,153.021864],[-27.476693,153.021786],[-27.476672,153.021761],[-27.476611,153.021615],[-27.476551,153.021418],[-27.476534,153.021383],[-27.476493,153.021299],[-27.476475,153.021261],[-27.476459,153.021229],[-27.476362,153.021143],[-27.47629,153.021109],[-27.476083,153.021051],[-27.476058,153.021045],[-27.47593,153.021034],[-27.475849,153.021013],[-27.475807,153.020992],[-27.475765,153.020962],[-27.475697,153.02092],[-27.475626,153.020843],[-27.475545,153.020748],[-27.475528,153.02072],[-27.475492,153.020696],[-27.47547,153.020682],[-27.475448,153.02067],[-27.475429,153.02066],[-27.475409,153.02065],[-27.475312,153.020607],[-27.475234,153.020572],[-27.475306,153.020441],[-27.475273,153.020417],[-27.475246,153.020398],[-27.475225,153.020418],[-27.475219,153.02043],[-27.475204,153.02042],[-27.475194,153.020439],[-27.47514,153.020402],[-27.475094,153.020399],[-27.474694,153.020124],[-27.474687,153.020092],[-27.474614,153.020041],[-27.474571,153.020012],[-27.474543,153.020008],[-27.47414,153.019731],[-27.474125,153.019721],[-27.474105,153.019707],[-27.474071,153.019684],[-27.474049,153.019669],[-27.473932,153.019587],[-27.473907,153.019556],[-27.473883,153.019539],[-27.473935,153.019458],[-27.473946,153.019439],[-27.474084,153.019184],[-27.474106,153.019145],[-27.473972,153.01905],[-27.47393,153.01902],[-27.473948,153.018988],[-27.473882,153.018943],[-27.473871,153.018965],[-27.473804,153.01892],[-27.473672,153.018829],[-27.473654,153.018816],[-27.473563,153.018754],[-27.473518,153.018723],[-27.473211,153.018512],[-27.47317,153.018484],[-27.472861,153.018272],[-27.47317,153.018484],[-27.472865,153.019074],[-27.47285,153.019104],[-27.47282,153.019158],[-27.472804,153.019191],[-27.472842,153.019217],[-27.472852,153.019224],[-27.472882,153.019243],[-27.472932,153.019275],[-27.472968,153.019298],[-27.47294,153.019351],[-27.472967,153.019369],[-27.473086,153.019453],[-27.473056,153.019507],[-27.473058,153.019586],[-27.473016,153.019664],[-27.472831,153.020023],[-27.472008,153.021635],[-27.471933,153.021779],[-27.471799,153.021991],[-27.47167,153.022221],[-27.471589,153.022371],[-27.471584,153.022379],[-27.471571,153.022393],[-27.471558,153.022408],[-27.471541,153.022419],[-27.471508,153.02244],[-27.47149,153.022487],[-27.471471,153.022536],[-27.471441,153.022611],[-27.471404,153.022706],[-27.471394,153.022743],[-27.471391,153.022769],[-27.471393,153.022791],[-27.471397,153.02281],[-27.471402,153.022821],[-27.471412,153.022834],[-27.471204,153.023093],[-27.470975,153.022859],[-27.470834,153.023042],[-27.470793,153.023004],[-27.470762,153.023044],[-27.470705,153.023122],[-27.470685,153.023147],[-27.470667,153.023171],[-27.470302,153.022833],[-27.470288,153.02285],[-27.470262,153.022881],[-27.470214,153.022938],[-27.470205,153.022949],[-27.470186,153.022949],[-27.470174,153.022937],[-27.470105,153.022869],[-27.470078,153.022842],[-27.470066,153.02283],[-27.470021,153.022754],[-27.469471,153.022212],[-27.469447,153.022192],[-27.469432,153.022209],[-27.468679,153.023184]]},{"km":"3.3","path":[[-27.475182,153.029915],[-27.4748,153.029838],[-27.474758,153.029954],[-27.474742,153.029945],[-27.474706,153.029932],[-27.474669,153.029927],[-27.474631,153.029931],[-27.474596,153.029942],[-27.474562,153.029962],[-27.474551,153.029967],[-27.474512,153.030016],[-27.474331,153.030111],[-27.474216,153.030126],[-27.474163,153.030097],[-27.474067,153.030214],[-27.473907,153.030429],[-27.473599,153.030845],[-27.47349,153.03079],[-27.473398,153.030752],[-27.473327,153.03076],[-27.473256,153.030767],[-27.473215,153.03084],[-27.473205,153.030889],[-27.472847,153.030816],[-27.472654,153.030777],[-27.472461,153.030736],[-27.472352,153.030722],[-27.472334,153.030718],[-27.472259,153.030747],[-27.472248,153.030807],[-27.472195,153.030826],[-27.472179,153.030876],[-27.47237,153.031422],[-27.47238,153.031464],[-27.472378,153.031508],[-27.472365,153.031552],[-27.472342,153.031593],[-27.471901,153.032262],[-27.470583,153.034238],[-27.470573,153.034262],[-27.47057,153.034289],[-27.470567,153.034511],[-27.470561,153.034923],[-27.470563,153.034955],[-27.470567,153.03502],[-27.470615,153.035025],[-27.470652,153.035032],[-27.470676,153.035047],[-27.470687,153.035094],[-27.47069,153.035258],[-27.470705,153.035289],[-27.470817,153.035255],[-27.470919,153.035245],[-27.470998,153.035253],[-27.47109,153.035275],[-27.471145,153.035297],[-27.471185,153.035312],[-27.471222,153.035324],[-27.471235,153.035377],[-27.471307,153.035401],[-27.471333,153.035401],[-27.471727,153.035413],[-27.47207,153.035423],[-27.472363,153.03546],[-27.472548,153.035467],[-27.472684,153.035472],[-27.473198,153.035473],[-27.473491,153.035474],[-27.473935,153.035492],[-27.47414,153.03548],[-27.474319,153.035487],[-27.474714,153.035502],[-27.475039,153.035518],[-27.475084,153.035522],[-27.475202,153.035523],[-27.475237,153.035524],[-27.475478,153.035532],[-27.475946,153.035521],[-27.476203,153.035426],[-27.476225,153.03548],[-27.476243,153.035523],[-27.476347,153.035525],[-27.476387,153.035526],[-27.47648,153.035527],[-27.476573,153.035528],[-27.476572,153.035518],[-27.476585,153.035497],[-27.476956,153.035313],[-27.477455,153.035064],[-27.477701,153.034944],[-27.477455,153.035064],[-27.476956,153.035313],[-27.476585,153.035497],[-27.476572,153.035518],[-27.476573,153.035528],[-27.47648,153.035527],[-27.476387,153.035526],[-27.476347,153.035525],[-27.476243,153.035523],[-27.476225,153.03548],[-27.476203,153.035426],[-27.475946,153.035521],[-27.475478,153.035532],[-27.475237,153.035524],[-27.475202,153.035523],[-27.475084,153.035522],[-27.475039,153.035518],[-27.474714,153.035502],[-27.474319,153.035487],[-27.47414,153.03548],[-27.473935,153.035492],[-27.473491,153.035474],[-27.473198,153.035473],[-27.472684,153.035472],[-27.472548,153.035467],[-27.472363,153.03546],[-27.47207,153.035423],[-27.471727,153.035413],[-27.471333,153.035401],[-27.471307,153.035401],[-27.471235,153.035377],[-27.471197,153.035405],[-27.471174,153.035419],[-27.471148,153.03543],[-27.471074,153.035454],[-27.471053,153.035465],[-27.471018,153.035478],[-27.470941,153.035504],[-27.470814,153.035544],[-27.470689,153.035588],[-27.470627,153.035596],[-27.470604,153.035598],[-27.46983,153.035756],[-27.469075,153.035799],[-27.465778,153.035694],[-27.465768,153.035693],[-27.465733,153.035681],[-27.465722,153.035678],[-27.465707,153.035678],[-27.4636,153.035621]]}]
let selected=0
function project([lat,lon],z){
 const size=256*2**z
 return [(lon+180)/360*size,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*size/2]
}
function draw(node,route){
 const w=node.clientWidth,h=node.clientHeight,dark=document.documentElement.dataset.theme==='neon'
 let z=w>440?15:14,center=project([-27.4706,153.025],z),points
 if(route){
  for(z=16;z>8;z--){
   points=route.path.map(p=>project(p,z))
   const x=points.map(p=>p[0]),y=points.map(p=>p[1]),a=Math.min(...x),b=Math.max(...x),c=Math.min(...y),d=Math.max(...y)
   if(b-a<w-46&&d-c<h-48){center=[(a+b)/2,(c+d)/2+6];break}
  }
 }
 const left=Math.round(center[0]-w/2),top=Math.round(center[1]-h/2)
 let content=''
 for(let x=Math.floor(left/256);x*256<left+w;x++)for(let y=Math.floor(top/256);y*256<top+h;y++){
 content+='<img alt="" draggable="false" style="left:'+(256*x-left)+'px;top:'+(256*y-top)+'px" src="https://tile.openstreetmap.org/'+z+'/'+x+'/'+y+'.png">'
 }
 if(route){
 const p=points.map(([x,y])=>[Math.round(x-left),Math.round(y-top)]),line=p.join(' ')
 const stop=selected?[-27.4778,153.0352]:[-27.4729,153.0182],m=project(stop,z)
 const pins=[p[0],[m[0]-left,m[1]-top],p.at(-1)]
 content+='<svg aria-label="Walking route" viewBox="0 0 '+w+' '+h+'"><g stroke-linejoin="round" stroke-linecap="round" fill="none"><polyline points="'+line+'" stroke="var(--on)" stroke-width="8"/><polyline points="'+line+'" stroke="var(--a)" stroke-width="4.5"/></g>'+pins.map(([x,y],k)=>'<circle cx="'+x+'" cy="'+y+'" r="14" stroke="var(--on)" stroke-width="2.5" fill="var(--a)"/><text text-anchor="middle" x="'+x+'" y="'+(y+5)+'" font-weight="700" font-size="14" fill="var(--on)">'+(k+1)+'</text>').join('')+'</svg>'
 }
 node.innerHTML=content+'<span class="credit"><a target="_blank" href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>'+(route?' · OSRM':'')+'</span>'
}
function day(j){
 selected=j
 const names=j?['Botanic Gardens','Kangaroo Point','Story Bridge']:['South Bank','Queensland Museum','City Hall']
 const coords=j?['-27.4752,153.0298','-27.4778,153.0352','-27.4636,153.0356']:['-27.4783,153.0235','-27.4729,153.0182','-27.4689,153.0234']
 scene.innerHTML='<div class="flex"><b>Brisbane · Day '+(j+1)+'</b><small>'+routes[j].km+' km walk</small></div><div id="route"></div><div class="stops">'+names.map((n,i)=>'<span><b>'+(i+1)+'</b>'+n+'</span>').join('')+'</div>'
 buttons(['Day 1','Day 2'],day);ctrl.children[j].setAttribute('aria-pressed','true')
 const a=document.createElement('a');a.textContent='Google Maps ↗';a.target='_blank';a.rel='noopener';a.href='https://www.google.com/maps/dir/?api=1&origin='+coords[0]+'&waypoints='+coords[1]+'&destination='+coords[2]+'&travelmode=walking';ctrl.append(a)
 draw(q('#route'),routes[j])
}
function redraw(){draw(q('#city'));if(q('#route'))draw(q('#route'),routes[selected])}
q('#theme').addEventListener('click',redraw)
const observer=new ResizeObserver(redraw);observer.observe(q('#city'))
redraw()

 return ()=>{clearInterval(timer);observer.disconnect();q('#theme').removeEventListener('click',redraw)}
 },[])
 return <div ref={ref} id="top" className="voyage" dangerouslySetInnerHTML={content}/>
}
