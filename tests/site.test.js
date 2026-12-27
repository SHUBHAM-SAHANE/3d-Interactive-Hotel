import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import { test } from "node:test";
import { chromium } from "playwright";
import { createServer, preview } from "vite";
import { routes } from "../src/routes.js";

test("all 287 frames of each responsive sequence are available", () => {
  for (const set of ["v3/phone", "v4/640", "v4/1280", "v4/1600", "v4/1920"]) {
    for (let i = 0; i < 287; i++) {
      const file = `dist/media/video/hero/${set}/f_${String(i).padStart(3, "0")}.webp`;
      assert.ok(statSync(file).size > 0, file);
    }
  }
  for (const orientation of ["portrait", "landscape"]) {
    let bytes = 0;
    for (let i = 0; i < 97; i++) {
      const frame = `dist/media/video/hero/mobile/${orientation}/f_${String(i).padStart(3, "0")}.webp`;
      const size = statSync(frame).size;
      assert.ok(size > 0, frame);
      bytes += size;
    }
    assert.ok(bytes < 3_000_000, `${orientation} sequence exceeds 3 MB`);
  }
});

const chromeOptions = {
  channel: existsSync("/usr/bin/google-chrome") ? "chrome" : undefined,
  args: ["--enable-unsafe-swiftshader"],
};

// Read pixels from the sequence itself. Moving text or scrolling the document
// alone must never satisfy the animation check.
async function heroFrame(page) {
  return page.locator("canvas.hero__video.is-drawn").evaluate((canvas) => {
    const sample = document.createElement("canvas");
    sample.width = 32;
    sample.height = 18;
    sample.getContext("2d").drawImage(canvas, 0, 0, 32, 18);
    return sample.toDataURL();
  });
}

test("dev homepage scrolls through frames without loading unrelated JSX", async (t) => {
  const server = await createServer({
    cacheDir: "node_modules/.vite-test",
    server: { port: 0, host: "127.0.0.1", hmr: false, watch: null },
  });
  await server.listen();
  t.after(() => server.close());
  const browser = await chromium.launch(chromeOptions);
  t.after(() => browser.close());
  const page = await browser.newPage({
    baseURL: server.resolvedUrls.local[0],
    viewport: { width: 1024, height: 700 },
  });
  const modules = new Set();
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path.startsWith("/src/pages/") || path.startsWith("/src/legal/"))
      modules.add(path);
  });
  await page.route("**/src/pages/PrivacyPolicy.jsx*", (route) =>
    route.abort("blockedbyclient"),
  );
  // A transition from another page sets a session flag that used to hide
  // the loader even when arriving at the homepage.
  await page.goto("/about/");
  await page.locator("html.is-loaded").waitFor({ state: "attached" });
  modules.clear();
  await page.locator("header button").click();
  await page.locator('.menu__link[href="/"]').click();
  await page.waitForURL(new URL("/", server.resolvedUrls.local[0]).href);
  await page.waitForFunction(() => {
    const line = document.querySelector(".plate__line--h");
    return (
      document.documentElement.classList.contains("is-loading") &&
      line?.getBoundingClientRect().width > 100
    );
  });
  await page.locator("html.is-loaded").waitFor({ state: "attached" });
  const frames = new Set([await heroFrame(page)]);
  for (const top of [750, 1500]) {
    await page.mouse.wheel(0, 750);
    await page.waitForFunction((target) => scrollY >= target - 20, top);
    frames.add(await heroFrame(page));
  }
  assert.equal(
    frames.size,
    3,
    "The building must advance through three distinct frames",
  );
  assert.deepEqual([...modules], ["/src/pages/Home.jsx"]);
  await page.close();
});

