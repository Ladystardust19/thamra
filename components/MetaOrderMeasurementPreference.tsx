"use client";

import { useEffect, useState } from "react";

export default function MetaOrderMeasurementPreference() {
  const [available, setAvailable] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/meta-order-consent", {cache:"no-store"}).then(r => r.json()).then(data => {
      setAvailable(data.available === true || data.enabled === true);
      setEnabled(data.enabled === true);
    }).catch(() => {});
  }, []);

  async function choose(next: boolean) {
    setBusy(true);
    setError(false);
    try {
      const response = await fetch("/api/meta-order-consent", {
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({enabled:next})
      });
      if (!response.ok) throw new Error("preference failed");
      const result = await response.json();
      setEnabled(result.enabled === true);
    } catch {
      setError(true);
    } finally { setBusy(false); }
  }

  if (!available) return null;
  return <div className="my-4 rounded border border-[#C9A96E]/50 bg-[#FDFBF8] p-4">
    <p className="mb-2 font-semibold">რეკლამის შედეგების გაზომვა (არასავალდებულო)</p>
    <p className="mb-3 text-sm">შენი თანხმობით, Meta-ს გადავცემთ შეკვეთის მიღების ფაქტს, რეკლამისა და ბრაუზერის იდენტიფიკატორებს რეკლამის გაზომვისა და გაუმჯობესებისთვის. არ ვაზიარებთ სახელს, საკონტაქტო ინფორმაციას, შეკვეთის შინაარსს ან კითხვარის პასუხებს. ეს არჩევანი შეკვეთის გაფორმებისთვის აუცილებელი არ არის.</p>
    <button type="button" aria-pressed={enabled} disabled={busy} onClick={()=>choose(!enabled)}
      className="rounded border border-[#8B2F3A] px-4 py-2 text-sm text-[#8B2F3A]">
      {enabled ? "თანხმობის გაუქმება" : "ვაძლევ თანხმობას"}
    </button>
    <p role="status" className="mt-2 text-sm">{error ? "პარამეტრი ვერ შეინახა. სცადე თავიდან." : enabled ? "თანხმობა აქტიურია." : "თანხმობა არ არის გაცემული."}</p>
  </div>;
}
