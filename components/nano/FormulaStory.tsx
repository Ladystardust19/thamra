"use client";

import { useEffect, useRef, useState } from "react";

function loadStory(video: HTMLVideoElement) {
  if (video.hasAttribute("src")) return;
  video.preload = "auto";
  video.src = "/nano-collagen/follicle-720.mp4";
}

function StoryVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const pausedByUser = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!window.IntersectionObserver) {
      video.poster = "/nano-collagen/follicle-cover.webp";
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let nearby = false;
    let visible = false;

    const sync = () => {
      if (document.hidden || !visible) video.pause();
      if (document.hidden || (!nearby && !visible)) return;
      if (!video.hasAttribute("poster")) video.poster = "/nano-collagen/follicle-cover.webp";
      if (reduced.matches || pausedByUser.current) return;
      // Don't compete with the initial page assets for speculative buffering.
      if (visible || document.readyState === "complete") loadStory(video);
      if (visible && video.paused) void video.play().catch(() => {});
    };
    const approach = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
      sync();
    }, { rootMargin: "600px 0px" });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.1;
      sync();
    }, { threshold: 0.1 });
    approach.observe(video);
    observer.observe(video);
    window.addEventListener("load", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      approach.disconnect();
      observer.disconnect();
      window.removeEventListener("load", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    loadStory(video);
    pausedByUser.current = !video.paused;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  }

  return (
    <div className="relative mt-7 aspect-video overflow-hidden rounded-[1.5rem] bg-burgundy">
      <video
        ref={ref}
        aria-label="Nano-Collagen Hair Active Da-1-ის ინგრედიენტები და თმის ფოლიკულები"
        className="h-full w-full"
        muted
        playsInline
        loop
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "ვიდეოს დაპაუზება" : "ვიდეოს დაკვრა"}
        className="absolute inset-0 rounded-[inherit] bg-transparent focus-visible:outline focus-visible:-outline-offset-4 focus-visible:outline-gold"
      />
    </div>
  );
}

export default function FormulaStory() {
  return (
    <section
      id="nano-story"
      aria-labelledby="nano-story-title"
      className="scroll-mt-16 border-t border-gold/40 bg-gradient-to-br from-cream-soft via-paper to-cream-soft px-5 py-16 md:px-8 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16 xl:gap-24">
        <header className="lg:sticky lg:top-24">
          <div aria-hidden className="mb-5 h-px w-16 bg-gold" />
          <h2 id="nano-story-title" className="text-balance font-display text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.18] text-oxblood">
            <span className="mb-3 block text-xl tracking-[0.12em] text-gold-ink">THAMRA-ს</span>
            Nano-Collagen Hair Active Da-1{" "}
            <span className="mt-2 block text-[0.78em] leading-snug">შექმნის მიზანი.</span>
          </h2>
          <StoryVideo />
        </header>

        <div className="mx-auto max-w-2xl space-y-5 font-body text-base leading-[1.85] text-read md:text-[17px] [&_strong]:font-semibold [&_strong]:text-oxblood-dark">
          <h3 className="text-balance font-display text-2xl leading-snug text-oxblood-dark md:text-[2rem]">
            თმის ჯანმრთელობა თმის ძირებიდან იწყება.
          </h3>
          <p>იმისთვის, რომ ჩვენი თმის ღერი ჯანსაღი და სქელი გაიზარდოს, ძირებს ყოველდღე სჭირდება აუცილებელი ნუტრიენტების, ცილების, მინერალების და ვიტამინების მიღება.</p>
          <p>დღეს, რთულია თმის ძირებისთვის ამ ესენციური ნუტრიენტებით მომარაგება, რადგან დღევანდელი საკვები პროდუქტები რომლის მოყვანაც რაოდენობაზე და არა ხარისხზეა ორიენტირებული ნაკლებად შეიცავენ მათ.</p>
          <p>ამას ემატება ისიც, რომ ჩვენ შესაძლებელია ვერ ვახერხებდეთ ყველა ამ ნუტრიენტის საჭირო რაოდენობით ყოველდღიურ მიღებასაც.</p>

          <div className="py-3">
            <p className="border-l-2 border-gold pl-5 font-display text-xl leading-relaxed text-oxblood-dark md:pl-7 md:text-[1.4rem]">
              როდესაც <strong>Nano-Collagen Hair Active Da-1</strong>-ის შექმნაზე ვმუშაობდით, ჩვენი მთავარი მიზანი იყო, თმაზე გვეზრუნა არა ნაწილობრივ, არამედ როგორც ერთიან, ცოცხალ სისტემაზე, რადგან ძლიერი და ლამაზი თმა რამდენიმე ბიოლოგიური პროცესის ჰარმონიული თანხვედრის შედეგია.
            </p>
          </div>

          <p>ჩვენი ფორმულის საფუძველს წარმოადგენს ნანო-კოლაგენის პეპტიდები Da-1 ანუ <strong>1,000 დალტონი</strong>, რომელიც ჩვეულებრივი კოლაგენისგან განსხვავებით იმდენად მცირე ზომის პეპტიდია, რომ დანაკარგის გარეშე აღწევს თავის კანის ღრმა შრეებამდე, აძლიერებს თმის ძირებს და ასტიმულირებს ახალი თმის ზრდას.</p>
          <p>თუმცა, ორგანიზმმა ეს სრულფასოვნად რომ გამოიყენოს, მას ზუსტი გასაღები სჭირდება, რასაც <strong>C ვიტამინი</strong> და <strong>თუთია</strong> უზრუნველყოფენ.</p>
          <p>სანამ ძირები ასე მკვრივდება, <strong>ჰიდროლიზებული კერატინი</strong> და <strong>ბიოტინი</strong> უშუალოდ თმის ღერის სტრუქტურაზე იწყებენ მუშაობას, ავსებენ მის დაზიანებულ უბნებს, აჩერებენ თმის ბოლქვის მსხვრევას და თითოეულ ღერს შესამჩნევ სიმკვრივესა და ბზინვარებას სძენენ.</p>
          <p>ამასთან ერთად, ჯანსაღი თმა ვერ გაიზრდება გამომშრალ და დაჭიმულ თავის კანზე, ამიტომ ფორმულაში გავაერთიანეთ <strong>ჰიალურონის მჟავა</strong> და <strong>ვიტამინი B5</strong>, რომლებიც სკალპს შიგნიდან ღრმად ატენიანებენ და იდეალურ გარემოს ქმნიან ძლიერი თმის ზრდისთვის.</p>
          <p>გარდა ამისა, თმის ცვენის ხშირი მიზეზი ყოველდღიური გადატვირთული ცხოვრების რიტმია. ამიტომ შემადგენლობას დავუმატეთ <strong>L-თეანინი</strong>, რომელიც ამშვიდებს ნერვულ სისტემას, ძილიანობის გარეშე, ადუნებს დაძაბულ სკალპს და ეხმარება სტრესით გამოთიშულ ძირებს გამოცოცხლებაში.</p>
          <p className="border-t border-gold/50 pt-6 font-display text-xl leading-relaxed text-oxblood">
            თამრას Nano-Collagen Hair Active Da-1 არის ყოველდღიური თმის შიგნიდან მკვებავი საკვები დანამატი ქალებისთვის, რომლებიც საკუთარ თმაზე განსაკუთრებულად ზრუნავენ და თმის სიჯანსაღისთვის საუკეთესო ხელშეწყობა სურთ.
          </p>
        </div>
      </div>
    </section>
  );
}
