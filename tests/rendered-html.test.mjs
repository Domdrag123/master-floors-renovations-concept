import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request("http://localhost/", { headers: { accept: "text/html" } }), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("server-renders the Master Floors concept", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Calgary Flooring/);
  assert.match(html, /Better floors/);
  assert.match(html, /Floor Installation/);
  assert.match(html, /Cabinet Refinishing/);
  assert.match(html, /403-988-7453/);
  assert.match(html, /application\/ld\+json/);
});

test("labels and no-indexes the prospect preview", async () => {
  const html = await (await render()).text();
  assert.match(html, /name="robots" content="noindex, nofollow"/);
  assert.match(html, /Website concept preview/);
  assert.match(html, /Prepared for Master Floors &amp; Renovations/);
});
