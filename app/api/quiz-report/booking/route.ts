import { NextRequest, NextResponse } from "next/server";
import { formatSlot, generateTemplateSlots, isValidTemplateSlot } from "@/lib/consultation";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { quizOrder, readQuiz } from "@/lib/quizAccess";
import { GET as available } from "@/app/api/consultation/slots/route";

export const dynamic = "force-dynamic";
const error = (status:number) => NextResponse.json({error:"booking unavailable"},{status});
const booked = (slot:string) => NextResponse.json({booked:formatSlot(slot)}, {headers:{"Cache-Control":"no-store"}});

async function handle(req:NextRequest, reserve:boolean) {
  if(process.env.NODE_ENV === "development") {
    return reserve ? error(403) : NextResponse.json({slots:generateTemplateSlots()});
  }
  const ticket = readQuiz(req);
  if (!ticket) return error(403);
  const order = await quizOrder(ticket.id);
  if(order?.status !== "completed") return error(403);
  const admin = getSupabaseAdmin();
  const {data: prior,error: readError} = await admin.from("consultation_bookings")
    .select("slot_start").eq("external_order_id",ticket.id).eq("status","booked").maybeSingle();
  if(readError) return error(503);
  if(prior) return booked(prior.slot_start);
  if(!reserve) return available();
  if(req.headers.get("origin") !== "https://" + req.headers.get("host") ||
    !req.headers.get("content-type")?.startsWith("application/json")) return error(403);
  const slot = (await req.json().catch(()=>null))?.slot;
  if(typeof slot !== "string" || !isValidTemplateSlot(slot)) return error(400);
  await admin.from("consultation_bookings").update({status:"released"})
    .eq("slot_start",slot).eq("status","held").lt("hold_expires_at",new Date().toISOString());
  // One primary key per purchase, plus the calendar's unique active-slot index.
  const {error: conflict} = await admin.from("consultation_bookings").insert({
    id: ticket.id.slice("quiz-".length), slot_start:slot, status:"booked",
    external_order_id:ticket.id, customer_name:order.customer_name,
    customer_phone:order.customer_phone, session_id:order.session_id,
  });
  return conflict ? error(conflict.code==="23505"?409:503) : booked(slot);
}

export async function GET(req:NextRequest) { return handle(req,false); }
export async function POST(req:NextRequest) { return handle(req,true); }
