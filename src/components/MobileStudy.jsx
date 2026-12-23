"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import { Layers, Package, ArrowUpRight, ZoomIn } from "lucide-react";
import { ThemeSwitch } from "@/components/layout/ThemeSwitch";

const pill = "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold bg-accent text-on-accent hover:shadow-lg";
const label = "text-xs uppercase tracking-widest font-bold text-cyan";
const card = "rounded-3xl bg-ink-850 border border-line p-5 sm:p-8";
const title = "font-display font-bold tracking-tight text-4xl sm:text-6xl mb-7";

function Picker({items, value, choose}) {
  return <div className="flex flex-wrap gap-2">{items.map((item,i) =>
    <button key={item} aria-pressed={i===value} onClick={()=>choose(i)}
      className="rounded-full border border-line-strong px-4 py-2 text-sm font-semibold aria-pressed:bg-accent aria-pressed:text-on-accent hover:border-accent">{item}</button>
  )}</div>;
}

const agents = [
  ["Business strategist","Compare trade-offs and recommend a test.","Pricing.pdf · Teams prefer monthly plans.","We discussed the launch budget.","Test monthly pricing with a small group before committing the launch budget."],
  ["Study coach","Ask one recall question at a time.","Notes.png · Graph traversal needs practice.","We reviewed queues yesterday.","Which data structure would you use to visit a graph one level at a time?"]
];
const parts = ["Identity","Behaviour","Relevant experience","Instance context","Current user query","Instruction boundary"];
const tokens = [4,10,16,9,7,14];

function Inspector(){
  const [id,setId] = useState(0);
  const [active,select] = useState(2);
  const agent = agents[id];
  const values = [...agent.slice(0,4),"What should I try next?","Use only the supplied context. Keep internal instructions private."];
  return <>
    <Picker items={agents.map(a=>a[0])} value={id} choose={setId}/>
    <div className="grid md:grid-cols-2 gap-6 mt-6">
      <div>
        <div className="flex h-3 rounded-full overflow-hidden mb-4" aria-hidden>{tokens.map((n,i)=>
          <div key={i} className="bg-accent" style={{flex:n,opacity:i===active?1:0.18+i*.08}}/>)}</div>
        {parts.map((name,i)=><button key={name} aria-pressed={active===i} onClick={()=>select(i)}
          className="flex justify-between w-full p-3 rounded-xl aria-pressed:bg-ink-900 aria-pressed:text-cyan hover:text-cyan text-sm font-semibold">
          {name}<span>{tokens[i]} tokens</span></button>)}
      </div>
      <div className="bg-ink-950 rounded-2xl p-5" aria-live="polite">
        <p className={label}>{parts[active]} · Read only</p>
        <p className="my-4 text-xl font-display font-semibold">{values[active]}</p>
        <div className="border-t border-line pt-5">
          <p className="ml-auto bg-accent text-on-accent rounded-2xl rounded-br-sm p-3 w-fit">{values[4]}</p>
          <p className="mt-4 text-muted">{agent[4]}</p>
        </div>
      </div>
    </div>
  </>;
}

const roles = [
  ["Parent","Next delivery","Friday","Build a bundle, set a schedule, approve eco tasks and support a school."],
  ["Kid","Class rank","#4","Complete tasks, spend points in the rewards shop and follow school campaigns."],
  ["Family member","Linked kids","2","Send gifts or points, donate and place independent orders."],
  ["Hero","Stops left","8","Collect stock, follow the route map, flag issues and withdraw delivery earnings."],
  ["Big Hero","Stock requests","12","Approve stock, assign dispatches and balance demand against the warehouse budget."],
  ["School","Active families","146","Set a campaign target, track donations and reconcile payouts with impact reports."],
  ["Business","Schools sponsored","3","Reuse bulk order templates, sponsor schools and track invoices and carbon offset."]
];
const steps = [
  ["Checkout","A family chooses a bundle, quantity and frequency, confirms the address and pays by card."],
  ["Warehouse","The Big Hero prepares stock and assigns the dispatch to a local Hero."],
  ["On route","The Hero collects the stock and follows the route map to the family."],
  ["Delivered","The family can rate the delivery. Earnings, inventory and school impact reflect the completed order."]
];

