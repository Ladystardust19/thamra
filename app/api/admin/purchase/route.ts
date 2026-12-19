import {getSupabaseAdmin} from "@/lib/supabaseAdmin";
import {sendPurchase} from "@/lib/metaPurchase";
export const maxDuration = 60;

export async function POST(req:Request) {
  const token=req.headers.get("authorization")?.match(/^Bearer (.+)$/)?.[1];
  if (!token) return new Response(null,{status:401});
  const {data:{user}}=await getSupabaseAdmin().auth.getUser(token);
  if (!user?.email_confirmed_at || user.email!=="nino.jakeli270@gmail.com")
    return new Response(null,{status:403});
  const id=await req.json().catch(()=>null);
  if (typeof id!=="string" || !/^(ord|quiz)-[a-zA-Z0-9-]{1,100}$/.test(id))
    return new Response(null,{status:400});
  const {state,received,trace,code,value,http}=await sendPurchase(id);
  return Response.json({state,received,trace,code,value,http});
}
