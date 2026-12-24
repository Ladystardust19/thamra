"use client";
import { useEffect, useRef, useState } from "react";
import NanoLanding from "@/components/nano/NanoLanding";

export default function QuizProductJourney({source,prices}: {source:string;prices:Record<string,number|null>}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const product = useRef<HTMLDivElement>(null);
  const [height,setHeight] = useState<number|null>(null);
  const [showProduct,setShowProduct] = useState(false);
  const [entered,setEntered] = useState(false);
  useEffect(() => {
    function receive(event:MessageEvent) {
      if(event.origin !== location.origin || event.source !== frame.current?.contentWindow) return;
      const data = event.data;
      if(data?.type === "thamra-quiz-results" && Number.isFinite(data.height) && data.height > 0 && data.height < 100000) {
        setHeight(Math.ceil(data.height)); setShowProduct(true);
      } else if(data?.type === "thamra-quiz-reset") {
        setHeight(null); setShowProduct(false); setEntered(false);
      } else if(data?.type === "thamra-product-scroll") {
        product.current?.scrollIntoView({block:"start",behavior:"smooth"});
      } else if(data?.type === "thamra-product-ready") {
        setEntered(true);
      }
    }
    window.addEventListener("message",receive);
    return () => window.removeEventListener("message",receive);
  },[]);
  useEffect(() => {
    if(!showProduct || entered || !product.current) return;
    const enter = () => frame.current?.contentWindow?.postMessage({type:"thamra-product-enter"},location.origin);
    if(!window.IntersectionObserver) { enter(); return; }
    const observer = new IntersectionObserver(entries => {
      if(entries.some(entry => entry.isIntersecting)) { enter(); observer.disconnect(); }
    },{threshold:0});
    observer.observe(product.current);
    return () => observer.disconnect();
  },[showProduct,entered]);
  return <>
    <iframe ref={frame} src={source} title="THAMRA · თმის მდგომარეობის შეფასება"
      className="block w-full border-0" style={{height:height === null ? "100dvh" : height}} />
    {showProduct && <div ref={product} id="quiz-inline-product" className="min-h-[100dvh] scroll-mt-4">
      {entered ? <NanoLanding prices={prices} /> : <div className="min-h-[100dvh] bg-cream" aria-label="NANO COLLAGEN HAIR ACTIVE DA-1" />}
    </div>}
  </>;
}
