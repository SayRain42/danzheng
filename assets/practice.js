/* 单证通关 · 实操工作台交互（报价计算 + 单据填制核对 + 审单找错） */
(function () {
  "use strict";

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- 文本归一化：忽略大小写、空格和常见全半角标点差异 ---------- */
  function norm(v) {
    return String(v == null ? "" : v)
      .trim()
      .toUpperCase()
      .replace(/\s+/g, "")
      .replace(/[，、]/g, ",")
      .replace(/[／]/g, "/")
      .replace(/[．。]/g, ".")
      .replace(/[－–—]/g, "-")
      .replace(/[：]/g, ":")
      .replace(/[；]/g, ";")
      .replace(/[.,;]+$/g, "");
  }
  function money(n) {
    return Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  /* ============================================================
     1. 报价与保险费计算器
     ============================================================ */
  var calcType = $("#calc-type");
  var calcBase = $("#calc-base");
  var calcFreight = $("#calc-freight");
  var calcRate = $("#calc-rate");
  var calcMarkup = $("#calc-markup");
  var calcResult = $("#calc-result");
  var calcBtn = $("#calc-btn");
  var calcClear = $("#calc-clear");
  var freightField = $("#freight-field");
  var baseLabel = $("#base-label");
  var calcHint = $("#calc-hint");

  var CALC_COPY = {
    cif_from_cfr: { base: "CFR 价（USD）", freight: false, hint: "已知 CFR，求 CIF、保险金额和保险费。" },
    cif_from_fob: { base: "FOB 价（USD）", freight: true, hint: "先加运费得到 CFR，再换算为 CIF。" },
    fob_from_cif: { base: "CIF 价（USD）", freight: true, hint: "从 CIF 中减去保险费和运费，倒推 FOB。" },
    insurance: { base: "CIF 价（USD）", freight: false, hint: "已知 CIF，直接计算保险金额和保险费。" }
  };

  function updateCalcFields() {
    if (!calcType) return;
    var t = calcType.value;
    var copy = CALC_COPY[t] || CALC_COPY.cif_from_cfr;
    if (baseLabel) baseLabel.textContent = copy.base;
    if (calcHint) calcHint.textContent = copy.hint;
    if (freightField) freightField.style.display = copy.freight ? "" : "none";
  }
  if (calcType) {
    calcType.addEventListener("change", updateCalcFields);
    updateCalcFields();
  }

  function calcError(msg) {
    if (!calcResult) return;
    calcResult.classList.remove("show");
    calcResult.innerHTML = '<div class="empty">' + msg + "</div>";
  }
  function line(name, value) {
    return '<div class="calc-line"><b>' + name + "：</b>USD " + value + "</div>";
  }
  function computeCalc() {
    if (!calcType || !calcBase || !calcRate || !calcMarkup || !calcResult) return;
    var t = calcType.value;
    var base = parseFloat(calcBase.value);
    var freight = calcFreight ? parseFloat(calcFreight.value) : 0;
    var rate = parseFloat(calcRate.value);
    var markup = parseFloat(calcMarkup.value);
    var needFreight = t === "cif_from_fob" || t === "fob_from_cif";

    if (!isFinite(base) || base < 0) return calcError("请先填写有效的货价（不能为负数）。");
    if (needFreight && (!isFinite(freight) || freight < 0)) return calcError("请填写有效的运费（不能为负数）。");
    if (!isFinite(rate) || rate <= 0 || rate >= 100) return calcError("保险费率请填大于 0 且小于 100 的数字（单位：%）。");
    if (!isFinite(markup) || markup < 0 || markup >= 1000) return calcError("投保加成率请填不小于 0 的数字（单位：%）。");

    var r = rate / 100;
    var m = 1 + markup / 100;
    var den = 1 - m * r;
    var html = "";

    if (t === "insurance") {
      var ia0 = base * m;
      var prem0 = ia0 * r;
      html += '<div class="empty" style="color:var(--teal);font-weight:700">计算结果</div>';
      html += '<div class="calc-main">保险费 = USD ' + money(prem0) + "</div>";
      html += line("CIF 价", money(base));
      html += line("保险金额（CIF × " + (m * 100).toFixed(2).replace(/\.00$/, "") + "%）", money(ia0));
      html += line("保险费（保险金额 × " + rate + "%）", money(prem0));
      html += '<div class="calc-note">公式：保险金额 = CIF × (1 + 投保加成率)；保险费 = 保险金额 × 保险费率。</div>';
    } else if (den <= 0) {
      return calcError("费率与加成率组合无解（分母 ≤ 0），请检查输入。");
    } else if (t === "cif_from_cfr") {
      var cif1 = base / den;
      var ia1 = cif1 * m;
      var prem1 = ia1 * r;
      html += '<div class="empty" style="color:var(--teal);font-weight:700">计算结果</div>';
      html += '<div class="calc-main">CIF = USD ' + money(cif1) + "</div>";
      html += line("已知 CFR", money(base));
      html += line("保险金额（CIF × " + (m * 100).toFixed(2).replace(/\.00$/, "") + "%）", money(ia1));
      html += line("保险费（保险金额 × " + rate + "%）", money(prem1));
      html += '<div class="calc-note">公式：CIF = CFR ÷ [1 − (1 + 加成率) × 费率]。也可用 CIF = CFR + 保险费 验算。</div>';
    } else if (t === "cif_from_fob") {
      var cfr2 = base + freight;
      var cif2 = cfr2 / den;
      var ia2 = cif2 * m;
      var prem2 = ia2 * r;
      html += '<div class="empty" style="color:var(--teal);font-weight:700">计算结果</div>';
      html += '<div class="calc-main">CIF = USD ' + money(cif2) + "</div>";
      html += line("FOB 价", money(base));
      html += line("运费", money(freight));
      html += line("CFR（FOB + 运费）", money(cfr2));
      html += line("保险金额", money(ia2));
      html += line("保险费", money(prem2));
      html += '<div class="calc-note">公式：CFR = FOB + 运费；CIF = CFR ÷ [1 − (1 + 加成率) × 费率]。</div>';
    } else if (t === "fob_from_cif") {
      var ia3 = base * m;
      var prem3 = ia3 * r;
      var cfr3 = base - prem3;
      var fob3 = cfr3 - freight;
      html += '<div class="empty" style="color:var(--teal);font-weight:700">计算结果</div>';
      html += '<div class="calc-main">FOB = USD ' + money(fob3) + "</div>";
      html += line("CIF 价", money(base));
      html += line("保险金额", money(ia3));
      html += line("保险费", money(prem3));
      html += line("CFR（CIF − 保险费）", money(cfr3));
      html += line("运费", money(freight));
      html += line("FOB（CFR − 运费）", money(fob3));
      html += '<div class="calc-note">公式：保险费 = CIF × (1 + 加成率) × 费率；FOB = CIF − 保险费 − 运费。若 FOB 为负，请检查运费或费率是否填错。</div>';
    }
    calcResult.innerHTML = html;
    calcResult.classList.add("show");
  }
  if (calcBtn) calcBtn.addEventListener("click", computeCalc);
  if (calcClear) {
    calcClear.addEventListener("click", function () {
      if (calcBase) calcBase.value = "";
      if (calcFreight) calcFreight.value = "";
      if (calcRate) calcRate.value = "1.2";
      if (calcMarkup) calcMarkup.value = "10";
      if (calcResult) {
        calcResult.classList.remove("show");
        calcResult.innerHTML = '<div class="empty">填好左边的数字，点击“计算”，这里会显示结果和步骤。</div>';
      }
    });
  }

  /* ============================================================
     2. 单据填制训练（核对时忽略大小写、空格与常见标点差异）
     ============================================================ */
  var FORMS = {
    invoice: {
      fields: {
        buyer: {
          accept: ["GLOBAL HOME GOODS LLC, 1200 MARKET STREET, LOS ANGELES, CA 90015, USA"],
          ref: "GLOBAL HOME GOODS LLC, 1200 MARKET STREET, LOS ANGELES, CA 90015, USA"
        },
        number: { accept: ["INV-2026-001"], ref: "INV-2026-001" },
        date: { accept: ["2026-10-20", "2026/10/20", "OCT 20, 2026", "OCTOBER 20, 2026"], ref: "2026-10-20（或 OCT 20, 2026）" },
        contract: { accept: ["SC2026-018"], ref: "SC2026-018" },
        lc: { accept: ["LC2026SH001"], ref: "LC2026SH001" },
        term: { accept: ["CIF LOS ANGELES", "CIFLOS ANGELES, USA", "CIF LOS ANGELES, USA"], ref: "CIF LOS ANGELES" },
        goods: {
          accept: ["CERAMIC MUGS, 12 OZ, WHITE", "CERAMIC MUGS 12 OZ WHITE", "CERAMIC MUGS,12OZ,WHITE"],
          ref: "CERAMIC MUGS, 12 OZ, WHITE"
        },
        quantity: { accept: ["2,000 PCS", "2000 PCS", "2000PCS", "2,000PCS"], ref: "2,000 PCS" },
        unit: { accept: ["USD 2.50/PC", "USD2.50/PC", "USD 2.50 PER PC", "USD2.50PERPC"], ref: "USD 2.50/PC" },
        amount: { accept: ["USD 5,000.00", "USD5000.00", "5,000.00", "5000.00", "USD 5000"], ref: "USD 5,000.00" },
        marks: {
          accept: ["GLOBAL/SC2026-018/LOS ANGELES/C/NO.1-40", "GLOBAL/SC2026-018/LOS ANGELES/C/NO.1-40/"],
          ref: "GLOBAL/SC2026-018/LOS ANGELES/C/NO.1-40"
        }
      }
    },
    packing: {
      fields: {
        number: { accept: ["INV-2026-001", "SC2026-018", "INV-2026-001 / SC2026-018"], ref: "INV-2026-001（或合同号 SC2026-018）" },
        buyer: { accept: ["GLOBAL HOME GOODS LLC"], ref: "GLOBAL HOME GOODS LLC" },
        marks: { accept: ["GLOBAL/SC2026-018/LOS ANGELES/C/NO.1-40"], ref: "GLOBAL/SC2026-018/LOS ANGELES/C/NO.1-40" },
        goods: { accept: ["CERAMIC MUGS, 12 OZ, WHITE", "CERAMIC MUGS 12 OZ WHITE"], ref: "CERAMIC MUGS, 12 OZ, WHITE" },
        quantity: { accept: ["2,000 PCS", "2000 PCS", "2000PCS", "2,000PCS"], ref: "2,000 PCS" },
        cartons: { accept: ["40 CARTONS", "40 CTNS", "40CTNS", "40CARTONS"], ref: "40 CARTONS" },
        net: { accept: ["800 KG", "800 KGS", "800KG", "800KGS"], ref: "800 KG（40 × 20 KG）" },
        gross: { accept: ["880 KG", "880 KGS", "880KG", "880KGS"], ref: "880 KG（40 × 22 KG）" },
        volume: { accept: ["2.00 CBM", "2 CBM", "2.00CBM", "2CBM", "2.00 M3", "2 M3"], ref: "2.00 CBM（40 × 0.05 CBM）" }
      }
    },
    bl: {
      fields: {
        number: { accept: ["SHBL2026-001"], ref: "SHBL2026-001" },
        shipper: { accept: ["SHANGHAI SUNRISE TRADING CO., LTD."], ref: "SHANGHAI SUNRISE TRADING CO., LTD." },
        consignee: { accept: ["TO ORDER OF PACIFIC BANK"], ref: "TO ORDER OF PACIFIC BANK" },
        notify: { accept: ["GLOBAL HOME GOODS LLC"], ref: "GLOBAL HOME GOODS LLC" },
        loading: { accept: ["SHANGHAI, CHINA", "SHANGHAI"], ref: "SHANGHAI, CHINA" },
        discharge: { accept: ["LOS ANGELES, USA", "LOS ANGELES"], ref: "LOS ANGELES, USA" },
        vessel: { accept: ["EASTERN STAR V.026E", "EASTERN STAR V. 026E"], ref: "EASTERN STAR V.026E" },
        date: { accept: ["2026-10-22", "2026/10/22", "OCT 22, 2026", "OCTOBER 22, 2026"], ref: "2026-10-22（或 OCT 22, 2026）" },
        freight: { accept: ["FREIGHT PREPAID"], ref: "FREIGHT PREPAID" },
        packages: { accept: ["40 CARTONS", "40 CTNS", "40CARTONS", "40CTNS"], ref: "40 CARTONS" },
        gross: { accept: ["880 KGS", "880 KG", "880KGS", "880KG"], ref: "880 KGS" },
        goods: { accept: ["CERAMIC MUGS, 12 OZ, WHITE", "CERAMIC MUGS 12 OZ WHITE"], ref: "CERAMIC MUGS, 12 OZ, WHITE" }
      }
    }
  };

  function setFeedback(row, ok, blank, ans) {
    row.classList.remove("correct", "wrong", "unanswered");
    var fb = $(".pf-feedback", row);
    if (ok) {
      row.classList.add("correct");
      if (fb) fb.innerHTML = "✓ 正确。<span class='ref'>参考答案：</span>" + ans.ref;
    } else if (blank) {
      row.classList.add("unanswered");
      if (fb) fb.innerHTML = "尚未填写。<span class='ref'>参考答案：</span>" + ans.ref;
    } else {
      row.classList.add("wrong");
      if (fb) fb.innerHTML = "✗ 与参考答案不一致。<span class='ref'>参考答案：</span>" + ans.ref + "。请对照信用证/合同资料，检查是否漏项、错位或抄错。";
    }
  }

  function checkForm(form) {
    var key = form.getAttribute("data-form");
    var conf = FORMS[key];
    if (!conf) return;
    var rows = $$(".pf-row", form);
    var right = 0, wrong = 0, blank = 0;
    rows.forEach(function (row) {
      var input = $("input, textarea", row);
      if (!input) return;
      var ans = conf.fields[input.getAttribute("data-key")];
      if (!ans) return;
      var value = norm(input.value);
      var isBlank = value === "";
      var ok = !isBlank && ans.accept.some(function (a) { return norm(a) === value; });
      if (ok) right++; else if (isBlank) blank++; else wrong++;
      setFeedback(row, ok, isBlank, ans);
    });
    var summary = $(".pf-summary", form);
    if (summary) {
      summary.textContent = "本题共 " + rows.length + " 项：答对 " + right + " 项，答错 " + wrong + " 项，未填 " + blank + " 项。";
      summary.classList.add("show");
    }
  }

  $$(".pf-form").forEach(function (form) {
    var btn = $(".pf-check", form);
    var reset = $(".pf-reset", form);
    if (btn) btn.addEventListener("click", function () { checkForm(form); });
    if (reset) {
      reset.addEventListener("click", function () {
        $$(".pf-row", form).forEach(function (row) {
          row.classList.remove("correct", "wrong", "unanswered");
          var input = $("input, textarea", row);
          if (input) input.value = "";
          var fb = $(".pf-feedback", row);
          if (fb) fb.textContent = "";
        });
        var summary = $(".pf-summary", form);
        if (summary) { summary.classList.remove("show"); summary.textContent = ""; }
      });
    }
  });

  /* 单据标签切换 */
  $$(".pf-tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var target = tab.getAttribute("data-target");
      $$(".pf-tab").forEach(function (t) {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      $$(".pf-panel").forEach(function (p) {
        p.classList.toggle("active", p.id === target);
      });
    });
  });

  /* ============================================================
     3. 审单找错
     ============================================================ */
  var AUDIT_ERRORS = [2, 4, 5]; // 第 2、4、5 行有误
  var auditForm = $("#audit-form");
  if (auditForm) {
    var auditCheck = $("button.audit-check", auditForm);
    var auditReset = $(".audit-reset", auditForm);
    if (auditCheck) {
      auditCheck.addEventListener("click", function () {
        var rows = $$(".audit-table tbody tr", auditForm);
        var correct = 0;
        rows.forEach(function (row) {
          var idx = parseInt(row.getAttribute("data-row"), 10);
          var cb = $(".audit-check", row);
          var checked = !!(cb && cb.checked);
          var isError = AUDIT_ERRORS.indexOf(idx) !== -1;
          var ok = checked === isError;
          if (ok) correct++;
          row.classList.remove("audit-correct", "audit-wrong", "audit-missed");
          row.classList.add("revealed", ok ? "audit-correct" : (isError ? "audit-missed" : "audit-wrong"));
          var explain = $(".audit-explain", row);
          if (explain) {
            var verdict = isError ? "这一行有误。" : "这一行与信用证相符。";
            explain.textContent = (ok ? "✓ 判断正确：" : "✗ 判断不对：") + verdict + " " + explain.getAttribute("data-note");
          }
        });
        var sum = $("#audit-summary");
        if (sum) {
          sum.textContent = "你判断正确 " + correct + " / " + rows.length + " 行。正确做法：第 2、4、5 行应勾选；第 1、3、6 行不应勾选。";
          sum.classList.add("show");
        }
      });
    }
    if (auditReset) {
      auditReset.addEventListener("click", function () {
        $$(".audit-table tbody tr", auditForm).forEach(function (row) {
          row.classList.remove("audit-correct", "audit-wrong", "audit-missed", "revealed");
          var cb = $(".audit-check", row);
          if (cb) cb.checked = false;
        });
        var sum = $("#audit-summary");
        if (sum) { sum.classList.remove("show"); sum.textContent = ""; }
      });
    }
  }
})();
