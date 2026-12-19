"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import { testimonials } from "@/lib/nanoTestimonials";

const circle = "grid h-11 w-11 place-items-center rounded-full border border-oxblood/30 bg-paper text-oxblood hover:bg-oxblood hover:text-white disabled:opacity-30";
export default function Testimonials() {
  const rail = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [story, select] = useState(testimonials[0]);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");
  function move(direction:number) {
    const el = rail.current!;
    el.scrollBy({left:direction*(el.children[1].getBoundingClientRect().left-el.children[0].getBoundingClientRect().left),
      behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  }
  return <section id="testimonials" aria-labelledby="reviews-heading" className="scroll-mt-16 border-y border-gold/60 bg-gradient-to-br from-[#f8ebe7] to-[#f2ded9] px-5 py-14 md:px-8 md:py-20 font-body">
    <div className="mx-auto max-w-6xl">
      <div className="flex items-end justify-between gap-3">
        <h2 id="reviews-heading" className="font-display text-[1.75rem] leading-tight text-oxblood md:text-[2.65rem]">შეფასებები</h2>
        <div className="flex gap-2">
          <button className={circle} aria-label="წინა შეფასება" onClick={()=>move(-1)} disabled={progress<=0}><ArrowLeft size={19}/></button>
          <button className={circle} aria-label="შემდეგი შეფასება" onClick={()=>move(1)} disabled={progress>=0.999}><ArrowRight size={19}/></button>
        </div>
      </div>
      <div ref={rail} onScroll={({currentTarget:e})=>setProgress(e.scrollLeft/Math.max(1,e.scrollWidth-e.clientWidth))}
        className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {testimonials.map((item,i)=><button key={item.name} aria-haspopup="dialog" onClick={()=>{select(item);dialog.current?.showModal()}}
          className="group flex shrink-0 basis-[88%] snap-start flex-col rounded-[1.6rem] border border-oxblood/10 bg-paper p-6 text-left text-oxblood transition-colors hover:border-oxblood/50 focus-visible:outline-offset-[-4px] sm:basis-[calc(50%-8px)] lg:basis-[calc((100%-32px)/3)] lg:p-8">
          <span className="flex w-full items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-oxblood font-display text-2xl text-cream">{item.name[0]}</span>
            <span><span className="block text-lg font-medium">{item.name}</span><span className="text-sm text-read">თამრას მომხმარებელი</span></span>
            <span aria-hidden className="ml-auto font-display italic text-gold-ink">{String(i+1).padStart(2,"0")}</span>
          </span>
          <span className="my-7 block font-display text-[1.22rem] leading-[1.6] text-oxblood-dark">„{item.highlight}“</span>
          <span className="mt-auto flex w-full items-center justify-between border-t border-oxblood/15 pt-4 text-sm font-medium">სრულად წაკითხვა <ArrowRight size={18} className="motion-safe:transition-transform group-hover:translate-x-1"/></span>
        </button>)}
      </div>
      <div aria-hidden className="mt-6 h-0.5 bg-oxblood/10"><div className="h-full w-[15%] bg-gold" style={{marginLeft:Math.min(1,Math.max(0,progress))*85+"%"}}/></div>
      <dialog ref={dialog} aria-labelledby="story-name" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
        className="m-auto w-[calc(100%-2rem)] max-w-xl max-h-[82dvh] overflow-y-auto overscroll-contain rounded-3xl bg-paper p-0 text-ink backdrop:bg-black/50">
        <article className="px-6 pb-8 md:px-9">
          <header className="sticky top-0 flex items-center justify-between border-b border-hairline bg-paper py-5">
            <div><h3 id="story-name" className="font-display text-2xl text-oxblood">{story.name}</h3><p className="text-sm text-read">თამრას მომხმარებელი</p></div>
            <button aria-label="დახურვა" className={circle} onClick={()=>dialog.current?.close()}><X size={19}/></button>
          </header>
          <blockquote className="whitespace-pre-line pt-5 text-base leading-[1.85]">{story.before}<mark className="bg-[#f5e3cc] text-oxblood-dark">{story.highlight}</mark>{story.after}</blockquote>
        </article>
      </dialog>
      <details className="group mt-9 rounded-3xl border border-gold/50 bg-paper px-6 text-oxblood md:px-9">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 leading-relaxed [&::-webkit-details-marker]:hidden">
          თუ ხარ თამრას მომხმარებელი, შეგიძლია აქ გამოგვიგზავნო შენი შეფასებაც და შემდეგ გამოვაქვეყნებთ.
          <Plus className="shrink-0 text-oxblood group-open:rotate-45"/>
        </summary>
        {status==="sent"?<p role="status" className="pb-7">შეფასება გაიგზავნა.</p>:<form className="grid gap-5 pb-8" onSubmit={async e=>{
          e.preventDefault();
          if(status==="sending")return;
          const data=new FormData(e.currentTarget);
          setStatus("sending");
          try{
            const r=await fetch("/api/nano-review",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(data))});
            setStatus(r.ok?"sent":"error");
          }catch{setStatus("error")}
        }}>
          <label>სახელი<input name="name" autoComplete="given-name" required maxLength={60} pattern=".*\S.*" className="mt-2 block w-full rounded-xl bg-paper p-3 text-ink"/></label>
          <label>შენი შეფასება<textarea name="review" required rows={5} maxLength={4000} className="mt-2 block w-full rounded-xl bg-paper p-3 text-ink"/></label>
          <input hidden name="website" autoComplete="off"/>
          {status==="error"&&<p role="alert">შეფასება ვერ გაიგზავნა. სცადე ხელახლა.</p>}
          <button disabled={status==="sending"} className="min-h-12 rounded-full bg-oxblood px-8 font-medium text-paper disabled:opacity-60 sm:justify-self-start">{status==="sending"?"იგზავნება…":"გაგზავნა"}</button>
        </form>}
      </details>
    </div>
  </section>
}