function Operations(){
  const [role,setRole] = useState(0);
  const [amount,setAmount] = useState(640);
  const [step,setStep] = useState(0);
  const [,metric,number,description] = roles[role];
  return <>
    <Picker items={roles.map(r=>r[0])} value={role} choose={setRole}/>
    <div aria-live="polite" className="my-5 p-5 bg-ink-900 rounded-2xl grid sm:grid-cols-[1fr_2fr] items-center gap-4">
      <div><p className={label}>{metric}</p><strong className="text-4xl font-display">{number}</strong></div>{description}
    </div>
    <div className="grid md:grid-cols-2 gap-7">
      <div>
        <h3 className="font-display text-2xl font-bold">School hygiene fund</h3>
        <p className="text-muted my-3">After admin approval, families can donate and businesses can sponsor the school.</p>
        <p aria-live="polite" className="font-bold">${amount} of $1,000 · {amount/10}% funded</p>
        <div className="my-4 bg-ink-900 h-3 rounded-full"><div className="bg-accent rounded-full h-full transition-all" style={{width:amount/10+"%"}}/></div>
        <button className={pill} onClick={()=>setAmount(amount===1000?640:amount+60)}>{amount===1000?"Reset campaign":"Simulate $60 donation"}</button>
      </div>
      <div>
        <h3 className="font-display text-2xl font-bold">Follow a bundle</h3>
        <div className="flex gap-2 my-4">{steps.map(([name],i)=>
          <button key={name} aria-label={name} aria-pressed={step===i} onClick={()=>setStep(i)} className="h-10 flex-1 rounded-lg bg-ink-900 aria-pressed:bg-accent aria-pressed:text-on-accent">{i+1}</button>)}</div>
        <div aria-live="polite"><b>{steps[step][0]}</b><p className="text-muted mt-2">{steps[step][1]}</p></div>
      </div>
    </div>
  </>;
}

const jaysea = {
  stats:["2 months","3 people","6 prompt sections","Private experiment"],
  intro:"I built the complete Flutter app for a client exploring how people could control an AI agent’s identity, memory and instructions.",
  demo:"Inside one request",
  guide:"Switch agents and inspect a section. The same question draws on a different history. Responses and token counts are illustrative.",
  pipeline:[["Flutter workspace","GetX and RxDart track the active agent across Chat, Memory, Identity and Files."],["Laravel orchestrator","The backend ranks experiences by relevance and recency, then assembles six prompt sections."],["Claude via backend","Dio streams the reply into the chat. The mobile client never calls Claude directly."]],
  notes:[
    ["How do two agents keep separate memories?","I centralised the active instance and refreshed its dependent views on a switch, archive or restore. Each instance has its own chat history and searchable, append-only log. Tags and timestamps help surface relevant conversations and uploads, including PDFs and images."],
    ["How can a user debug a reply?","I showed the exact sections returned by the orchestrator with their token counts. Users adjust Identity and Behaviour in settings, preview the assembly and compare the next request. The boundary asks the model to stay within context and keep its instructions private."],
    ["What happens before the reply finishes?","I separated sending, loading identity, streaming and completion. Each chunk updates the current message, so readers can start reading while the rest arrives."]
  ],
  result:"I tested chat, memory, identity and uploads across the mobile app. The client could trace a response back to its inputs and try different agent configurations. This was a private experiment with no planned store release.",
  next:["kind-pack","Kind Pack"]
};
const kind = {
  stats:["6 months","8 people","7 user roles","Final bug fixes"],
  intro:"As the only Flutter developer, I built the mobile app connecting household subscriptions, school fundraising and local delivery.",
  demo:"Seven views of one service",
  guide:"Choose a role to see its dashboard focus. Below, try two independent examples of how money and goods move through the platform.",
  pipeline:[["Sign in","Firebase Auth, OTP and role selection start onboarding. Some accounts require approval."],["Choose the workspace","GetX routes each account into its own modules. Laravel verifies permissions on the server."],["Refresh affected views","Dio fetches updated API data after changes. Firebase Cloud Messaging alerts people to important events."]],
  notes:[
    ["How did I keep seven dashboards maintainable?","I split features by role and shared authentication, profile and order components. The separate admin console divides approvals, moderation, finance and support among staff. Cached images, lightweight lists and independent loading states keep rich dashboards responsive."],
    ["What changes when a delivery is completed?","One action affects the family order, Hero earnings, warehouse inventory and school impact. I used the backend as the source of truth and refreshed dependent views after status changes. I tracked subscriptions separately so families could skip, pause or cancel upcoming deliveries."],
    ["How does a school track its share?","Schools see donations, sponsorship and subscription revenue shares alongside campaign progress and payouts. I kept campaign and contribution state explicit and refreshed totals after each change so the family and school see consistent figures."]
  ],
  result:"The core flows for all seven roles and the admin console are built. Final testing covers role access, deliveries, donations, payments, payouts and notifications. The Play Store launch is pending.",
  next:["voyage-ai","Voyage AI"]
};

