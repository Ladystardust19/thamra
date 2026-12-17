import { createCipheriv, createDecipheriv, randomBytes, createHash } from "node:crypto";
import { NextRequest } from "next/server";
import { getSupabaseAdmin } from "./supabaseAdmin";

export const quizOffer = {
  id: "quiz-report-90", name: "THAMRA — ღრმა შეფასება და ვიდეოკონსულტაცია",
  price: 90, service: true, addressOnFile: false,
};
export const quizCookie = "thamra-quiz-v1";
export const cookieOptions = {
  httpOnly: true, secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const, path: "/", maxAge: 90 * 86400,
};

function key() {
  const secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret) throw new Error("Missing server configuration");
  return createHash("sha256").update("quiz-v1:" + secret).digest();
}

export function validAnswers(data: unknown): data is number[][] {
  return Array.isArray(data) && data.length > 0 && data.length <= 24 &&
    data.every((a,i) => Array.isArray(a) && a.length <= 6 &&
      a.every((n,j) => Number.isInteger(n) && n >= 0 && (n < 20 ||
        (i === 1 && j === 1 && a.length === 2 && a[0] <= 4 && n <= 120)))) &&
    data.filter(a => a.length).length >= 8;
}

export function sealQuiz(id: string, answers: number[][]) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const encrypted = Buffer.concat([cipher.update(JSON.stringify({id, answers, expires: Date.now() + cookieOptions.maxAge * 1000})), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString("base64url");
}

export function readQuiz(req: NextRequest): {id:string; answers:number[][]} | null {
  const raw = req.cookies.get(quizCookie)?.value;
  if (!raw) return null;
  try {
    const bytes = Buffer.from(raw, "base64url");
    const cipher = createDecipheriv("aes-256-gcm", key(), bytes.subarray(0,12));
    cipher.setAuthTag(bytes.subarray(12,28));
    const data = JSON.parse(Buffer.concat([cipher.update(bytes.subarray(28)),cipher.final()]).toString());
    return data.expires > Date.now() && validAnswers(data.answers) ? data : null;
  } catch { return null; }
}

export async function quizOrder(id:string) {
  const {data,error} = await getSupabaseAdmin().from("orders")
    .select("status,customer_name,customer_phone,session_id,bog_order_id,payment_detail")
    .eq("external_order_id", id).eq("program_id",quizOffer.id)
    .eq("amount",quizOffer.price).eq("currency","GEL").maybeSingle();
  if (error) throw error;
  return data?.bog_order_id ? data : null;
}
