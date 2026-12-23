"use client";
import {useEffect,useRef} from 'react'
import './proppin.css'

// Static, authored case study markup. No external HTML or user content.
const content = { __html: `<header><nav><a class=brand href="/#app-proppin" aria-label="Back to Proppin in selected work"><img alt="" src="/faiaz-portrait.jpg">Kh Faiaz Hasan</a><div class=flex><a href="#journey">Product demo</a><a href="#engineering">Engineering</a><a href="#release">Release</a></div><button id=theme aria-label="Switch colour theme"></button></nav></header>
<main><div class=hero><div><span class=label>02 / Flutter case study</span><h1>Proppin<em>.</em></h1><h3>One property. Two ways to share it.</h3><p>A broker needs today’s price. A buyer may need a copy of yesterday’s offer. I built the Flutter flows that let property teams share either version and control who can edit it.</p><div class=flex><a href="#journey" class="pill primary">Try sharing ↓</a><div class=shops><a href="https://play.google.com/store/apps/details?id=com.proppin.app" target="_blank" rel="noopener">Google Play ↗</a><a href="https://apps.apple.com/us/app/proppin/id6801822650" target="_blank" rel="noopener">App Store ↗</a></div></div></div>
<div class=stage>
<svg class=blueprint viewBox="0 0 520 546" aria-hidden="true"><defs><pattern id=grid width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="currentColor" stroke-opacity=".25" stroke-width=".8" fill="none"/></pattern><pattern id=plan width="430" height="320" patternUnits="userSpaceOnUse"><g stroke="currentColor" fill="none"><path stroke-width="5" d="M0 0H430V320H0Z M190 0V90M190 135V206H48M0 206H12M270 0V155H318M358 155H430M270 155V250M270 292V320"/><path d="M190 90h45a45 45 0 0 1-45 45M318 155v-40a40 40 0 0 1 40 40M270 250h42a42 42 0 0 1-42 42M12 206v36a36 36 0 0 0 36-36M20 30h100v140H20zM20 59h100m-96 -25h42v19H24zm50 0h42v19H74zM295 184H410V303H295ZM295 184l115 119M410 184L295 303M18 260h135v44H18z"/><circle cx="344" cy="77" r="42"/><path d="M323 28V12H365V28M323 125v16h42v-16M295 56h-16v42h16M393 56h16v42h-16"/></g></pattern></defs><rect width="520" height="546" fill="url(#grid)"/><rect x="-150" y="-140" width="900" height="900" transform="rotate(21 260 270)" fill="url(#plan)" opacity=".53"/></svg>
<button class=phone aria-label="Enlarge Proppin dashboard"><img alt="Proppin property dashboard showing card and folder views" src="/proppin.jpg"></button>
<span class="chip one"><svg viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M5 16H3V3H16V5"/></svg>Share a Copy</span>
<span class="chip two"><svg viewBox="0 0 24 24"><path d="M9 15l6-6M7 12l-2 2a4 4 0 0 0 6 6l3-3M17 12l2-2a4 4 0 0 0-6-6l-3 3"/></svg>Live Share</span></div></div>
<div class=stats><div><strong>4 months</strong><span>Project timeline</span></div><div><strong>6 people</strong><span>Softvence team</span></div><div><strong>~40%</strong><span>My share of the mobile build</span></div><div><strong>Android & iOS</strong><span>Released on both stores</span></div></div>
<section id=journey><span class=label>02 / Interactive walkthrough</span><h2>Who sees <em>the next update?</em></h2>
<div class=lab><div class=tabs>
<button aria-pressed=true>01　Copy or live share<span>↗</span><p>Change the asking price and compare what the recipient sees. A copy stays independent. A live share follows the original listing.</p></button>
<button aria-pressed=false>02　Groups & permissions<span>↗</span><p>Folders organise listings. Groups determine who can act on them. Switch roles to see how the same shared property looks to different teammates.</p></button>
<button aria-pressed=false>03　Add an open plot<span>↗</span><p>My first assignment was the Open Plot flow. Land area matters here, while a flat needs a layout. I reused the location, owner and media steps across property types.</p></button>
<button aria-pressed=false>04　Explore the map<span>↗</span><p>Filter the sample listings and select a pin. I kept the marker data small and loaded full details only for the selected property.</p></button>
<button aria-pressed=false>05　Recover an upload<span>↗</span><p>When an attachment fails, the agent can retry just that file. The owner details, map pin and other uploads stay in place.</p></button>
</div><div class=demo><div id=demoTitle><small>Interactive demo / Sample data</small><button id=reset>↻ Reset</button></div><div id=scene></div><div id=controls class=flex></div></div></div></section>
<section id=engineering><span class=label>03 / Engineering</span><h2>Who can edit a <em>shared listing?</em></h2>
<p style="margin-bottom:32px">I joined an existing Flutter codebase at Softvence and owned Groups, Sharing, Open Plot and Files. Here’s how an edit travels from a group member’s phone to the server.</p>
<div class=flow><div><small>01 / Flutter</small><b>Check the role</b><span>GetX controllers track the member and sharing mode. Provider shares local state. Viewers see the listing without edit controls.</span></div><i>→</i><div><small>02 / Dio</small><b>Send the edit</b><span>I validate form inputs before submission. Dio interceptors attach the session token and handle API errors.</span></div><i>→</i><div><small>03 / Laravel</small><b>Enforce access</b><span>The backend checks permissions before writing the change. Flutter reads the JSON response into models and refreshes the live listing.</span></div></div>
<details open><summary><small>01</small> Keeping copies independent</summary><p>I separated sent, received and live shares into distinct states. A recipient can keep an independent copy while teammates refresh the current version from the API. I also added native Android sharing for sending details through installed apps.</p></details>
<details><summary><small>02</small> Five property types without five copies of the form</summary><p>Flats, independent houses, commercial properties, open plots and projects collect different details. Feature-specific steps handle the differences. Shared input widgets keep the common steps consistent.</p></details>
<details><summary><small>03</small> Keeping the map and list responsive</summary><p>I used lightweight property summaries and cached network images for the listing feed. Google Maps received coordinates and marker data first. Separate loading states let someone browse while a selected property loaded.</p></details>
<details><summary><small>04</small> Handling large files on a slow connection</summary><p>I separated media selection from submission. Image and file pickers feed an upload step with progress and retry states. The backend stores the media, while SharedPreferences holds lightweight local values.</p></details></section>
<section id=release><span class=label>04 / Delivery</span><h2>One codebase. <em>Two stores.</em></h2><div class=lab><div><h3>My part in release</h3><p>I tested the four modules I built and fixed issues from QA. Our team checked signed builds and store listings. Proppin reached both Google Play and the App Store.</p></div><div><h3>What I’d improve</h3><p>I’d start with automated tests for every sharing mode and group role, then add offline access to saved listings and a shared design system for the five property forms.</p></div></div>
<aside style="margin-top:30px"><small>Client feedback</small><blockquote>“He built a clean, easy-to-use real estate app, and the whole deployment went smoothly on both the Play Store and App Store.”</blockquote><b>Syed Naseeruddin Ghori</b>　/　Proppin</aside></section></main>
<footer><a href="/#app-proppin">← All projects</a><a href="#top">↑ Back to top</a><a class="pill primary" href="mailto:faiazzhasan@gmail.com">Work with Faiaz ↗</a></footer>
<dialog aria-label="Proppin screenshot. Click to close."><img alt="Proppin dashboard"></dialog>

` }
export default function Proppin(){
 const ref=useRef(null)
 useEffect(()=>{
 const root=ref.current

const $=s=>root.querySelector(s),scene=$('#scene'),ctrl=$('#controls'),tabs=[...root.querySelectorAll('.tabs button')]
const box=$('dialog')
$('.phone').onclick=()=>{box.querySelector('img').src=$('.phone img').src;box.showModal()}
box.onclick=()=>box.close()
$('#theme').onclick=()=>{
 const el=document.documentElement
 const next=el.dataset.theme==='neon'?'sky':'neon'
 el.dataset.theme=next
 try{localStorage.setItem('theme',next)}catch{}
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',next==='sky'?'#edf6ff':'#100F0D')
 window.dispatchEvent(new CustomEvent('themechange'))
}
let active=0,timer,observer
function btn(label,fn,on=false){const b=document.createElement('button');b.textContent=label;b.className='pill';b.setAttribute('aria-pressed',on);b.onclick=fn;return b}
function choose(sel,items,n,fn){$(sel).replaceChildren(...items.map((x,i)=>btn(x,()=>fn(i),n===i)))}
function start(i){
 observer?.disconnect();clearInterval(timer);active=i;tabs.forEach((b,k)=>b.setAttribute('aria-pressed',i===k));ctrl.replaceChildren()
 if(i===0){
 let price=245,live=true
 function render(){const received=live?price:245
 scene.innerHTML='<h3>Parkside Residence</h3><p>2-bedroom flat / For sale</p><div class=flex id=modes></div><div class=pair><div class=box><small>Owner</small><strong>$'+price+',000</strong>Original</div><div class=box><small>Recipient</small><strong>$'+received+',000</strong>'+(live?'Live listing':'Saved copy')+'</div></div><p aria-live="polite">'+(price===245?'Try changing the owner’s price.':live?'Both prices match after the live listing refreshes.':'The original changed. The copy kept its previous price.')+'</p>'
 choose('#modes',['Share a Copy','Live Share'],+live,k=>{live=!!k;render()})
 ctrl.replaceChildren(btn(price===245?'Change price to $260,000 ↑':'Restore $245,000',()=>{price=price===245?260:245;render()},true))}
 render()}
 if(i===1){
 const roles=['Admin','Editor','Viewer']
 function role(k){scene.innerHTML='<h3>Sales team</h3><p>Clients folder / Parkside Residence</p><div class=flex id=roles></div><div class=box>'+['View listings','Edit listings','Manage members'].map((t,n)=>'<div class=line><b>'+t+'</b><em>'+(n<=2-k?'✓ Allowed':'Restricted')+'</em></div>').join('')+'</div><p>'+['Admins manage the group and its listings.','Editors can update listings but cannot manage membership.','Viewers have read-only access.'][k]+'</p>';choose('#roles',roles,k,role)}role(2)}
 if(i===2){
 let area=1800,place=0
 function step(k){scene.innerHTML='<small>Open plot / '+(k+1)+' of 3</small><progress max=3 value='+(k+1)+'></progress><h3>'+['Land area','Location','Review listing'][k]+'</h3>'+['<div class=box><label>Plot area (sq ft)<input type=number min=1 max=9999999 step=1 required value='+area+'></label><p>For sale / Residential land</p></div>','<p>Choose a sample location.</p><div class=flex id=places></div><div class=box>Owner details saved<br>2 photos attached</div>','<div class=box><strong>'+area.toLocaleString()+' sq ft</strong>'+['Gulshan','Banani'][place]+' / For sale<br>Owner details and 2 photos included</div>'][k]
 if(k===1)choose('#places',['Gulshan','Banani'],place,n=>{place=n;step(1)})
 ctrl.replaceChildren();if(k)ctrl.append(btn('Back',()=>step(k-1)))
 ctrl.append(btn(k===2?'Add to folder':'Continue →',()=>{if(!k){const input=$('input');if(!input.reportValidity())return;area=Number(input.value)}
 if(k===2){scene.innerHTML='<h3>✓ Added to Hot Deals</h3><div class=box>Open plot / '+area.toLocaleString()+' sq ft<br>'+['Gulshan','Banani'][place]+'</div>';ctrl.replaceChildren(btn('Start again',()=>start(2)))}else step(k+1)},true))}step(0)}
 if(i===3){
 const lots=[['Lakeview Flat','Flat',23.7923,90.414,1350],['Banani Heights','Flat',23.7948,90.4035,2200],['Gulshan Avenue','Commercial',23.783,90.416,3330]]
 scene.innerHTML='<h3>Dhaka listings</h3><div class=flex id=filters style="margin-top:16px"></div><div id=route></div><div id=card aria-live=polite></div>'
 function project(lat,lon){const size=256*2**14;return [(lon+180)/360*size,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*size]}
 const mid=project(23.789,90.410),node=$('#route')
 let filter=0
 function draw(){const w=node.clientWidth,h=node.clientHeight,left=Math.round(mid[0]-w/2),top=Math.round(mid[1]-h/2)
 let content=''
 for(let x=Math.floor(left/256);x*256<left+w;x++)for(let y=Math.floor(top/256);y*256<top+h;y++)content+='<img alt="" style="left:'+(256*x-left)+'px;top:'+(256*y-top)+'px" src="https://tile.openstreetmap.org/14/'+x+'/'+y+'.png">'
 node.innerHTML=content+'<span class=credit><a href="https://www.openstreetmap.org/copyright" target=_blank>© OpenStreetMap</a></span>'
 const types=['All','Flat','Commercial'];choose('#filters',types,filter,k=>{filter=k;draw()})
 lots.forEach(([name,type,lat,lon,size],n)=>{if(filter&&type!==types[filter])return
 const pin=btn('',()=>{node.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===pin));$('#card').innerHTML='<b>'+name+'</b><br><span class=sub>'+type+' / '+size.toLocaleString()+' sq ft</span>'})
 const [x,y]=project(lat,lon);pin.className='pin';pin.innerHTML='<span>'+(n+1)+'</span>';pin.setAttribute('aria-label',name);pin.style.left=(x-left)+'px';pin.style.top=(y-top)+'px';node.append(pin)})
 node.querySelector('button').click()}
 observer=new ResizeObserver(draw);observer.observe(node)}
 if(i===4){
 scene.innerHTML='<h3>Property files</h3><p>Parkside Residence / 3 attachments</p><div class=line>Exterior.jpg<em>✓ Uploaded</em></div><div class=line>Floor plan.pdf<em>✓ Uploaded</em></div><div class=line>Walkthrough.mp4<em id=status>Interrupted</em></div><progress value=35 max=100></progress><p id=note>Your draft is saved. Retry the video to finish.</p>'
 const retry=btn('Retry upload',()=>{retry.disabled=true;let n=35;timer=setInterval(()=>{n+=5;$('progress').value=n;$('#status').textContent=n+'%';if(n>=100){clearInterval(timer);$('#status').textContent='✓ Uploaded';$('#note').textContent='All three files are ready. Listing details stayed intact.';retry.remove()}},85)},true);ctrl.append(retry)}
}
tabs.forEach((b,i)=>b.onclick=()=>{start(i);if(innerWidth<=800)$('.demo').scrollIntoView({block:'center'})})
$('#reset').onclick=()=>start(active)
start(0)


 return ()=>{clearInterval(timer);observer?.disconnect()}
 },[])
 return <div ref={ref} id="top" className="proppin" dangerouslySetInnerHTML={content}/>
}
