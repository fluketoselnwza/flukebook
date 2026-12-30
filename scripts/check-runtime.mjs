import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { once } from "node:events";
import { setTimeout as sleep } from "node:timers/promises";

const testSlug = "flukebook-smoke-private-route";
const child = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "0"],
  {
    env: { ...process.env, FLUKEBOOK_ADMIN_SLUG: testSlug },
    stdio: ["ignore", "pipe", "pipe"],
  },
);
let output = "";
child.stdout.on("data", (data) => (output += data));
child.stderr.on("data", (data) => (output += data));

try {
  const deadline = Date.now() + 15000;
  let origin;
  while (!origin && child.exitCode === null && Date.now() < deadline) {
    origin = output.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
    if (!origin) await sleep(100);
  }
  assert.ok(origin, `Next.js did not start:\n${output}`);

  const manifest = JSON.parse(
    await readFile(".next/prerender-manifest.json", "utf8"),
  );
  const readerRoutes = Object.keys(manifest.routes).filter((path) =>
    path.startsWith("/read/"),
  );
  assert.ok(readerRoutes.length > 0, "Missing built reader routes");
  const routes = [
    "/",
    "/store",
    "/store/the-art-of-slow-living",
    "/novels",
    "/novels/rain",
    "/membership",
    "/library",
    "/login",
    "/register",
    "/read/rain/1",
    ...readerRoutes.filter((path) => path !== "/read/rain/1"),
  ];
  const assets = new Set();
  let signupAction;
  for (const path of routes) {
    const response = await fetch(origin + path, { redirect: "manual" });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, /<html[^>]*lang="th"/, path);
    assert.ok(!html.includes(testSlug), `Private path leaked on ${path}`);
    assert.doesNotMatch(html, /href="\/admin(?:["/])/, path);
    for (const match of html.matchAll(
      /(?:href|src)="(\/_next\/static\/[^"]+)"/g,
    ))
      assets.add(match[1]);
    if (path === "/login") {
      assert.match(html, /name="email"/);
      assert.match(html, /name="password"/);
      assert.match(html, /href="\/register"/);
    }
    if (path === "/register") {
      assert.match(html, /name="confirmPassword"/);
      assert.match(html, /href="\/login"/);
      signupAction = html.match(/name="(\$ACTION_ID_[^"]+)"/)?.[1];
    }
    if (path === "/read/rain/1") {
      assert.match(html, /ซองจดหมายใต้ฝน/);
      assert.match(html, /Cinema/);
      assert.match(html, /Audio/);
    }
  }

  const storyAudio = await fetch(origin + "/stories/rain/soundtrack.mp3", {
    headers: { Range: "bytes=0-1023" },
  });
  assert.equal(storyAudio.status, 206);
  assert.equal((await storyAudio.arrayBuffer()).byteLength, 1024);

  assert.ok(signupAction, "Registration form is missing its server action");
  const registration = new FormData();
  registration.set(signupAction, "");
  registration.set("email", "reader@example.invalid");
  registration.set("password", "registration-smoke-password");
  registration.set("confirmPassword", "different-smoke-password");
  const invalidRegistration = await fetch(origin + "/register", {
    method: "POST",
    body: registration,
    headers: { Origin: origin },
    redirect: "manual",
  });
  assert.equal(invalidRegistration.status, 303);
  assert.equal(
    invalidRegistration.headers.get("location"),
    "/register?error=mismatch",
  );
  const signupError = await fetch(origin + "/register?error=mismatch");
  assert.match(await signupError.text(), /กรอกรหัสผ่านทั้งสองช่องให้ตรงกัน/);

  for (const path of assets) {
    const response = await fetch(origin + path, { method: "HEAD" });
    assert.equal(response.status, 200, path);
  }

  const account = await fetch(origin + "/account", { redirect: "manual" });
  assert.equal(account.status, 307);
  assert.equal(account.headers.get("location"), "/login");

  const callback = await fetch(origin + "/auth/callback", {
    redirect: "manual",
  });
  assert.equal(callback.status, 303);
  assert.equal(callback.headers.get("location"), "/login");

  for (const path of [
    "/admin",
    `/manage/${testSlug}`,
    "/read/gentle-letting-go",
    "/api/ebooks/gentle-letting-go/pdf",
    "/api/ebooks/gentle-letting-go/cover",
  ]) {
    const response = await fetch(origin + path, { redirect: "manual" });
    assert.equal(response.status, 404, path);
    assert.doesNotMatch(await response.text(), /ADMIN STUDIO/);
  }

  console.log(
    `PASS: ${routes.length} pages, static assets, login and guest access.`,
  );
} finally {
  if (child.exitCode === null) {
    const exited = once(child, "exit");
    child.kill();
    await exited;
  }
}
