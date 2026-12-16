import { test } from "node:test";
import assert from "node:assert/strict";
import { seed, variants, products, price, quote, submit } from "./demo";
const id = variants[0].id;
test("seed", () => {
  const a = seed();
  assert.deepEqual(a, seed());
  assert.deepEqual(
    [
      products.length,
      variants.length,
      a.groups.length,
      a.customers.length,
      a.dealers.length,
      a.orders.length,
      a.campaigns.length,
    ],
    [100, 200, 10, 30, 5, 50, 10],
  );
  assert.equal(new Set(variants.map((v) => v.id)).size, 200);
});
test("tiers", () => {
  const a = seed();
  a.business = true;
  assert.deepEqual(
    [1, 10, 49, 50, 99, 100].map((n) => price(a, id, n)),
    [14990, 10990, 10990, 8990, 8990, 6990],
  );
});
test("minimum, packs, stock", () => {
  const a = seed();
  a.business = true;
  for (const n of [1, 12, 230]) assert.ok(quote(a, { [id]: n }).error);
  a.min = 200000;
  assert.ok(quote(a, { [id]: 10 }).error);
  assert.throws(() => quote(a, { invalid: 10 }));
});
test("checkout and quote", () => {
  const a = seed();
  a.cart = { [id]: 2 };
  a.coupon = true;
  assert.equal(quote(a).total, 26982);
  assert.equal(submit(a, "", true).stock[id], 220);
  const b = submit(a, "");
  assert.equal(b.stock[id], 218);
  assert.equal(b.orders[0].status, "Ödeme bekliyor");
  assert.throws(() => submit(b, ""));
});
