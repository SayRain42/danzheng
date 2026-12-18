/* 单证通关 · 题库引擎
   快捷键：A–E / 1–5 选择；Enter 提交，已提交则下一题；
           Space 提交并看答案 / 收起或展开解析（未选答案时先提示）；
           ← → 上一题/下一题；S 收藏（避免与选项 B 冲突）；Esc 返回设置。
*/
(function () {
  "use strict";

  var QUESTIONS = window.QUIZ_QUESTIONS || [];
  var CHAPTERS = window.QUIZ_CHAPTERS || [];
  var STORAGE_KEY = "dz_quiz_stats_v1";
  var TYPE_NAME = { single: "单选题", multi: "多选题", judge: "判断题" };
  var TYPE_RULE = {
    single: "选出唯一正确答案",
    multi: "全部选对才得分，少选、错选、多选均不得分",
    judge: "判断下列说法是否正确"
  };
  // 触屏设备（iPhone / iPad）或窄窗口（≤760px，手机版布局）：按钮不显示键盘快捷键字样，改用触屏提示
  var TOUCH = false;
  try {
    TOUCH = window.innerWidth <= 760 || !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  } catch (e) {}
  var state = {
    mode: "chapter",
    chapter: 1,
    type: "all",
    count: 10,
    list: [],
    idx: 0,
    selected: {},
    submitted: false,
    fbHidden: false,
    hintShown: false,
    resultMap: {},
    startTime: 0,
    timer: null,
    results: []
  };

  var $ = function (sel) { return document.querySelector(sel); };
  var $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function letter(i) { return String.fromCharCode(65 + i); }
  function keysOf(obj) { return Object.keys(obj); }
  function arrayEq(a, b) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function defaultStats() {
    return { answered: 0, correct: 0, seen: {}, wrong: {}, bookmarks: {}, byChapter: {} };
  }
  function readStats() {
    try {
      var s = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      var d = defaultStats();
      d.answered = s.answered || 0;
      d.correct = s.correct || 0;
      d.seen = s.seen || {};
      d.wrong = s.wrong || {};
      d.bookmarks = s.bookmarks || {};
      d.byChapter = s.byChapter || {};
      return d;
    } catch (e) { return defaultStats(); }
  }
  function writeStats(s) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch (e) {}
  }
  var stats = readStats();

  function chapterName(id) {
    var c = CHAPTERS.filter(function (x) { return x.id === id; })[0];
    return c ? c.name : "第" + id + "章";
  }
  function typeName(t) { return TYPE_NAME[t] || t; }
  function answerText(arr) {
    if (!arr || !arr.length) return "未作答";
    return arr.map(function (x) { return x + "." + ""; }).join(" ");
  }
  function answerWithOptions(q, arr) {
    if (!arr || !arr.length) return "未作答";
    return arr.map(function (x) {
      var i = x.charCodeAt(0) - 65;
      return x + ". " + (q.options[i] || "");
    }).join("；");
  }

  // ---------- DOM ----------
  var home = $("#quiz-home"), play = $("#quiz-play"), result = $("#quiz-result");
  if (!home || !play || !result) return;
  var chapterSel = $("#quiz-chapter"), typeSel = $("#quiz-type"), countSel = $("#quiz-count");
  var chapterField = $("#field-chapter");
  var startBtn = $("#start-quiz"), msg = $("#quiz-message");
  var mini = $("#quiz-home-stats");
  var qMeta = $("#q-meta"), qStem = $("#q-stem"), qOptions = $("#q-options"), qFeedback = $("#q-feedback");
  var qActions = $("#q-actions"), qCounter = $("#quiz-counter"), qProgress = $("#quiz-progress-fill");
  var qTimer = $("#quiz-timer"), qTypeRule = $("#q-type-rule");
  var btnSubmit = $("#btn-submit"), btnReveal = $("#btn-reveal"), btnPrev = $("#btn-prev"),
      btnNext = $("#btn-next"), btnBookmark = $("#btn-bookmark"), btnFinish = $("#btn-finish");

  // ---------- 继续上次学习（阅读位置由 app.js 的 DZReading 提供） ----------
  function resumeInfo() {
    try {
      var r = window.DZReading ? window.DZReading.get() : null;
      // 只在真的读过一点（离开过顶部）时才算“上次学习”，避免刚打开就离开也弹续学
      return r && Number(r.y) > 40 ? r : null;
    } catch (e) { return null; }
  }
  function resumeHref() {
    var r = resumeInfo();
    if (window.DZReading) return window.DZReading.href(r);
    return "02_零基础学习手册.html";
  }
  function resumeLabel() {
    var r = resumeInfo();
    if (r && window.DZReading) return window.DZReading.label(r);
    return "";
  }
  function renderHomeResume() {
    var slot = document.getElementById("resume-home-slot");
    if (!slot) return;
    var r = resumeInfo();
    if (!r) { slot.hidden = true; slot.innerHTML = ""; return; }
    slot.hidden = false;
    slot.innerHTML =
      '<a class="resume-banner" href="' + esc(resumeHref()) + '">' +
      '<span class="resume-banner-ico" aria-hidden="true">📖</span>' +
      '<span class="resume-banner-text"><b>继续上次学习</b><small>' + esc(resumeLabel()) + '</small></span>' +
      '<span class="resume-banner-go">一键返回 →</span>' +
      '</a>';
  }
  function updateResumeLinks() {
    var r = resumeInfo();
    $$("[data-resume-link]").forEach(function (a) {
      a.setAttribute("href", resumeHref());
      var main = a.querySelector(".resume-learn-main");
      var sub = a.querySelector(".resume-learn-sub");
      if (main) main.textContent = r ? "📖 继续学习" : "📖 去学习手册";
      if (sub) sub.textContent = r ? resumeLabel() : "从第 1 章开始读";
      if (a.id === "q-resume-link") {
        a.textContent = r ? "📖 继续学习" : "📖 去学习手册";
        a.setAttribute("title", r ? "回到上次读到：" + resumeLabel() : "打开学习手册");
        a.setAttribute("aria-label", r ? "继续上次学习：" + resumeLabel() : "打开学习手册");
      }
    });
  }
  renderHomeResume();
  updateResumeLinks();
  window.addEventListener("pageshow", function () {
    renderHomeResume();
    updateResumeLinks();
  });

  // 初始化下拉
  CHAPTERS.forEach(function (c) {
    var o = document.createElement("option");
    o.value = c.id; o.textContent = "第" + c.id + "章 · " + c.name;
    chapterSel.appendChild(o);
  });

  function updateHomeStats() {
    var seen = keysOf(stats.seen).length;
    var acc = stats.answered ? Math.round(stats.correct / stats.answered * 100) : 0;
    if (mini) {
      mini.innerHTML =
        '<span>题库共 <b>' + QUESTIONS.length + '</b> 题</span>' +
        '<span>已练 <b>' + seen + '</b> 题</span>' +
        '<span>累计正确率 <b>' + (stats.answered ? acc + "%" : "—") + '</b></span>' +
        '<span>错题本 <b>' + keysOf(stats.wrong).length + '</b> 题</span>' +
        '<span>收藏 <b>' + keysOf(stats.bookmarks).length + '</b> 题</span>';
    }
  }
  updateHomeStats();

  function setMode(mode) {
    state.mode = mode;
    $$(".mode-btn").forEach(function (b) {
      var on = b.getAttribute("data-mode") === mode;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    chapterField.style.display = mode === "chapter" ? "" : "none";
    if (msg) msg.textContent = "";
  }
  $$(".mode-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      var m = b.getAttribute("data-mode");
      setMode(m);
      applyModeDefaults(m);
      b.blur();
    });
  });
  function applyModeDefaults(mode) {
    if (!countSel) return;
    if (mode === "mock") { state.count = 80; countSel.value = "80"; }
    else if (mode === "real") { state.count = 0; countSel.value = "0"; }
  }
  chapterSel.addEventListener("change", function () { state.chapter = parseInt(chapterSel.value, 10) || 1; });
  typeSel.addEventListener("change", function () { state.type = typeSel.value; });
  countSel.addEventListener("change", function () { state.count = parseInt(countSel.value, 10) || 0; });

  function showPanel(which) {
    home.hidden = which !== "home";
    play.hidden = which !== "play";
    result.hidden = which !== "result";
    // 手机端答题时：隐藏底部 Tab，显示固定在底部的答题操作条
    document.body.classList.toggle("quiz-playing", which === "play");
  }
  function stopTimer() {
    if (state.timer) { clearInterval(state.timer); state.timer = null; }
  }
  function startTimer() {
    stopTimer();
    state.startTime = Date.now();
    if (qTimer) qTimer.textContent = "00:00";
    state.timer = setInterval(function () {
      if (qTimer) qTimer.textContent = fmtTime((Date.now() - state.startTime) / 1000);
    }, 1000);
  }

  function filterByMode(mode) {
    var list = QUESTIONS.slice();
    if (mode === "chapter") {
      list = list.filter(function (q) { return q.ch === state.chapter; });
    } else if (mode === "real") {
      list = list.filter(function (q) { return /真题/.test(q.source || ""); });
    } else if (mode === "mock") {
      list = list.filter(function (q) { return /全真模拟/.test(q.source || ""); });
    } else if (mode === "wrong") {
      list = list.filter(function (q) { return !!stats.wrong[q.id]; });
    } else if (mode === "bookmark") {
      list = list.filter(function (q) { return !!stats.bookmarks[q.id]; });
    }
    if (state.type !== "all") list = list.filter(function (q) { return q.type === state.type; });
    return list;
  }

  function startQuiz(mode) {
    if (mode) state.mode = mode;
    var pool = filterByMode(state.mode);
    if (!pool.length) {
      var hints = {
        wrong: "错题本还是空的：先做几组题，答错的题会自动收进来。",
        bookmark: "收藏夹还是空的：做题时点“收藏”按钮（电脑上也可按 S 键）即可加入。",
        real: "当前筛选条件下没有真题改编题，请把题型改为“全部”再试。",
        mock: "当前筛选条件下没有全真模拟题，请把题型改为“全部”再试。",
        chapter: "这一章暂时没有符合筛选条件的题目，换个题型或章节试试。"
      };
      if (msg) msg.textContent = hints[state.mode] || "没有符合条件的题目。";
      return;
    }
    pool = shuffle(pool);
    if (state.count > 0) pool = pool.slice(0, state.count);
    state.list = pool;
    state.idx = 0;
    state.selected = {};
    state.submitted = false;
    state.fbHidden = false;
    state.hintShown = false;
    state.resultMap = {};
    state.results = [];
    startTimer();
    showPanel("play");
    renderQuestion();
    window.scrollTo({ top: play.getBoundingClientRect().top + window.scrollY - 86, behavior: "smooth" });
  }
  startBtn.addEventListener("click", function () { startQuiz(state.mode); startBtn.blur(); });

  function currentQ() { return state.list[state.idx]; }
  function currentResult() { return state.resultMap[currentQ().id]; }

  function renderQuestion() {
    var q = currentQ();
    if (!q) return;
    var res = currentResult();
    if (res) {
      state.submitted = true;
      state.selected = {};
      res.user.forEach(function (x) { state.selected[x] = true; });
    } else {
      state.submitted = false;
      state.selected = {};
    }
    qCounter.textContent = "第 " + (state.idx + 1) + " / " + state.list.length + " 题";
    qProgress.style.width = ((state.idx) / state.list.length * 100) + "%";
    qMeta.innerHTML =
      '<span class="tag tag-gold">' + esc(chapterName(q.ch)) + '</span>' +
      '<span class="tag">' + esc(typeName(q.type)) + '</span>' +
      '<span class="tag ' + (/真题/.test(q.source || "") ? "tag-coral" : "tag-blue") + '">' + esc(q.source || "原创") + '</span>' +
      '<span class="tag tag-gray">' + esc(q.difficulty || "基础") + '</span>';
    qTypeRule.textContent = TYPE_RULE[q.type] || "";
    qStem.textContent = q.stem;
    qOptions.innerHTML = "";
    q.options.forEach(function (opt, i) {
      var k = letter(i);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "q-option";
      btn.setAttribute("data-key", k);
      btn.innerHTML = '<span class="key">' + k + '</span><span class="opt-text">' + esc(opt) + '</span>';
      if (state.selected[k]) btn.classList.add("selected");
      if (state.submitted) {
        btn.classList.add("locked");
        if (!state.fbHidden) {
          var isAns = q.answer.indexOf(k) !== -1;
          var isSel = !!state.selected[k];
          if (isAns) btn.classList.add("correct");
          else if (isSel) btn.classList.add("wrong");
          else btn.classList.add("dim");
        }
      }
      btn.addEventListener("click", function () {
        selectOption(k);
        btn.blur();
      });
      qOptions.appendChild(btn);
    });
    // 按钮状态
    btnSubmit.disabled = state.submitted;
    btnReveal.disabled = false;
    btnReveal.textContent = state.submitted
      ? (state.fbHidden ? (TOUCH ? "展开解析" : "展开答案 (Space)") : (TOUCH ? "收起解析" : "收起答案 (Space)"))
      : (TOUCH ? "看答案" : "直接看答案 (Space)");
    btnPrev.disabled = state.idx === 0;
    btnNext.hidden = !(state.submitted && state.idx < state.list.length - 1);
    btnFinish.hidden = !(state.submitted && state.idx === state.list.length - 1);
    if (TOUCH) {
      btnSubmit.textContent = "提交答案";
      btnNext.textContent = "下一题 →";
      btnFinish.textContent = "交卷看成绩";
      btnPrev.textContent = "← 上一题";
    }
    btnBookmark.textContent = (stats.bookmarks[q.id] ? "★ 已收藏" : "☆ 收藏") + (TOUCH ? "" : " (S)");
    btnBookmark.setAttribute("aria-pressed", stats.bookmarks[q.id] ? "true" : "false");
    if (state.submitted && !state.fbHidden) {
      renderFeedback(q, res);
    } else {
      qFeedback.hidden = true;
      qFeedback.innerHTML = "";
    }
  }

  function selectOption(k) {
    if (state.submitted) return;
    if (state.hintShown) {
      state.hintShown = false;
      qFeedback.hidden = true;
      qFeedback.innerHTML = "";
    }
    var q = currentQ();
    if (q.type === "multi") {
      if (state.selected[k]) delete state.selected[k]; else state.selected[k] = true;
    } else {
      state.selected = {};
      state.selected[k] = true;
    }
    $$(".q-option").forEach(function (b) {
      b.classList.toggle("selected", !!state.selected[b.getAttribute("data-key")]);
    });
  }
  function selectedArr() { return keysOf(state.selected).sort(); }
  function isCorrect(q, user) {
    var a = user.slice().sort(), b = q.answer.slice().sort();
    return arrayEq(a, b);
  }

  function recordResult(q, user, correct, skipped) {
    var res = { q: q, user: user, correct: correct, skipped: !!skipped };
    state.resultMap[q.id] = res;
    state.results.push(res);
    stats.answered++;
    if (correct) stats.correct++;
    stats.seen[q.id] = true;
    if (!stats.byChapter[q.ch]) stats.byChapter[q.ch] = { answered: 0, correct: 0 };
    stats.byChapter[q.ch].answered++;
    if (correct) stats.byChapter[q.ch].correct++;
    if (correct) { delete stats.wrong[q.id]; }
    else { stats.wrong[q.id] = true; }
    writeStats(stats);
    updateHomeStats();
  }

  function submitQuestion(revealOnly) {
    if (state.submitted) return;
    state.hintShown = false;
    state.fbHidden = false;
    var q = currentQ();
    var user = selectedArr();
    var correct = isCorrect(q, user);
    var skipped = revealOnly || user.length === 0;
    recordResult(q, user, correct, skipped);
    state.submitted = true;
    renderQuestion();
    var fb = qFeedback;
    if (fb && fb.scrollIntoView) {
      var r = fb.getBoundingClientRect();
      if (r.bottom > window.innerHeight) fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
  function renderFeedback(q, res) {
    var correct = res.correct;
    var verdict;
    if (correct) verdict = "回答正确";
    else if (res.skipped && !res.user.length) verdict = "未作答 · 已显示答案";
    else if (q.type === "multi") {
      var missing = q.answer.filter(function (x) { return res.user.indexOf(x) === -1; });
      verdict = missing.length ? "少选 · 本题不得分" : "错选 · 本题不得分";
    } else verdict = "回答错误";
    qFeedback.hidden = false;
    qFeedback.className = "feedback " + (correct ? "ok" : "bad");
    var nextHint = TOUCH
      ? '<div class="explain muted touch-next-hint" style="font-size:13px">点下方「' + (state.idx < state.list.length - 1 ? "下一题" : "交卷看成绩") + '」继续</div>'
      : '<div class="explain muted kbd-hint" style="font-size:13px">按 <kbd>→</kbd> 下一题 · <kbd>S</kbd> 收藏 · <kbd>Esc</kbd> 返回设置</div>';
    qFeedback.innerHTML =
      '<div class="verdict">' + (correct ? "✓ " : "✕ ") + esc(verdict) + '</div>' +
      '<div class="explain"><b>你的答案：</b>' + esc(res.user.length ? res.user.join("、") : "未作答") +
      '　<b>正确答案：</b><span class="en">' + esc(q.answer.join("、")) + '</span><br>' +
      '<b>解析：</b>' + q.explain + '</div>' +
      nextHint;
  }

  function nextQuestion() {
    if (!state.submitted) return;
    if (state.idx < state.list.length - 1) {
      state.idx++;
      state.fbHidden = false;
      state.hintShown = false;
      renderQuestion();
      var card = $(".question-card");
      if (card) {
        var y = card.getBoundingClientRect().top + window.scrollY - 90;
        if (window.scrollY > y + 40) window.scrollTo({ top: y, behavior: "smooth" });
      }
    } else {
      finishQuiz();
    }
  }
  function prevQuestion() {
    if (state.idx > 0) {
      state.idx--;
      state.fbHidden = false;
      state.hintShown = false;
      renderQuestion();
    }
  }
  function toggleFeedback() {
    if (!state.submitted) return;
    state.fbHidden = !state.fbHidden;
    renderQuestion();
  }
  function showSpaceHint() {
    state.hintShown = true;
    qFeedback.hidden = false;
    qFeedback.className = "feedback";
    qFeedback.innerHTML = TOUCH
      ? '<div class="verdict">先选一个答案，再点「提交答案」核对</div>' +
        '<div class="explain">点选项选择答案（多选题可点多个）；如果完全不会，也可以点「看答案」（该题会记为未作答）。</div>'
      : '<div class="verdict">先选一个答案，再按 Space 核对</div>' +
        '<div class="explain">按 <kbd>A</kbd>–<kbd>E</kbd> 或 <kbd>1</kbd>–<kbd>5</kbd> 选择答案；如果完全不会，也可以点“直接看答案”（该题会记为未作答）。</div>';
  }
  function toggleBookmark() {
    var q = currentQ();
    if (!q) return;
    if (stats.bookmarks[q.id]) delete stats.bookmarks[q.id];
    else stats.bookmarks[q.id] = true;
    writeStats(stats);
    updateHomeStats();
    btnBookmark.textContent = (stats.bookmarks[q.id] ? "★ 已收藏" : "☆ 收藏") + (TOUCH ? "" : " (S)");
    btnBookmark.setAttribute("aria-pressed", stats.bookmarks[q.id] ? "true" : "false");
  }

  function finishQuiz() {
    stopTimer();
    var total = state.results.length;
    var correct = state.results.filter(function (r) { return r.correct; }).length;
    var wrong = state.results.filter(function (r) { return !r.correct; });
    var sec = (Date.now() - state.startTime) / 1000;
    var score = total ? Math.round(correct / total * 100) : 0;
    var title = score >= 90 ? "稳得很，继续保持！" : score >= 75 ? "不错，错题再过一遍。" : score >= 60 ? "刚过线，重点章节要回炉。" : "别急，先回学习手册补对应章节。";
    var reviewHtml = "";
    if (wrong.length) {
      reviewHtml = '<div class="review-list"><h3>本组错题 / 未作答（' + wrong.length + ' 题）</h3>';
      wrong.forEach(function (r) {
        reviewHtml += '<div class="review-item"><div class="rq">' + esc(r.q.stem) + '</div>' +
          '<div class="ra">你的答案：' + esc(r.user.length ? r.user.join("、") : "未作答") + '　正确答案：' + esc(r.q.answer.join("、")) +
          '　<span class="tag tag-gold">' + esc(chapterName(r.q.ch)) + '</span></div></div>';
      });
      reviewHtml += '</div>';
    }
    var wrongBtn = '<button class="btn btn-primary" id="res-wrong-btn">重练错题本</button>';
    var rInfo = resumeInfo();
    var resumeBtn =
      '<a class="btn btn-primary resume-learn" id="res-learn-btn" data-resume-link href="' + esc(resumeHref()) + '">' +
      '<span class="resume-learn-main">' + (rInfo ? "📖 继续学习" : "📖 去学习手册") + '</span>' +
      '<span class="resume-learn-sub">' + esc(rInfo ? resumeLabel() : "从第 1 章开始读") + '</span>' +
      '</a>';
    result.innerHTML =
      '<div class="result-card">' +
      '<div class="eyebrow" style="justify-content:center">本组完成</div>' +
      '<div class="result-score">' + score + '<span style="font-size:20px;color:var(--muted)"> 分</span></div>' +
      '<p class="lead" style="margin:6px auto 0;text-align:center">' + title + '</p>' +
      '<div class="result-grid">' +
      '<div><b>' + correct + '</b><span>答对</span></div>' +
      '<div><b>' + (total - correct) + '</b><span>答错 / 未作答</span></div>' +
      '<div><b>' + fmtTime(sec) + '</b><span>用时</span></div>' +
      '</div>' +
      '<div class="quiz-actions result-actions" style="justify-content:center">' +
      resumeBtn +
      '<button class="btn btn-primary" id="res-again-btn">再来一组</button>' +
      wrongBtn +
      '<button class="btn btn-ghost" id="res-home-btn">返回设置</button>' +
      '</div>' +
      '<p class="resume-result-tip">' + (rInfo ? "已记住你上次读到的地方，点「继续学习」一键接着学。" : "还没有阅读记录，点「去学习手册」从第 1 章开始。") + '</p>' +
      '</div>' + reviewHtml;
    showPanel("result");
    updateResumeLinks();
    window.scrollTo({ top: result.getBoundingClientRect().top + window.scrollY - 86, behavior: "smooth" });
    $("#res-again-btn").addEventListener("click", function () { startQuiz(state.mode); });
    $("#res-wrong-btn").addEventListener("click", function () {
      var pool = filterByMode("wrong");
      if (!pool.length) { alert("错题本已清空，本组全部答对啦！"); return; }
      startQuiz("wrong");
    });
    $("#res-home-btn").addEventListener("click", function () { goHome(); });
  }

  function goHome() {
    stopTimer();
    showPanel("home");
    updateHomeStats();
    renderHomeResume();
    updateResumeLinks();
    if (msg) msg.textContent = "";
    window.scrollTo({ top: home.getBoundingClientRect().top + window.scrollY - 86, behavior: "smooth" });
  }

  btnSubmit.addEventListener("click", function () { submitQuestion(false); btnSubmit.blur(); });
  btnReveal.addEventListener("click", function () {
    if (state.submitted) toggleFeedback(); else submitQuestion(true);
    btnReveal.blur();
  });
  btnPrev.addEventListener("click", function () { prevQuestion(); btnPrev.blur(); });
  btnNext.addEventListener("click", function () { nextQuestion(); btnNext.blur(); });
  btnFinish.addEventListener("click", function () { finishQuiz(); btnFinish.blur(); });
  btnBookmark.addEventListener("click", function () { toggleBookmark(); btnBookmark.blur(); });
  var btnQuit = $("#btn-quit");
  if (btnQuit) btnQuit.addEventListener("click", function () {
    if (state.results.length && !confirm("返回设置会结束本组练习，已作答的题目会保留在统计和错题本中。确定返回吗？")) return;
    goHome();
  });
  var btnClear = $("#btn-clear-stats");
  if (btnClear) btnClear.addEventListener("click", function () {
    if (!confirm("确定清空全部练习记录、错题本和收藏夹吗？此操作不可撤销。")) return;
    stats = defaultStats();
    writeStats(stats);
    updateHomeStats();
    if (msg) msg.textContent = "学习记录已清空。";
  });

  // 键盘快捷键
  document.addEventListener("keydown", function (e) {
    if (play.hidden) return;
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var q = currentQ();
    if (!q) return;
    var key = e.key;
    var upper = key.length === 1 ? key.toUpperCase() : key;
    var idx = -1;
    if (/^[A-E]$/.test(upper)) idx = upper.charCodeAt(0) - 65;
    else if (/^[1-5]$/.test(upper)) idx = parseInt(upper, 10) - 1;
    else if (q.type === "judge" && upper === "T") idx = 0;
    else if (q.type === "judge" && upper === "F") idx = 1;
    if (idx >= 0 && idx < q.options.length) {
      e.preventDefault();
      selectOption(letter(idx));
      return;
    }
    if (key === "Enter") {
      e.preventDefault();
      if (!state.submitted) submitQuestion(false); else nextQuestion();
    } else if (e.code === "Space" || key === " ") {
      e.preventDefault();
      if (!state.submitted) {
        if (!selectedArr().length) { showSpaceHint(); return; }
        submitQuestion(false);
      } else {
        toggleFeedback();
      }
    } else if (key === "ArrowRight") {
      e.preventDefault();
      if (state.submitted) nextQuestion();
    } else if (key === "ArrowLeft") {
      e.preventDefault();
      prevQuestion();
    } else if (upper === "S") {
      e.preventDefault();
      toggleBookmark();
    } else if (key === "Escape") {
      e.preventDefault();
      goHome();
    }
  });

  setMode("chapter");

  // URL 参数：?ch=3 直接开始章节练习；?mode=real 等
  try {
    var params = new URLSearchParams(location.search);
    var chParam = parseInt(params.get("ch") || "", 10);
    var modeParam = params.get("mode");
    if (modeParam && ["chapter", "random", "real", "mock", "wrong", "bookmark"].indexOf(modeParam) !== -1) {
      setMode(modeParam);
      applyModeDefaults(modeParam);
    }
    if (chParam >= 1 && chParam <= CHAPTERS.length) {
      state.chapter = chParam; chapterSel.value = String(chParam);
      if (!modeParam) setMode("chapter");
    }
    if (chParam >= 1 && chParam <= CHAPTERS.length) {
      setTimeout(function () { startQuiz(state.mode); }, 80);
    } else if (modeParam && modeParam !== "chapter") {
      setTimeout(function () { startQuiz(state.mode); }, 80);
    }
  } catch (e) {}

})();
