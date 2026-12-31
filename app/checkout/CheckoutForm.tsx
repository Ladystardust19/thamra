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
  background: "#FBF2E4",
  border: "1px solid rgba(126,88,62,0.48)",
  borderRadius: 6,
  padding: "12px 14px",
  outline: "none",
};

function NanoCourse({ id }: { id: string }) {
  return <>
    <span style={{display:"block",fontWeight:650}}>{id === "nano-collagen-3m" ? "3 შეფუთვა · 90 პორცია" : "1 შეფუთვა · 30 პორცია"}</span>
    <span style={{display:"block",fontSize:13,fontWeight:400,marginTop:4,color:"#6B5F5A"}}>მიიღება დღეში ერთხელ</span>
  </>;
}

export default function CheckoutForm({
  products,
  initialPlanId,
  checkoutOffer,
  analyticsEnabled,
}: {
  products: Product[];
  initialPlanId: string;
  checkoutOffer?: string;
  analyticsEnabled: boolean;
}) {
  const [planId, setPlanId] = useState(initialPlanId);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const nanoChoices = initialPlanId === "nano-collagen-3m" || initialPlanId === "nano-collagen";
  const [paymentMethod, setPaymentMethod] = useState<"online" | "courier">(nanoChoices ? "courier" : "online");
  const [changePlanOpen, setChangePlanOpen] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [courierAccepted, setCourierAccepted] = useState(false);

  const product = products.find((p) => p.id === planId) ?? products[0];
  const backToNano = products.find(p => p.id === initialPlanId)?.productPage === "/product/nano-collagen";
  useEffect(() => {
    if (backToNano && analyticsEnabled) trackNanoSale("nano_checkout", product.price, product.id);
  }, [backToNano, analyticsEnabled, product.price, product.id]);
  const isService = !!product.service;
  const needsAddress = !isService && !product.addressOnFile;
  // Hidden products (reached via a direct product-page link) show a fixed title
  // instead of the program dropdown — they aren't in the dropdown's option list.
  const courier = nanoChoices && paymentMethod === "courier";
  // Preview-only payment design. Production retains the existing payment flow until the deposit backend is verified.
  const depositPreview = nanoChoices && !analyticsEnabled;
  const advancePayment = 10;
  const remainingPayment = product.price - advancePayment;
  const payableToday = courier ? advancePayment : product.price;
  const showFixedTitle = isService || !!product.hidden;

  const canSubmit =
    name.trim() &&
    phone.trim() &&
    (!needsAddress || (city.trim() && address.trim())) &&
    !loading;

  function trackStep(stage: string, selectedPlan = planId) {
    if (!nanoChoices || !analyticsEnabled) return;
    try {
      let run = readRecommendationReferral()?.run || sessionStorage.getItem("thamra_sales_run");
      if (!run) { run = crypto.randomUUID(); sessionStorage.setItem("thamra_sales_run", run); }
      const key = `thamra_checkout_step:${run}:${stage}:${selectedPlan}`;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
      void fetch("/api/sales-progress", { method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true, body: JSON.stringify({run, stage, plan: selectedPlan}) }).catch(() => {});
    } catch { /* Checkout must never depend on analytics. */ }
  }
  useEffect(() => { if (nanoChoices) trackStep("checkout_form_opened"); }, [nanoChoices, planId]);
  useEffect(() => { if (canSubmit) trackStep("checkout_form_ready"); }, [canSubmit, planId]);
  const missing = [!name.trim() && "სახელი და გვარი", !phone.trim() && "ტელეფონი", needsAddress && !city.trim() && "ქალაქი", needsAddress && !address.trim() && "მისამართი"].filter(Boolean);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) {
      if (nanoChoices && !loading) { setAttempted(true); trackStep("checkout_validation_missing"); }
      return;
    }
    if (depositPreview) {
      setError("ეს წინასწარი ვერსიაა. რეალური გადახდა არ შესრულდება.");
      return;
    }
    trackStep("checkout_submit");
    trackStep(courier ? "checkout_submit_courier" : "checkout_submit_online");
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
        trackStep("checkout_order_accepted");
        setCourierAccepted(true);
        return;
      }
      if (res.ok && data.redirect) {
        trackStep("checkout_online_redirect");
        if (analyticsEnabled && product.productPage === "/product/nano-collagen") trackNanoSale("nano_payment", product.price, product.id);
        window.location.href = data.redirect;
        return;
      }
      trackStep(data.error === "price_changed" ? "checkout_error_price" : "checkout_error_server");
      setError(data.error === "price_changed"
        ? "ფასი შეიცვალა. განაახლე გვერდი და გადაამოწმე თანხა გადახდამდე."
        : courier ? "შეკვეთის გაფორმება ვერ მოხერხდა. გთხოვ სცადე თავიდან." : "გადახდის დაწყება ვერ მოხერხდა. გთხოვ სცადე თავიდან ან დაგვიკავშირდი."
      );
      console.error("checkout error:", data);
    } catch (err) {
      trackStep("checkout_error_connection");
      setError("კავშირის შეცდომა. გთხოვ სცადე თავიდან.");
      console.error(err);
    }
    setLoading(false);
  }

  if (courierAccepted) return <main style={{background:"#EEE0CE",minHeight:"100vh",padding:"120px 24px",textAlign:"center"}}>
    <div style={{maxWidth:520,margin:"0 auto",background:"#FBF2E4",borderRadius:10,padding:32}}>
      <h1 style={{fontFamily:FD,color:"#8B2F3A",fontSize:30}}>შეკვეთა მიღებულია!</h1>
      <p style={{fontFamily:FB,margin:"16px 0"}}>დაგიკავშირდებით შეკვეთის დასადასტურებლად. თანხას — {product.price} ₾ — პროდუქტის მიღებისას კურიერს გადაუხდი.</p>
      <Link href="/product/nano-collagen" style={{color:"#8B2F3A",fontFamily:FB}}>მთავარ პროდუქტზე დაბრუნება</Link>
    </div>
  </main>;

  return (
    <main style={{ background: "#EEE0CE", minHeight: "100vh", padding: "112px 24px 96px" }}>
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
              background: "#FBF2E4",
              border: "1px solid rgba(126,88,62,0.24)",
              borderRadius: 10,
              padding: "26px 24px",
              alignSelf: "start",
            }}
          >
            {nanoChoices ? (
              <div style={{fontFamily:FB}}>
                <div style={{fontSize:12,letterSpacing:"0.06em",color:"#6B5F5A",marginBottom:6}}>NANO COLLAGEN HAIR ACTIVE DA-1</div>
                <div style={{fontWeight:650,fontSize:18,color:"#3D3335"}}><NanoCourse id={planId} /></div>
                <div style={{display:"flex",gap:10,alignItems:"baseline",marginTop:12}}>
                  {!!product.regularPrice && product.regularPrice > product.price && <del style={{color:"#6B5F5A",fontSize:16}}>{product.regularPrice} ₾</del>}
                  <strong style={{fontSize:32,color:"#8B2F3A",lineHeight:1.15}}>{product.price} ₾</strong>
                </div>
                {needsAddress && <div style={{fontFamily:FB,fontSize:14,lineHeight:1.7,color:"#3D3335",marginTop:16,borderTop:"1px solid rgba(139,47,58,0.18)",paddingTop:14}}>
                  <strong style={{color:"#8B2F3A"}}>საკურიერო მიტანა</strong>
                  <div>თბილისში — 1–2 სამუშაო დღე</div>
                  <div>რეგიონებში — 4–5 სამუშაო დღე</div>
                </div>}
                {planId !== "nano-collagen-3m" && <button type="button" onClick={()=>setChangePlanOpen(v=>!v)} aria-expanded={changePlanOpen} style={{background:"none",border:0,padding:"4px 0",marginTop:12,textDecoration:"underline",fontFamily:FB,color:"#8B2F3A",fontSize:14,cursor:"pointer"}}>კურსის შეცვლა {changePlanOpen ? "−" : "+"}</button>}
                {planId !== "nano-collagen-3m" && changePlanOpen && <fieldset style={{border:0,padding:0,margin:"12px 0 0",minWidth:0}}>
                  <legend style={labelStyle}>აირჩიე კურსი</legend>
                  {["nano-collagen-3m","nano-collagen"].map(id=>{
                    const option=products.find(p=>p.id===id);
                    if (!option) return null;
                    return <label key={id} style={{display:"flex",gap:10,alignItems:"center",border:planId===id?"1.5px solid #8B2F3A":"1px solid rgba(201,169,110,0.45)",borderRadius:8,padding:12,marginBottom:8,cursor:"pointer",background:planId===id?"#F5E4D6":"#FBF2E4"}}>
                      <input type="radio" name="nano-plan" checked={planId===id} disabled={loading} onChange={()=>{setPlanId(id);trackStep("checkout_plan_selected",id);setChangePlanOpen(false);}} style={{accentColor:"#8B2F3A"}}/>
                      <span style={{flex:1,fontSize:14}}><NanoCourse id={id} /></span><strong style={{color:"#8B2F3A"}}>{option.price} ₾</strong>
                    </label>
                  })}
                </fieldset>}
              </div>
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

            {!nanoChoices && <>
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
            </>}
          </aside>

          {/* Delivery + pay */}
          <form onSubmit={submit} noValidate={nanoChoices} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {nanoChoices && <fieldset style={{border:0,padding:0,margin:0,minWidth:0}}>
              <legend style={{...labelStyle,marginBottom:10}}>გადახდის მეთოდი</legend>
              {(["courier","online"] as const).map(method => <label key={method} style={{display:"flex",alignItems:"center",gap:10,padding:14,marginBottom:8,border:paymentMethod===method?"1.5px solid #8B2F3A":"1px solid rgba(201,169,110,0.45)",borderRadius:8,background:paymentMethod===method?"#FBF2E4":"#F3E6D6",fontFamily:FB,cursor:"pointer"}}>
                <input type="radio" name="payment-method" checked={paymentMethod===method} disabled={loading} onChange={()=>{setPaymentMethod(method);trackStep(method==="courier"?"checkout_payment_courier":"checkout_payment_online");}} style={{accentColor:"#8B2F3A"}}/>
                <span style={{flex:1,minWidth:0}}>
                  <strong style={{display:"block",fontSize:15,color:"#3D3335"}}>{method === "courier" ? "კურიერთან გადახდა" : depositPreview ? "სრულად გადახდა ბარათით" : "ონლაინ გადახდა"}</strong>
                  {depositPreview && method === "courier" && <span style={{display:"block",fontSize:13,lineHeight:1.6,color:"#6B5F5A",marginTop:4}}>10 ₾ წინასწარ, {remainingPayment} ₾ მიღებისას.</span>}
                </span>
                {depositPreview && <strong style={{fontSize:15,whiteSpace:"nowrap",color:"#8B2F3A"}}>{method === "courier" ? `${advancePayment} ₾` : `${product.price} ₾`}</strong>}
              </label>)}
            </fieldset>}
            {nanoChoices && !depositPreview && paymentMethod === "online" && (
              <p role="status" style={{fontFamily:FB,fontSize:14,fontWeight:500,color:"#71303A",margin:"-8px 0 0",lineHeight:1.6}}>
                გადახდა მუშავდება საქართველოს ბანკის დაცულ გვერდზე.
              </p>
            )}

            <div>
              <label htmlFor="checkout-name" style={labelStyle}>სახელი და გვარი *</label>
              <input id="checkout-name" autoComplete="name" aria-required="true" aria-invalid={attempted&&!name.trim()} style={inputStyle} value={name} onChange={(e) => {setName(e.target.value);trackStep("checkout_form_started");}} onBlur={()=>{if(name.trim())trackStep("checkout_name_completed");}} />
            </div>
            <div>
              <label htmlFor="checkout-phone" style={labelStyle}>ტელეფონი *</label>
              <input
                style={inputStyle}
                id="checkout-phone" autoComplete="tel" aria-required="true" aria-invalid={attempted&&!phone.trim()}
                value={phone}
                onChange={(e) => {setPhone(e.target.value);trackStep("checkout_form_started");}}
                onBlur={()=>{if(phone.trim())trackStep("checkout_phone_completed");}}
                inputMode="tel"
                placeholder="5xx xx xx xx"
              />
            </div>
            {nanoChoices ? <details style={{fontFamily:FB,fontSize:14,color:"#6B5F5A"}}>
              <summary style={{cursor:"pointer",color:"#8B2F3A"}}>ელ. ფოსტის დამატება (არასავალდებულო)</summary>
              <input id="checkout-email" aria-label="ელ. ფოსტა" autoComplete="email" style={{...inputStyle,marginTop:8}} value={email} onChange={e=>setEmail(e.target.value)} inputMode="email"/>
            </details> : <div><label htmlFor="checkout-email" style={labelStyle}>ელ. ფოსტა (არასავალდებულო)</label><input id="checkout-email" autoComplete="email" style={inputStyle} value={email} onChange={e=>setEmail(e.target.value)} inputMode="email"/></div>}
            {needsAddress && (
              <>
                <div>
                  <label htmlFor="checkout-city" style={labelStyle}>ქალაქი *</label>
                  <input id="checkout-city" autoComplete="address-level2" aria-required="true" aria-invalid={attempted&&!city.trim()} style={inputStyle} value={city} onChange={(e) => {setCity(e.target.value);trackStep("checkout_form_started");}} onBlur={()=>{if(city.trim())trackStep("checkout_city_completed");}} />
                </div>
                <div>
                  <label htmlFor="checkout-address" style={labelStyle}>მისამართი *</label>
                  <input
                    style={inputStyle}
                    id="checkout-address" autoComplete="street-address" aria-required="true" aria-invalid={attempted&&!address.trim()}
                    value={address}
                    onChange={(e) => {setAddress(e.target.value);trackStep("checkout_form_started");}}
                    onBlur={()=>{if(address.trim())trackStep("checkout_address_completed");}}
                    placeholder="ქუჩა, ბინა, სადარბაზო..."
                  />
                </div>
              </>
            )}

            {depositPreview && <div aria-live="polite" style={{marginTop:4,padding:"16px 18px",border:"1px solid rgba(139,47,58,0.18)",borderRadius:10,background:"#FBF2E4",fontFamily:FB,color:"#3D3335",display:"grid",gap:10}}>
              <div style={{display:"flex",justifyContent:"space-between",gap:12,fontSize:14}}><span>შეკვეთის ღირებულება</span><span>{product.price} ₾</span></div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:12,borderTop:"1px solid rgba(139,47,58,0.18)",paddingTop:10}}><strong>დღეს გადასახდელი</strong><strong style={{fontSize:22,color:"#8B2F3A",whiteSpace:"nowrap"}}>{payableToday} ₾</strong></div>
              {courier && <div style={{display:"flex",justifyContent:"space-between",gap:12,fontSize:14}}><span>მიღებისას გადასახდელი</span><strong>{remainingPayment} ₾</strong></div>}
            </div>}
            {attempted && missing.length > 0 && <p role="alert" style={{fontFamily:FB,fontSize:14,color:"#b00020",margin:0}}>გთხოვ შეავსო: {missing.join(", ")}.</p>}
            {error && (
              <p style={{ fontFamily: FB, fontSize: 14, color: "#b00020", margin: 0 }}>{error}</p>
            )}

            <button
              type="submit"
              disabled={nanoChoices ? loading : !canSubmit}
              style={{
                background: "#8B2F3A",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "16px 24px",
                fontFamily: FB,
                fontSize: 16,
                letterSpacing: "0.02em",
                cursor: (nanoChoices ? !loading : canSubmit) ? "pointer" : "default",
                opacity: (nanoChoices ? !loading : canSubmit) ? 1 : 0.5,
                marginTop: 6,
                transition: "opacity 0.15s",
              }}
            >
              {loading ? "..." : depositPreview ? (courier ? `დაადასტურე შეკვეთა — ${advancePayment} ₾` : `გადაიხადე ${product.price} ₾`) : courier ? "შეკვეთის გაფორმება" : `გადაიხადე ${product.price} ₾`}
            </button>

            {(!nanoChoices || depositPreview) && (
              <p style={{fontFamily: FB,fontSize: 12,fontWeight: 400,color: "#6B5F5A",margin: 0,lineHeight: 1.5,textAlign: depositPreview ? "center" : undefined}}>
                გადახდა მუშავდება საქართველოს ბანკის დაცულ გვერდზე.
              </p>
            )}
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
          .checkout-grid input:not([type="radio"]):not([type="checkbox"]):focus { outline: 2px solid rgba(139,47,58,.55) !important; outline-offset: 1px; }
          .checkout-grid input[aria-invalid="true"] { border-color: #b00020 !important; }
          .checkout-grid { grid-template-columns: 1fr; gap: 28px; }
        }
      `}</style>
    </main>
  );
}