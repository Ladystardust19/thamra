import { afterEach, expect, it, vi } from "vitest";
import PurchasePixel from "../components/PurchasePixel";

vi.mock("react", () => ({ useEffect: (effect: () => void) => effect() }));
afterEach(() => vi.unstubAllGlobals());

it("tracks 97 GEL once with the order ID and no customer details on repeated success visits", async () => {
  const fbq = vi.fn();
  const receipt = { eventID: "ord-nano-test", value: 97, currency: "GEL", storageKey: "test-key" };
  const store = new Map<string, string>();
  vi.stubGlobal("window", { fbq });
  vi.stubGlobal("navigator", {});
  vi.stubGlobal("localStorage", { getItem: store.get.bind(store), setItem: store.set.bind(store) });
  vi.stubGlobal("fetch", async () => Response.json(receipt));
  PurchasePixel({});
  PurchasePixel({});
  await new Promise(resolve => setTimeout(resolve, 0));
  expect(fbq.mock.calls).toEqual([["track", "Purchase", {value:97, currency:"GEL"}, {eventID:"ord-nano-test"}]]);
  expect(store.get("purchase:test-key")).toBe("1");
});