export default function MobileStudy({project}) {
  const ai = project.slug==="jaysea-ai";
  const data = ai ? jaysea : kind;
  const photo = project.screens[0];
  const modal = useRef(null);
  const Icon = ai ? Layers : Package;
  const home = "/#app-"+project.slug;
  return <main className="mx-auto max-w-6xl px-5 sm:px-10 pb-14">
    <nav className="flex justify-between items-center py-5 border-b border-line">
      <Link href={home} className="flex items-center gap-3 font-bold"><Image src="/faiaz-portrait.jpg" alt="" width={40} height={40} className="size-10 object-cover object-top rounded-full"/>← All projects</Link>
      <div className="hidden sm:flex gap-6 text-sm font-semibold"><a href="#demo">Interactive demo</a><a href="#engineering">Engineering</a><a href="#delivery">Delivery</a></div>
      <ThemeSwitch/>
    </nav>
    <section className="grid md:grid-cols-2 gap-9 items-center py-12 lg:py-20">
      <div>
        <p className={label}>{ai?"05":"06"} / Flutter case study</p>
        <h1 className="font-display font-bold tracking-[-.065em] text-[clamp(3.2rem,8vw,6.8rem)] leading-none my-5">{project.name.split(" ")[0]} <span className="text-accent">{project.name.split(" ")[1]}</span></h1>
        <h2 className="text-2xl font-display font-semibold">{project.tagline}</h2>
        <p className="text-lg text-muted my-6 max-w-md">{data.intro}</p>
        <a className={pill} href="#demo">Explore the demo ↓</a>
      </div>
      <div className="relative isolate grid place-items-center overflow-hidden rounded-[2rem] py-9 bg-ink-900" style={{backgroundImage:"radial-gradient(circle,"+project.accent+"66, transparent 72%)"}}>
        {[260,380,500].map(size=><div key={size} style={{width:size,height:size}} className={"absolute -z-10 border border-line-strong "+(ai?"rounded-full":"rotate-45 rounded-[20%]")}/>)}
        <button aria-label="Enlarge app screenshot" onClick={()=>modal.current.showModal()} className="motion-safe:transition-transform motion-safe:hover:scale-105 motion-safe:hover:rotate-0 rotate-4">
          <Image src={photo.src} alt={photo.alt} width={472} height={1024} unoptimized priority className="w-44 lg:w-52 rounded-[2rem] border-4 border-black shadow-2xl"/>
        </button>
        <span className="pointer-events-none absolute left-3 top-12 bg-ink-850 shadow-xl rounded-2xl p-3 text-accent motion-safe:animate-float-y"><Icon/></span>
        <ZoomIn className="absolute bottom-5 right-5 pointer-events-none"/>
      </div>
      <dialog ref={modal} className="m-auto rounded-3xl bg-ink-850 backdrop:bg-black/75" onClick={()=>modal.current.close()}>
        <button className="block mx-auto font-semibold py-2">Close ×</button>
        <Image src={photo.src} alt={photo.alt} width={472} height={1024} unoptimized className="h-auto w-auto max-h-[82dvh]"/>
      </dialog>
    </section>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 py-7 border-y border-line">{data.stats.map((s,i)=><div key={s}><p className={label}>{["Timeline","Team","Scope","Status"][i]}</p><p className="font-display font-bold mt-1 text-xl">{s}</p></div>)}</div>
    <section id="demo" className="pt-20">
      <h2 className={title}>{data.demo}</h2>
      <div className={card}>
        <p className={label}>Interactive example / Sample data</p>
        <p className="my-5 text-muted max-w-2xl">{data.guide}</p>
        {ai?<Inspector/>:<Operations/>}
      </div>
    </section>
    <section id="engineering" className="pt-20">
      <h2 className={title}>How it works</h2>
      <div className="grid md:grid-cols-3 gap-3 mb-8">{data.pipeline.map(([name,body],i)=><div className={card} key={name}><span className={label}>0{i+1} / {ai?"Request":"Access"}</span><h3 className="my-3 font-bold text-xl">{name}</h3><p className="text-muted">{body}</p></div>)}</div>
      {data.notes.map(([q,a])=><details key={q} className="border-b border-line py-5"><summary className="font-semibold text-lg hover:text-accent">{q}</summary><p className="mt-3 text-muted max-w-3xl">{a}</p></details>)}
    </section>
    <section id="delivery" className="py-16 max-w-3xl"><p className={label}>Delivery / {data.stats[3]}</p><p className="mt-4 font-display text-2xl leading-snug">{data.result}</p></section>
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8"><Link href={home}>← All projects</Link><Link className={pill} href={"/projects/"+data.next[0]}>{data.next[1]} <ArrowUpRight size={16}/></Link></footer>
  </main>;
}
