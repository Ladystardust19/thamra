import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";
const pageSize = 20;

export async function GET(req: Request) {
  const token = req.headers.get("authorization")?.match(/^Bearer (.+)$/)?.[1];
  if (!token) return new Response(null, { status: 401 });
  const db = getSupabaseAdmin();
  const { data: { user } } = await db.auth.getUser(token);
  if (!user?.email_confirmed_at || user.email !== "nino.jakeli270@gmail.com")
    return new Response(null, { status: 403 });

  const page = Number(new URL(req.url).searchParams.get("page") ?? 0);
  if (!Number.isSafeInteger(page) || page < 0 || page > 100000)
    return new Response(null, { status: 400 });

  const bucket = db.storage.from("nano-offer-contacts");
  const { data: files, error } = await bucket.list("", {
    limit: pageSize + 1, offset: page * pageSize, sortBy: { column: "created_at", order: "desc" },
  });
  if (error) return new Response(null, { status: 503 });
  try {
    const contacts = await Promise.all(files.slice(0, pageSize).map(async file => {
      const { data } = await bucket.download(file.name);
      if (!data) throw new Error();
      const { name, phone, claimedAt } = JSON.parse(await data.text());
      return { name, phone, claimedAt };
    }));
    return Response.json({ contacts, more: files.length > pageSize }, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch {
    return new Response(null, { status: 503 });
  }
}
