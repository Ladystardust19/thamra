import {getSupabaseAdmin} from "@/lib/supabaseAdmin";
import {sendPurchase} from "@/lib/metaPurchase";
export const maxDuration = 60;
export async function POST(req:Request) {
  const token=req.headers.get("authorization")?.match(/^Bearer (.+)$/)?.[1];
  if (!token) return new Response(null,{status:401});
  const db=getSupabaseAdmin();
  const {data:{user}}=await db.auth.getUser(token);
  if (!user?.email_confirmed_at || user.email!=="nino.jakeli270@gmail.com") return new Response(null,{status:403});
  if (process.env.VERCEL_ENV !== "production") return new Response(null,{status:403});
  const {id,action}=await req.json().catch(()=>({}));
  if(typeof id!=="string" || !/^ord-[a-zA-Z0-9-]{1,100}$/.test(id) || !["paid","cancel"].includes(action)) return new Response(null,{status:400});
  const {data:row,error}=await db.from("orders").select("status,amount,currency,payment_detail,bog_order_id").eq("external_order_id",id).maybeSingle();
  if(error || !row || row.status!=="pending" || row.bog_order_id || row.payment_detail?.paymentMethod!=="courier") return new Response(null,{status:409});
  const now=new Date().toISOString();
  const detail={...row.payment_detail,...(action==="paid"?{courierPaidAt:now,paidAmount:Number(row.amount),paidCurrency:row.currency}:{courierCancelledAt:now})};
  const {data:saved,error:saveError}=await db.from("orders").update({status:action==="paid"?"completed":"failed",updated_at:now,payment_detail:detail}).eq("external_order_id",id).eq("status","pending").is("bog_order_id",null).eq("payment_detail->>paymentMethod","courier").select("id").maybeSingle();
  if(saveError || !saved) return new Response(null,{status:409});
  if(action==="paid") {try {await sendPurchase(id);} catch(e) {console.error("courier purchase reporting",e);}}
  return Response.json({ok:true});
}