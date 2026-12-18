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

  // ================= 阅读位置记忆（学习手册） =================
  // 在手册页滚动时把“当前读到的小节 + 小节内偏移”存到本机 localStorage；
  // 再打开手册（或从题库点“继续学习”）时自动回到原位置。
  var READING_KEY = "dz_reading_v1";
  var LEARN_FILE = "02_零基础学习手册.html";

  function readReading() {
    try {
      var r = JSON.parse(localStorage.getItem(READING_KEY) || "null");
      if (!r || typeof r !== "object" || !r.ts) return null;
      return r;
    } catch (e) { return null; }
  }
  function writeReading(pos) {
    try { localStorage.setItem(READING_KEY, JSON.stringify(pos)); } catch (e) {}
  }
  function cleanText(t) {
    return String(t == null ? "" : t).replace(/\s+/g, " ").trim();
  }
  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function chapterLabel(chNo) {
    if (/^\d+$/.test(chNo || "")) return "第 " + parseInt(chNo, 10) + " 章";
    return chNo === "A" ? "附录" : String(chNo || "");
  }
  function readingLabel(pos) {
    if (!pos) return "";
    if (!pos.ch) return "学习手册开头";
    var base = chapterLabel(pos.chNo);
    if (pos.sec) return base + " · " + pos.sec;
    return pos.chTitle ? base + " · " + pos.chTitle : base;
  }
  function readingHref(pos) {
    return pos ? LEARN_FILE + "?resume=1" : LEARN_FILE + "#ch1";
  }
  window.DZReading = { get: readReading, label: readingLabel, href: readingHref };

  function scrollInstant(y) {
    var root = document.documentElement;
    var old = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    // 必须用 behavior:"instant"：只改 CSS 再立刻恢复，部分浏览器（Chrome/Edge）
    // 会把刚设置的滚动目标按页面默认的 smooth 做补间，导致“从头开始”慢慢滑回去。
    try {
      window.scrollTo({ top: y, left: 0, behavior: "instant" });
    } catch (e) {
      window.scrollTo(0, y);
    }
    root.style.scrollBehavior = old;
  }

  function initReadingTracker() {
    var chapterEls = Array.prototype.slice.call(document.querySelectorAll(".chapter"));
    if (!chapterEls.length) return;
    var headings = [];
    chapterEls.forEach(function (chap) {
      var chNoEl = chap.querySelector(".chapter-no");
      var head = chap.querySelector(".chapter-head");
      var h2 = chap.querySelector(".chapter-head h2");
      var chNo = chNoEl ? cleanText(chNoEl.textContent) : "";
      var chTitle = h2 ? cleanText(h2.textContent) : "";
      headings.push({ el: head || h2 || chap, ch: chap.id, chNo: chNo, chTitle: chTitle, secIdx: -1, sec: "" });
      Array.prototype.slice.call(chap.querySelectorAll("h3")).forEach(function (h3, i) {
        headings.push({ el: h3, ch: chap.id, chNo: chNo, chTitle: chTitle, secIdx: i, sec: cleanText(h3.textContent) });
      });
    });

    function pageY() {
      return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    }
    function currentPosition() {
      var y = pageY();
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      // 以“视口上方约 1/4 处”为阅读基准线：基准线上方最近的小节就是正在读的小节
      var line = y + Math.min(180, Math.max(96, window.innerHeight * 0.26));
      var best = null;
      for (var i = 0; i < headings.length; i++) {
        var h = headings[i];
        var top = h.el.getBoundingClientRect().top + y;
        if (top <= line + 1) best = h; else break;
      }
      var pct = Math.round(Math.min(100, Math.max(0, y / max * 100)));
      if (!best) {
        return { v: 1, ch: "", chNo: "", chTitle: "", secIdx: -1, sec: "", off: 0, y: Math.round(y), pct: pct, ts: Date.now() };
      }
      var hTop = best.el.getBoundingClientRect().top + y;
      return {
        v: 1, ch: best.ch, chNo: best.chNo, chTitle: best.chTitle, secIdx: best.secIdx, sec: best.sec,
        off: Math.round(y - hTop), y: Math.round(y), pct: pct, ts: Date.now()
      };
    }
    function findHeading(pos) {
      if (!pos.ch) return null;
      var chap = document.getElementById(pos.ch);
      if (!chap) return null;
      if (pos.secIdx >= 0) {
        var h3s = chap.querySelectorAll("h3");
        var idx = pos.secIdx;
        var h3 = h3s[idx];
        // 优先按小节标题匹配（防止以后内容增删导致序号变化），其次按序号
        if (pos.sec) {
          for (var i = 0; i < h3s.length; i++) {
            if (cleanText(h3s[i].textContent) === pos.sec) return h3s[i];
          }
        }
        if (h3) return h3;
      }
      return chap.querySelector(".chapter-head") || chap;
    }
    function restorePosition(pos) {
      if (!pos) return false;
      var target = findHeading(pos);
      var y;
      if (target) {
        y = target.getBoundingClientRect().top + pageY() + (Number(pos.off) || 0);
      } else if (typeof pos.y === "number") {
        y = pos.y;
      } else {
        return false;
      }
      var max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      y = Math.min(max, Math.max(0, Math.round(y)));
      scrollInstant(y);
      return true;
    }

    var toastEl = null, toastTimer = null;
    function hideToast() {
      if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
      if (toastEl && toastEl.parentNode) toastEl.parentNode.removeChild(toastEl);
      toastEl = null;
    }
    function showResumeToast(pos) {
      hideToast();
      toastEl = document.createElement("div");
      toastEl.className = "resume-toast";
      toastEl.setAttribute("role", "status");
      toastEl.innerHTML =
        '<span class="resume-toast-ico" aria-hidden="true">📖</span>' +
        '<span class="resume-toast-text"><b>已回到上次读到的地方</b><small>' + escHtml(readingLabel(pos)) + '</small></span>' +
        '<button type="button" class="resume-toast-top">从头开始</button>' +
        '<button type="button" class="resume-toast-close" aria-label="关闭提示">×</button>';
      document.body.appendChild(toastEl);
      toastEl.querySelector(".resume-toast-top").addEventListener("click", function () {
        hideToast();
        scrollInstant(0);
        saveNow();
      });
      toastEl.querySelector(".resume-toast-close").addEventListener("click", hideToast);
      toastTimer = setTimeout(hideToast, 9000);
    }

    var tracking = false, saveTimer = 0;
    function saveNow() {
      if (!tracking) return;
      writeReading(currentPosition());
    }
    function scheduleSave() {
      if (!tracking || saveTimer) return;
      saveTimer = setTimeout(function () { saveTimer = 0; saveNow(); }, 180);
    }

    var saved = readReading();
    var forceResume = false;
    try { forceResume = new URLSearchParams(location.search).get("resume") === "1"; } catch (e) {}
    var hasHash = !!location.hash && location.hash.length > 1;
    try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
    // 从别的页面点“继续学习”/普通链接进来：恢复上次位置；
    // 若链接带了明确章节锚点（如 #ch3），以锚点为准。
    if (saved && (forceResume || !hasHash)) {
      if (restorePosition(saved)) {
        if (forceResume) {
          try { history.replaceState(null, "", location.pathname); } catch (e) {}
        }
        if ((saved.y || 0) > 40) showResumeToast(saved);
      }
    }

    tracking = true;
    window.addEventListener("scroll", scheduleSave, { passive: true });
    window.addEventListener("resize", scheduleSave);
    window.addEventListener("pagehide", function () {
      if (saveTimer) { clearTimeout(saveTimer); saveTimer = 0; }
      saveNow();
    });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") {
        if (saveTimer) { clearTimeout(saveTimer); saveTimer = 0; }
        saveNow();
      }
    });
  }

  if (page === "learn") initReadingTracker();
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
