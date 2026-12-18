/* 单证通关 · 离线缓存 Service Worker
 * 首次联网打开后，把 7 个页面、题库、实操脚本和图标全部缓存到手机；
 * 之后没有网络也能继续看手册、刷题、用实操工作台。
 */
const VERSION = "danzheng-v3";
const CORE = [
  "./",
  "./index.html",
  "./00_开始这里.html",
  "./01_备考指南.html",
  "./02_零基础学习手册.html",
  "./03_题库与真题练习.html",
  "./04_单证实操工作台.html",
  "./05_考前冲刺速查.html",
  "./06_推荐书单.html",
  "./manifest.webmanifest",
  "./assets/style.css",
  "./assets/mobile.css",
  "./assets/app.js",
  "./assets/quiz.js",
  "./assets/practice.js",
  "./assets/quiz-data-1.js",
  "./assets/quiz-data-2.js",
  "./assets/quiz-data-3.js",
  "./assets/icon-180.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(CORE.map((url) => new Request(new URL(url, self.location.href), { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 页面导航：在线时优先取最新版并顺手更新缓存；断网时回退到缓存。
async function networkFirst(request) {
  const cache = await caches.open(VERSION);
  const url = new URL(request.url);
  const cacheKey = url.origin + url.pathname;
  try {
    const response = await fetch(request, { cache: "no-cache" });
    if (response && response.ok) cache.put(cacheKey, response.clone());
    return response;
  } catch (err) {
    const cached = (await cache.match(cacheKey)) || (await cache.match(request, { ignoreSearch: true }));
    if (cached) return cached;
    if (request.mode === "navigate") {
      const fallback = await cache.match("./index.html");
      if (fallback) return fallback;
    }
    throw err;
  }
}

// 静态资源：缓存优先；缓存里没有再去网络取并补进缓存。
async function cacheFirst(request) {
  const cache = await caches.open(VERSION);
  const cached = await cache.match(request, { ignoreSearch: true });
  if (cached) return cached;
  const response = await fetch(request);
  if (response && response.ok) cache.put(request, response.clone());
  return response;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(networkFirst(request));
  } else {
    event.respondWith(cacheFirst(request));
  }
});
