"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Preset, presetRange } from "@/lib/adminData";
import DateFilter from "@/components/admin/DateFilter";
import QuizTab from "@/components/admin/QuizTab";
import ResultTab from "@/components/admin/ResultTab";
import LeadsTab from "@/components/admin/LeadsTab";
import { ChatInbox } from "@/components/nano/ProductChat";
import NanoContactsTab from "@/components/admin/NanoContactsTab";
import OrdersTab from "@/components/admin/OrdersTab";
import NanoVisitsTab from "@/components/admin/NanoVisitsTab";
import QuizRecommendations from "@/components/admin/QuizRecommendations";
import SalesFunnelTab from "@/components/admin/SalesFunnelTab";
import HairConsultationsTab from "@/components/admin/HairConsultationsTab";

const ADMIN_EMAIL = "nino.jakeli270@gmail.com";

type Tab = "sales-funnel" | "quiz" | "result" | "leads" | "orders" | "chat" | "nano-contacts" | "nano-visits" | "quiz-recommendations" | "hair-consultations";

const TABS: { key: Tab; label: string }[] = [
  { key: "sales-funnel", label: "გაყიდვების ეტაპები" },
  { key: "quiz", label: "ქვიზი" },
  { key: "result", label: "შედეგის გვერდი" },
  { key: "quiz-recommendations", label: "6 პროფილის შედეგები" },
  { key: "leads", label: "ლიდები" },
  { key: "nano-visits", label: "ნანო კოლაგენის ვიზიტები" },
  { key: "nano-contacts", label: "ფასდაკლების აქტივაციები" },
  { key: "chat", label: "ჩატი" },
  { key: "orders", label: "შეკვეთები" },
  { key: "hair-consultations", label: "ვიდეო კონსულტაციები" },
];

export default function AdminPage() {
  const router = useRouter();
  const [booting, setBooting] = useState(true);
  const [denied, setDenied] = useState(false);

  const [tab, setTab] = useState<Tab>("quiz");
  const [preset, setPreset] = useState<Preset>("today");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");

  // Recomputed only when the filter changes (freezes "now" until then).
  const range = useMemo(
    () => presetRange(preset, customFrom, customTo),
    [preset, customFrom, customTo],
  );

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("tab");
    const initialTab = TABS.find(t => t.key === requested)?.key;
    if (initialTab) setTab(initialTab);
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.replace("/cabinet/login?next=" + encodeURIComponent(initialTab ? "/admin?tab=" + initialTab : "/admin"));
        return;
      }
      if (data.user.email !== ADMIN_EMAIL) {
        setDenied(true);
        setBooting(false);
        return;
      }
      setBooting(false);
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (booting) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-oxblood/30 border-t-oxblood rounded-full animate-spin" />
      </div>
    );
  }

  if (denied) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <p className="font-body text-[15px] text-muted">წვდომა აკრძალულია.</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-cream pt-24 pb-20 px-6 sm:px-12">
      <div className="max-w-[1100px] mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-[36px] italic text-oxblood">Admin</h1>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1 border-b border-gold/25 mb-6">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`font-body text-[14px] uppercase tracking-[0.1em] px-4 py-2.5 border-b-2 -mb-px transition-colors ${
                tab === t.key
                  ? "border-oxblood text-oxblood"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Date filter — analytics tabs only */}
        {tab !== "leads" && tab !== "chat" && tab !== "nano-contacts" && tab !== "hair-consultations" && (
          <div className="mb-8">
            <DateFilter
              preset={preset}
              customFrom={customFrom}
              customTo={customTo}
              onChange={(n) => {
                setPreset(n.preset);
                setCustomFrom(n.customFrom);
                setCustomTo(n.customTo);
              }}
            />
          </div>
        )}

        {tab === "sales-funnel" && <SalesFunnelTab range={range} />}
        {tab === "quiz" && <QuizTab range={range} />}
        {tab === "result" && <ResultTab range={range} />}
        {tab === "quiz-recommendations" && <QuizRecommendations range={range} />}
        {tab === "leads" && <LeadsTab />}
        {tab === "chat" && <ChatInbox />}
        {tab === "nano-contacts" && <NanoContactsTab />}
        {tab === "orders" && <OrdersTab range={range} />}
        {tab === "hair-consultations" && <HairConsultationsTab />}
        {tab === "nano-visits" && <NanoVisitsTab range={range} />}
      </div>
    </main>
  );
}
