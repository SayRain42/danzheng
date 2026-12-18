/* 单证通关 · 全站通用交互 */
(function () {
  "use strict";

  var STORAGE_KEY = "dz_quiz_stats_v1";

  // 触屏设备标记（iPhone / iPad）：供 CSS 与提示文案使用
  var coarse = false;
  try { coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches; } catch (e) {}
  if (coarse) document.documentElement.classList.add("is-touch");

  function readStats() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var s = raw ? JSON.parse(raw) : {};
      return {
        answered: s.answered || 0,
        correct: s.correct || 0,
        seen: s.seen || {},
        wrong: s.wrong || {},
        bookmarks: s.bookmarks || {},
        byChapter: s.byChapter || {}
      };
    } catch (e) {
      return { answered: 0, correct: 0, seen: {}, wrong: {}, bookmarks: {}, byChapter: {} };
    }
  }

  // 顶部阅读进度
  var bar = document.getElementById("read-progress");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "read-progress";
    document.body.appendChild(bar);
  }
  function updateProgress() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    bar.style.width = Math.min(100, Math.max(0, p)) + "%";
    var top = document.querySelector(".to-top");
    if (top) top.classList.toggle("show", h.scrollTop > 500);
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  // 移动端菜单
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  function setNavOpen(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "✕ 关闭" : "☰ 目录";
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      setNavOpen(!nav.classList.contains("open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("a")) setNavOpen(false);
    });
    document.addEventListener("click", function (e) {
      if (!nav.classList.contains("open")) return;
      if (e.target && e.target.closest && (e.target.closest(".site-nav") || e.target.closest(".nav-toggle"))) return;
      setNavOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) setNavOpen(false);
    });
  }

  // 当前页高亮（顶部导航 + 手机底部快捷导航）
  var page = document.body.getAttribute("data-page");
  if (page) {
    document.querySelectorAll(".site-nav a").forEach(function (a) {
      if (a.getAttribute("data-page") === page) a.classList.add("active");
    });
    var tabPage = { home: "home", guide: "home", books: "home", learn: "learn", quiz: "quiz", practice: "practice", sprint: "sprint" }[page];
    if (tabPage) {
      document.querySelectorAll(".mobile-tabbar a").forEach(function (a) {
        if (a.getAttribute("data-tab") === tabPage) {
          a.classList.add("active");
          a.setAttribute("aria-current", "page");
        }
      });
    }
  }

  // 返回顶部
  var topBtn = document.querySelector(".to-top");
  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 首页学习数据
  var s = readStats();
  var seenCount = Object.keys(s.seen).length;
  var acc = s.answered > 0 ? Math.round((s.correct / s.answered) * 100) : 0;
  document.querySelectorAll("[data-stat='seen']").forEach(function (el) { el.textContent = seenCount; });
  document.querySelectorAll("[data-stat='accuracy']").forEach(function (el) { el.textContent = s.answered > 0 ? acc + "%" : "—"; });
  document.querySelectorAll("[data-stat='wrong']").forEach(function (el) { el.textContent = Object.keys(s.wrong).length; });
  document.querySelectorAll("[data-stat='bookmarks']").forEach(function (el) { el.textContent = Object.keys(s.bookmarks).length; });

  // 章节页脚：根据 data-chapter 给题库链接带上章节参数
  document.querySelectorAll("[data-quiz-ch]").forEach(function (a) {
    var ch = a.getAttribute("data-quiz-ch");
    if (ch) a.setAttribute("href", "03_题库与真题练习.html?ch=" + ch);
  });

  // 手机端：宽表格可左右滑动，自动加一行提示（仅对真正溢出的表格）
  function addTableHints() {
    if (window.innerWidth > 760) return;
    document.querySelectorAll(".table-wrap").forEach(function (wrap) {
      if (wrap.offsetParent === null) return;
      var table = wrap.querySelector("table");
      if (!table) return;
      if (table.scrollWidth <= wrap.clientWidth + 4) return;
      var prev = wrap.previousElementSibling;
      if (prev && prev.classList && prev.classList.contains("table-hint")) return;
      var hint = document.createElement("div");
      hint.className = "table-hint";
      hint.innerHTML = '<span aria-hidden="true">↔</span> 表格可左右滑动，查看完整内容';
      wrap.parentNode.insertBefore(hint, wrap);
    });
  }
  addTableHints();

  // 静态“看答案”折叠框：点击摘要即可；不拦截键盘，保持原生可访问性
})();

// PWA：在 https 或本机 localhost 下注册 Service Worker（离线缓存见 sw.js；file:// 打开时自动跳过）
(function () {
  if (!("serviceWorker" in navigator)) return;
  var isSecure = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (!isSecure) return;
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./sw.js").catch(function (err) {
      if (window.console) console.warn("Service Worker 注册失败：", err);
    });
  });
})();
