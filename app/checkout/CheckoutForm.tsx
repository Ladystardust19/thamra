"use client";

import { useEffect, useState } from "react";
import { readCampaign, campaignRun } from "@/lib/campaignAttribution";
import { trackNanoSale } from "@/lib/salesTracking";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { peekSessionId } from "@/lib/analytics";
import { readRecommendationReferral } from "@/lib/quizRecommendation";

const FD = "LariSerif, var(--font-cormorant), var(--font-ge-serif), Georgia, serif";
const FB = "var(--font-jost), var(--font-ge-sans), sans-serif";

const labelStyle: React.CSSProperties = {
  fontFamily: FB,
  fontSize: 12,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "#6B5F5A",
  marginBottom: 6,
  display: "block",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  fontFamily: FB,
  fontSize: 15,
  color: "#3D3335",
  background: "#FDFBF8",
  border: "1px solid rgba(201,169,110,0.4)",
  borderRadius: 6,
  padding: "12px 14px",
  outline: "none",
};

export default function CheckoutForm({
  products,
  initialPlanId,
  checkoutOffer,
}: {
  products: Product[];
  initialPlanId: string;
  checkoutOffer?: string;
}) {
  const [planId, setPlanId] = useState(initialPlanId);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [terms, setTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"online" | "courier">("online");
  const [courierAccepted, setCourierAccepted] = useState(false);

  const product = products.find((p) => p.id === planId) ?? products[0];
  const backToNano = products.find(p => p.id === initialPlanId)?.productPage === "/product/nano-collagen";
  useEffect(() => {
    if (backToNano) trackNanoSale("nano_checkout", product.price, product.id);
  }, [backToNano, product.price, product.id]);
  const isService = !!product.service;
  const needsAddress = !isService && !product.addressOnFile;
  // Hidden products (reached via a direct product-page link) show a fixed title
  // instead of the program dropdown — they aren't in the dropdown's option list.
  const nanoChoices = initialPlanId === "nano-collagen-3m" || initialPlanId === "nano-collagen";
  const courier = nanoChoices && paymentMethod === "courier";
  const showFixedTitle = isService || !!product.hidden;

  const canSubmit =
    name.trim() &&
    phone.trim() &&
    (!needsAddress || (city.trim() && address.trim())) &&
    terms &&
    !loading;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId,
          paymentMethod: courier ? "courier" : "online",
          expectedPrice: product.price,
          ...(checkoutOffer ? { checkoutOffer } : {}),
          // Link this order to the originating quiz lead (empty when the buyer
          // didn't come through the quiz in this tab).
          sessionId: peekSessionId(),
          attribution: readCampaign(),
          salesRun: readRecommendationReferral()?.run || campaignRun(),
          ...(product.productPage === "/product/nano-collagen" ? {quizRecommendationId: readRecommendationReferral()?.id} : {}),
          customer: { name, phone, email, city, address },
        }),
      });
      const data = await res.json();
      if (res.ok && data.courierAccepted && courier) {
        setCourierAccepted(true);
        return;
      }
      if (res.ok && data.redirect) {
        if (product.productPage === "/product/nano-collagen") trackNanoSale("nano_payment", product.price, product.id);
        window.location.href = data.redirect;
        return;
      }
      setError(data.error === "price_changed"
        ? "ფასი შეიცვალა. განაახლე გვერდი და გადაამოწმე თანხა გადახდამდე."
        : courier ? "შეკვეთის გაფორმება ვერ მოხერხდა. გთხოვ სცადე თავიდან." : "გადახდის დაწყება ვერ მოხერხდა. გთხოვ სცადე თავიდან ან დაგვიკავშირდი."
      );
      console.error("checkout error:", data);
    } catch (err) {
      setError("კავშირის შეცდომა. გთხოვ სცადე თავიდან.");
      console.error(err);
    }
    setLoading(false);
  }

  if (courierAccepted) return <main style={{background:"#F2EBE3",minHeight:"100vh",padding:"120px 24px",textAlign:"center"}}>
    <div style={{maxWidth:520,margin:"0 auto",background:"#FDFBF8",borderRadius:10,padding:32}}>
      <h1 style={{fontFamily:FD,color:"#8B2F3A",fontSize:30}}>შეკვეთა მიღებულია!</h1>
      <p style={{fontFamily:FB,margin:"16px 0"}}>დაგიკავშირდებით შეკვეთის დასადასტურებლად. თანხას — {product.price} ₾ — პროდუქტის მიღებისას კურიერს გადაუხდი.</p>
      <Link href="/product/nano-collagen" style={{color:"#8B2F3A",fontFamily:FB}}>მთავარ პროდუქტზე დაბრუნება</Link>
    </div>
  </main>;

  return (
    <main style={{ background: "#F2EBE3", minHeight: "100vh", padding: "112px 24px 96px" }}>
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        <Link
          href={backToNano ? "/product/nano-collagen" : "/programs"}
          style={{
            fontFamily: FB,
            fontSize: 13,
            color: "#C9A96E",
            textDecoration: "none",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            display: "inline-block",
            marginBottom: 36,
          }}
        >
          ← {backToNano ? "უკან დაბრუნება" : "პროგრამები"}
        </Link>

        <h1
          style={{
            fontFamily: FD,
            fontSize: "clamp(1.9rem, 4vw, 2.6rem)",
            fontWeight: 400,
            fontStyle: "italic",
            color: "#8B2F3A",
            margin: "0 0 32px",
          }}
        >
          შენი შეკვეთა
        </h1>

        <div className="checkout-grid">
          {/* Order summary */}
          <aside
            style={{
              background: "#FDFBF8",
              border: "1px solid rgba(201,169,110,0.35)",
              borderRadius: 10,
              padding: "26px 24px",
              alignSelf: "start",
            }}
          >
            {nanoChoices ? (
              <fieldset style={{ border: 0, padding: 0, margin: "0 0 20px", minWidth: 0 }}>
                <legend style={{ ...labelStyle, marginBottom: 12 }}>აირჩიე კურსი</legend>
                {["nano-collagen-3m", "nano-collagen"].map(id => {
                  const option = products.find(p => p.id === id);
                  if (!option) return null;
                  const selected = planId === id;
                  const discounted = !!option.regularPrice && option.regularPrice > option.price;
                  return <label key={id} style={{ display: "flex", gap: 10, alignItems: "flex-start", border: selected ? "1.5px solid #8B2F3A" : "1px solid rgba(201,169,110,0.45)", borderRadius: 8, padding: 14, marginBottom: 10, cursor: loading ? "default" : "pointer", background: selected ? "#F8F0EC" : "#FDFBF8", fontFamily: FB }}>
                    <input type="radio" name="nano-plan" checked={selected} disabled={loading} onChange={() => setPlanId(id)} style={{ accentColor: "#8B2F3A", marginTop: 4 }} />
                    <span style={{ flex: 1 }}>
                      <strong style={{ display: "block", fontSize: 15, color: "#3D3335" }}>{id === "nano-collagen-3m" ? "3-თვიანი კურსი — 90 პორცია" : "1-თვიანი კურსი — 30 პორცია"}</strong>
                      <span style={{ display: "flex", alignItems: "baseline", gap: 10, margin: "7px 0", flexWrap: "wrap" }}>{discounted && <del style={{ color: "#6B5F5A", fontSize: 15 }}>{option.regularPrice} ₾</del>}<strong style={{ fontSize: 25, color: "#8B2F3A" }}>{option.price} ₾</strong></span>
                      {discounted && <span style={{ fontSize: 12, color: "#8B2F3A" }}>{id === "nano-collagen-3m" ? "დაზოგე 129 ₾ · ერთი თვე საჩუქრად" : "−25% პირველ შენაძენზე"}</span>}
                    </span>
                  </label>;
                })}
              </fieldset>
            ) : showFixedTitle ? (
              <div
                style={{
                  fontFamily: FD,
                  fontSize: "1.5rem",
                  fontWeight: 400,
                  color: "#3D3335",
                  marginBottom: 16,
                }}
              >
                {product.name}
              </div>
            ) : (
              <>
                <label style={labelStyle}>აირჩიე პროგრამა</label>
                <select
                  value={planId}
                  onChange={(e) => setPlanId(e.target.value)}
                  style={{ ...inputStyle, cursor: "pointer", marginBottom: 20 }}
                >
                  {products
                    .filter((p) => !p.service && !p.hidden)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} — {p.price} ₾
                      </option>
                    ))}
                </select>
              </>
            )}

            <div style={{ fontFamily: FB, fontSize: 13, color: "#6B5F5A" }}>
              {product.duration}
            </div>
            <div
              style={{
                fontFamily: FD,
                fontSize: "2.6rem",
                fontWeight: 400,
                color: "#8B2F3A",
                lineHeight: 1.1,
                margin: "6px 0 2px",
              }}
            >
              {product.regularPrice && product.regularPrice > product.price ? <del style={{ fontSize: "1.1rem", color: "#6B5F5A", marginRight: 10 }}>{product.regularPrice} ₾</del> : null}
              {product.price} ₾
            </div>
            <div style={{ fontFamily: FB, fontSize: 12, color: "#6B5F5A" }}>
              სრული ღირებულება (GEL)
            </div>

            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: "20px 0 0",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {product.features.map((f) => (
                <li
                  key={f}
                  style={{
                    fontFamily: FB,
                    fontSize: 14,
                    fontWeight: 300,
                    lineHeight: 1.55,
                    color: "#3D3335",
                    display: "flex",
                    gap: 8,
                  }}
                >
                  <span style={{ color: "#C9A96E" }}>✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Delivery + pay */}
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div>
              <label style={labelStyle}>სახელი და გვარი *</label>
              <input style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>ტელეფონი *</label>
              <input
                style={inputStyle}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                inputMode="tel"
                placeholder="5xx xx xx xx"
              />
            </div>
            <div>
              <label style={labelStyle}>ელ. ფოსტა (არასავალდებულო)</label>
              <input
                style={inputStyle}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                inputMode="email"
              />
            </div>
            {needsAddress && (
              <>
                <div>
                  <label style={labelStyle}>ქალაქი *</label>
                  <input style={inputStyle} value={city} onChange={(e) => setCity(e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>მისამართი *</label>
                  <input
                    style={inputStyle}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="ქუჩა, ბინა, სადარბაზო..."
                  />
                </div>
              </>
            )}

            <label
              style={{
                display: "flex",
                gap: 10,
                alignItems: "flex-start",
                fontFamily: FB,
                fontSize: 13,
                fontWeight: 300,
                color: "#4A3F3C",
                lineHeight: 1.5,
                cursor: "pointer",
                marginTop: 4,
              }}
            >
              <input
                type="checkbox"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
                style={{ marginTop: 3 }}
              />
              <span>
                ვეთანხმები{" "}
                <Link href="/terms" style={{ color: "#8B2F3A" }}>
                  წესებსა და პირობებს
                </Link>{" "}
                და{" "}
                <Link href="/privacy" style={{ color: "#8B2F3A" }}>
                  კონფიდენციალურობის პოლიტიკას
                </Link>
                .
              </span>
            </label>

            {nanoChoices && <fieldset style={{border:0,padding:0,margin:0,minWidth:0}}>
              <legend style={{...labelStyle,marginBottom:12}}>გადახდის მეთოდი</legend>
              {(["online","courier"] as const).map(method => <label key={method} style={{display:"flex",alignItems:"center",gap:10,padding:14,marginBottom:8,border:paymentMethod===method?"1.5px solid #8B2F3A":"1px solid rgba(201,169,110,0.45)",borderRadius:8,background:paymentMethod===method?"#F8F0EC":"#FDFBF8",fontFamily:FB,cursor:"pointer"}}>
                <input type="radio" name="payment-method" checked={paymentMethod===method} disabled={loading} onChange={()=>setPaymentMethod(method)} style={{accentColor:"#8B2F3A"}}/>
                <span><strong style={{display:"block",fontSize:15,color:"#3D3335"}}>{method==="online"?"ონლაინ გადახდა":"ადგილზე გადახდა"}</strong><span style={{fontSize:12,color:"#6B5F5A"}}>{method==="online"?"საბანკო ბარათით":"პროდუქტის მიღებისას, კურიერთან"}</span></span>
              </label>)}
            </fieldset>}
            {error && (
              <p style={{ fontFamily: FB, fontSize: 14, color: "#b00020", margin: 0 }}>{error}</p>
            )}

            <button
              type="submit"
              disabled={!canSubmit}
              style={{
                background: "#8B2F3A",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "16px 24px",
                fontFamily: FB,
                fontSize: 16,
                letterSpacing: "0.02em",
                cursor: canSubmit ? "pointer" : "default",
                opacity: canSubmit ? 1 : 0.5,
                marginTop: 6,
                transition: "opacity 0.15s",
              }}
            >
              {loading ? "..." : courier ? "შეკვეთის გაფორმება" : `გადაიხადე ${product.price} ₾`}
            </button>

            <p
              style={{
                fontFamily: FB,
                fontSize: 12,
                fontWeight: 300,
                color: "#6B5F5A",
                margin: 0,
                lineHeight: 1.5,
              }}
            >
              {courier ? `წინასწარ არაფერს იხდი. კურიერთან გადასახდელია ${product.price} ₾.` : "გადახდა მუშავდება საქართველოს ბანკის დაცულ გვერდზე."}
            </p>
          </form>
        </div>
      </div>

      <style>{`
        .checkout-grid {
          display: grid;
          grid-template-columns: 340px 1fr;
          gap: 40px;
          align-items: start;
        }
        @media (max-width: 760px) {
          .checkout-grid { grid-template-columns: 1fr; gap: 28px; }
        }
      `}</style>
    </main>
  );
}