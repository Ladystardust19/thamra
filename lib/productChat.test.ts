import { afterEach, expect, it, vi } from "vitest";
import { POST } from "../app/api/product-chat/route";

vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({ auth: { getUser: async (token: string) => ({
    data: { user: { email_confirmed_at: "verified", email: token === "admin" ? "nino.jakeli270@gmail.com" : "other@example.com" } }
  }) } })
}));
afterEach(() => vi.unstubAllEnvs());

function chat(input: object, token = "") {
  return POST(new Request("http://localhost/api/product-chat", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: token ? "Bearer " + token : "" },
    body: JSON.stringify(input)
  }));
}

it("keeps guest rooms private and delivers the authenticated admin reply", async () => {
  vi.stubEnv("NODE_ENV", "development");
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");
  const room = "a".repeat(64);
  expect((await chat({ room, body: " " })).status).toBe(400);
  expect((await chat({ room, body: "hello" })).status).toBe(204);
  expect(await (await chat({ room: "b".repeat(64) })).json()).toEqual([]);
  expect((await chat({ staff: true })).status).toBe(401);
  expect((await chat({ staff: true }, "other")).status).toBe(403);
  const [entry] = await (await chat({ staff: true }, "admin")).json();
  expect(entry.room).not.toBe(room);
  expect(await (await chat({ room: entry.room })).json()).toEqual([]);
  expect((await chat({ room: entry.room, staff: true, body: "reply" }, "admin")).status).toBe(204);
  expect(await (await chat({ room })).json()).toMatchObject([{ body: "hello", staff: false }, { body: "reply", staff: true }]);
});