test("production pages and interactions", async (t) => {
  const server = await preview({ preview: { port: 0, host: "127.0.0.1" } });
  t.after(() => server.close());
  const baseURL = "http://127.0.0.1:" + server.httpServer.address().port;
  const browser = await chromium.launch(chromeOptions);
  t.after(() => browser.close());

  // Reproduce ERR_BLOCKED_BY_CLIENT both before and after React hydration.
  for (const blocked of ["**/media/assets/motion.js", "**/assets/index-*.js"]) {
    const fallback = await browser.newPage({ baseURL });
    await fallback.route(blocked, (route) => route.abort("blockedbyclient"));
    await fallback.goto("/");
    await fallback
      .locator("html.static-page")
      .waitFor({ state: "attached", timeout: 6000 });
    await fallback
      .locator(".hero__media img")
      .evaluate((image) => image.decode());
    assert.ok(
      await fallback.evaluate(() => {
        const center = document.elementFromPoint(
          innerWidth / 2,
          innerHeight / 2,
        );
        return Boolean(center?.closest(".hero"));
      }),
      "The hero must be uncovered after a blocked script",
    );
    assert.equal(await fallback.locator(".loader").isVisible(), false);
    if (blocked.includes("motion")) {
      await fallback.locator("header button").click();
      await fallback.locator('.menu__link[href="/about/"]').waitFor();
      await fallback.keyboard.press("Escape");
      await fallback.locator("#site-menu").waitFor({ state: "hidden" });
    }
    await fallback.close();
    t.diagnostic("Recovered from a blocked request for " + blocked);
  }

  const errors = [];
  async function openPage(mobile = false) {
    const page = await browser.newPage({
      baseURL,
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1280, height: 800 },
      isMobile: mobile,
      hasTouch: mobile,
      deviceScaleFactor: mobile ? 3 : 1,
    });
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("response", (res) => {
      if (res.status() >= 400) errors.push(res.url());
    });
    page.on("request", (req) => {
      if (
        req.method() === "POST" ||
        (/^https?:/.test(req.url()) && !req.url().startsWith(baseURL + "/"))
      )
        errors.push(req.url());
    });
    return page;
  }
  async function ready(page, path) {
    await page.waitForURL(baseURL + path);
    await page
      .locator("html.is-ready.is-loaded")
      .waitFor({ state: "attached" });
    assert.equal(await page.title(), routes[path].title);
    assert.equal(await page.locator("main").count(), 1);
    assert.equal(await page.locator("footer").count(), 1);
  }
  async function hero(page, touch = false) {
    await page.goto("/");
    await ready(page, "/");
    await page.locator("canvas.hero__video.is-drawn").waitFor();
    const firstFrame = await heroFrame(page);
    if (touch) {
      const cdp = await page.context().newCDPSession(page);
      for (let swipe = 0; swipe < 4; swipe++) {
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchStart",
          touchPoints: [{ x: 180, y: 550 }],
        });
        for (let y = 500; y >= 200; y -= 50) {
          await cdp.send("Input.dispatchTouchEvent", {
            type: "touchMove",
            touchPoints: [{ x: 180, y }],
          });
        }
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchEnd",
          touchPoints: [],
        });
      }
      await cdp.detach();
    } else {
      await page.mouse.move(180, 450);
      await page.mouse.wheel(0, 1100);
    }
    await page.waitForFunction(
      () =>
        (document.querySelector(".page-scroll") || document.scrollingElement)
          .scrollTop > 600,
    );
    await page.waitForFunction(
      () =>
        getComputedStyle(document.querySelector(".hero__cta")).visibility ===
        "visible",
    );
    assert.ok(
      (await heroFrame(page)) !== firstFrame,
      "Hero image sequence should advance on scroll",
    );
  }
  const page = await openPage();
  await hero(page);
  await page.locator("header button").click();
  await page.locator('.menu__link[href="/about/"]').click();
  await ready(page, "/about/");
  for (const path of Object.keys(routes).slice(2)) {
    await page.goto(path);
    await ready(page, path);
    if (path === "/contact/") {
      await page.locator("#enquiry button[type=submit]").click();
      await page
        .locator("#enquiry [aria-invalid=true]")
        .first()
        .waitFor({ state: "attached" });
    }
    if (path === "/projects/kesar-haveli/") {
      await page.locator('button[aria-controls="register-interest"]').click();
      await page.locator("dialog[open]").waitFor();
      await page.keyboard.press("Escape");
      await page.locator("dialog[open]").waitFor({ state: "detached" });
    }
    t.diagnostic("Checked " + path);
  }
  await page.close();
  const mobile = await openPage(true);
  const mobileFrames = [];
  mobile.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (
      path.includes("/video/hero/") &&
      path !== "/media/video/hero/v4/640/f_000.webp"
    ) {
      mobileFrames.push(path);
    }
  });
  // Simulate startup falling back to the poster before the animation arrives.
  let releaseMotion;
  const motionReady = new Promise((resolve) => {
    releaseMotion = resolve;
  });
  await mobile.route("**/media/assets/motion.js", async (route) => {
    await motionReady;
    await route.continue();
  });
  const mobileHero = hero(mobile, true);
  try {
    await mobile.locator("html.static-page").waitFor({ state: "attached" });
  } finally {
    releaseMotion();
  }
  await mobileHero;
  assert.ok(mobileFrames.length > 0);
  assert.ok(mobileFrames.every((path) => path.includes("/mobile/portrait/")));
  await mobile.close();
  assert.deepEqual(errors, []);
});
