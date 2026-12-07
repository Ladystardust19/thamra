"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./ConsultationQuiz.module.css";
import { supabase } from "@/lib/supabase";
import { captureAttribution, getAttribution, getSessionId, track } from "@/lib/analytics";
import { questions } from "./consultationQuestions";

const button = "min-h-12 rounded-full bg-[#243c33] px-6 py-3 text-white hover:bg-[#365447] disabled:opacity-50";
const field = "mt-1 w-full rounded-2xl border border-[#405d4e]/25 bg-white/55 p-3 text-ink";
const channels = ["WhatsApp", "Viber", "Google Meet", "Zoom"];

export default function ConsultationQuiz() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState<number[][]>(() => questions.map(() => []));
  const [format, setFormat] = useState("WhatsApp");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const submitting = useRef(false);
  const q = questions[step];
  const result = step === questions.length;
  const venice = answers[0].includes(3);
  const mixed = answers[0].includes(0) && answers[0].includes(2);
  const monthly = !mixed && (answers[1].includes(4) ||
    (answers[0].length === 1 && answers[0].includes(2) && !answers[1].includes(2)) ||
    answers[2].includes(3) || (answers[3].includes(0) && answers[4].includes(2)) || answers[6].includes(2));
  const course = venice ? "VENICE HAIR ELIXIR" : "Nano Collagen Hair Active Da-1 — " +
    (monthly ? "ერთი თვის კურსი" : "3 თვის სრული კურსი");

  function move(next: number) {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function choose(i: number) {
    setAnswers((all) => all.map((values, n) => {
      if (n !== step) return values;
      if (!q.multi) return [i];
      if (values.includes(i)) return values.filter((v) => v !== i);
      const none = q.options.length - 1;
      return i === none ? [i] : [...values.filter((v) => v !== none), i];
    }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").replace(/[\s()-]/g, "").replace(/^\+995/, "");
    if (!name || !/^5\d{8}$/.test(phone)) {
      setError("შეიყვანე სახელი და საქართველოს მობილურის ნომერი.");
      return;
    }
    submitting.current = true;
    setBusy(true);
    setError("");
    try {
      const details = Object.fromEntries(questions.map((question, i) => [
        question.title, answers[i].map((value) => question.options[value]).join(" · "),
      ]));
      const { error: saveError } = await supabase.from("quiz_leads").insert({
        name, phone: "+995" + phone, email: String(form.get("email") || "") || null,
        answers: {
          "რეკომენდებული პროგრამა": course,
          "სასურველი დღე": new Intl.DateTimeFormat("ka-GE", {
            dateStyle: "full", timeZone: "Asia/Tbilisi",
          }).format(Date.now() + Number(form.get("day")) * 86_400_000),
          "სასურველი საათები": form.get("time"),
          "ზარის ფორმატი": format + " · " + form.get("mode"),
          "დაკავშირების პრიორიტეტი": answers[6][0] < 2 ? "მაღალი" : "სტანდარტული",
          ...details,
        },
        attribution: getAttribution(), session_id: getSessionId(),
        submitted_at: new Date().toISOString(),
      });
      if (saveError) throw saveError;
      move(questions.length + 1);
      track({ event_type: "lead_submit", screen: "gate", attribution: getAttribution() });
    } catch {
      setError("მოთხოვნა ვერ გაიგზავნა. სცადე ხელახლა.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return (
    <main className={styles.stage + " font-body"}>
      <div className={styles.layout}>
        <div className={styles.visual} aria-hidden="true">
          <Image src="/nano-collagen/hero-berry-drink.webp" alt="" fill priority sizes="(min-width: 900px) 40vw, 100vw" className="object-cover" />
          <span className={styles.wordmark}>THAMRA</span>
        </div>
      <section className={styles.panel} aria-labelledby="consult-quiz-heading">
        {step >= 0 && step <= questions.length && (
          <button type="button" onClick={() => move(step - 1)} className="mb-5 min-h-11 text-[#28473b] underline underline-offset-4">უკან</button>
        )}
        {q && (
          <div className="mb-5">
            <label htmlFor="quiz-progress" className="text-sm text-read">კითხვა {step + 1} / {questions.length}</label>
            <progress id="quiz-progress" value={step + 1} max={questions.length} className="mt-2 block h-2 w-full accent-[#28473b]" />
          </div>
        )}
        <h1 id="consult-quiz-heading" ref={heading} tabIndex={-1} className="font-display text-[clamp(1.65rem,3vw,3rem)] leading-[1.24] text-[#20382e]">
          {q?.title ?? (step < 0 ? "გაიგე, რატომ გითხელდება თმა და რა სჭირდება აღსადგენად" :
            result ? "შენი რეკომენდებული პროგრამა" : "შენი მოთხოვნა მივიღეთ")}
        </h1>
        {step < 0 && <>
          <p className="my-6 leading-relaxed text-read">უპასუხე 7 მოკლე კითხვას, გაეცანი შენს პასუხებზე მორგებულ რეკომენდაციას და მოითხოვე უფასო ვიდეო კონსულტაცია THAMRA-ს ექსპერტთან.</p>
          <button className={button} onClick={() => { captureAttribution(); move(0); }}>დაიწყე ქვიზი</button>
        </>}
        {q && <fieldset className="mt-5" aria-labelledby="consult-quiz-heading">
          <p className="mb-3 text-sm text-read">{q.multi ? "შეგიძლია აირჩიო რამდენიმე პასუხი" : "აირჩიე ერთი პასუხი"}</p>
          <div className="grid gap-3">
            {q.options.map((option, i) => (
              <label key={option} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border border-[#405d4e]/25 px-4 py-3 leading-relaxed has-[:checked]:border-[#405d4e] has-[:checked]:bg-[#e2ecdf] hover:bg-white/70">
                <input name="quiz-answer" type={q.multi ? "checkbox" : "radio"} checked={answers[step].includes(i)} onChange={() => choose(i)} className="size-4 shrink-0 accent-[#28473b]" />
                {option}
              </label>
            ))}
          </div>
          <button className={button + " mt-6 w-full"} disabled={!answers[step].length} onClick={() => move(step + 1)}>
            {step === questions.length - 1 ? "ნახე რეკომენდაცია" : "გაგრძელება"}
          </button>
        </fieldset>}
        {result && <>
          <p className="mt-4 text-lg font-semibold">{course}</p>
          <p className="mt-3 leading-relaxed text-read">
            {venice ? "შენს პასუხებში მენოპაუზა ან პერიმენოპაუზა მონიშნე." :
              mixed ? "შენს პასუხებში გამოჩნდა როგორც ყოველდღიური სტრესი, ისე შეღებვა ან თერმული დამუშავება." :
              answers[0].includes(0) ? "ყოველდღიური სტრესი მონიშნე. კონსულტაციაზე შეგიძლია ძილის რეჟიმსა და თმის ცვლილებებზეც ისაუბრო." :
              answers[0].includes(1) ? "ბოლო თვეებში წონის ცვლილება ან მკაცრი დიეტა მონიშნე. ექსპერტს უთხარი, როდის შენიშნე თმის ცვლილება." :
              answers[0].includes(2) ? "შეღებვა ან თერმული დამუშავება მონიშნე. კონსულტაციაზე განიხილე თმის ღერის მოვლა და მტვრევადობა." :
              answers[0].includes(4) ? "აშკარა მიზეზი არ მონიშნე. ექსპერტთან შეგიძლია განიხილო, როდის დაიწყო ცვლილება და რას ამჩნევ ახლა." :
              monthly ? "შენი პასუხები მოკლე საწყისი კურსის განხილვის საფუძველს გვაძლევს." :
              "შენი პასუხების მიხედვით შეგიძლია ექსპერტთან სრული კურსი განიხილო."}
            {" "}უფასო 15-წუთიან კონსულტაციაზე ერთად განვიხილავთ შენს პასუხებს და შეარჩევ მოვლის შემდეგ ნაბიჯს.
          </p>
          {(answers[3].includes(0) || answers[3].includes(1)) && (
            <p className="mt-3 leading-relaxed text-read">კონსულტანტს მოუყევი, რა საშუალებები სცადე და რამდენ ხანს იყენებდი. ეს დაგეხმარება შემდეგი ნაბიჯის შერჩევაში.</p>
          )}
          <form onSubmit={submit} className="mt-6 grid gap-4 border-t border-[#405d4e]/25 pt-6">
            <label>სახელი და გვარი<input className={field} name="name" autoComplete="name" maxLength={100} required /></label>
            <label>მობილურის ნომერი<input className={field} type="tel" name="phone" autoComplete="tel" placeholder="+995 5XX XX XX XX" required /></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label>სასურველი დღე<select className={field} name="day"><option value="0">დღეს</option><option value="1">ხვალ</option></select></label>
              <label>სასურველი საათები<select className={field} name="time">{["11:00–14:00", "14:00–18:00", "18:00–21:00"].map((time) => <option key={time}>{time}</option>)}</select></label>
              <label>დაკავშირების არხი<select className={field} value={format} onChange={(event) => setFormat(event.target.value)}>{channels.map((channel) => <option key={channel}>{channel}</option>)}</select></label>
              <label>ზარის ტიპი<select className={field} name="mode"><option>ვიდეო ზარი</option>{(format === "WhatsApp" || format === "Viber") && <option>ხმოვანი ზარი</option>}</select></label>
            </div>
            {(format === "Google Meet" || format === "Zoom") && <label>ელფოსტა შეხვედრის ბმულისთვის<input className={field} type="email" name="email" autoComplete="email" /></label>}
            <label className="flex items-start gap-3 text-sm leading-relaxed"><input required type="checkbox" className="mt-1 accent-[#28473b]" /><span>ვეთანხმები, რომ THAMRA დამიკავშირდეს კონსულტაციის დასადასტურებლად. <Link href="/privacy" className="text-[#28473b] underline">კონფიდენციალურობის პოლიტიკა</Link></span></label>
            {error && <p role="alert" className="text-sm text-[#28473b]">{error}</p>}
            <button disabled={busy} className={button}>{busy ? "იგზავნება…" : "მოითხოვე უფასო კონსულტაცია"}</button>
          </form>
        </>}
        {step > questions.length && <p className="mt-4 leading-relaxed text-read">THAMRA-ს კონსულტანტი დაგიკავშირდება მითითებულ ნომერზე ზუსტი დროის შესათანხმებლად.</p>}
      </section>
      </div>
    </main>
  );
}
