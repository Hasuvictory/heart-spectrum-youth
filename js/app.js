/* 主流程控制：所有页面模块都在 index.html 内切换，适合 GitHub Pages 静态部署。 */
(function () {
  var app = document.getElementById("app");
  var backButton = document.getElementById("backButton");
  var toast = document.getElementById("toast");
  var clearModal = document.getElementById("clearModal");
  var state = window.HeartStorage.load();
  var historyStack = [];

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function notify(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(function () {
      toast.classList.remove("show");
    }, 2600);
  }

  function save() {
    if (!window.HeartStorage.save(state)) {
      notify("本机记录暂时无法保存，但你仍可以继续完成当前页面。");
    }
  }

  function setView(view, pushHistory) {
    if (pushHistory && state.view !== view) historyStack.push(state.view);
    state.view = view;
    save();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function allConfirmed() {
    return ["age", "purpose", "notIdentity", "localProcess"].every(function (key) {
      return state.confirmations && state.confirmations[key] === true;
    });
  }

  function answeredCount() {
    return Object.keys(state.answers || {}).length;
  }

  function unansweredCount() {
    return window.HeartQuestions.length - answeredCount();
  }

  function introSvg() {
    return [
      '<svg class="hero-visual" viewBox="0 0 420 230" role="img" aria-label="抽象的绚烂心动光谱线条">',
      '<defs>',
      '<linearGradient id="heroBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2A001F"/><stop offset=".48" stop-color="#15002A"/><stop offset="1" stop-color="#071D32"/></linearGradient>',
      '<linearGradient id="heroPulse" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF006E"/><stop offset=".52" stop-color="#9D4DFF"/><stop offset="1" stop-color="#25E0C8"/></linearGradient>',
      '<filter id="glow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>',
      '</defs>',
      '<rect width="420" height="230" fill="url(#heroBg)"/>',
      '<path d="M20 178 C80 58 146 58 210 116 S318 194 402 62" fill="none" stroke="url(#heroPulse)" stroke-width="16" stroke-linecap="round" opacity=".88" filter="url(#glow)"/>',
      '<path d="M24 100 C82 174 150 178 218 118 S324 38 396 116" fill="none" stroke="#25E0C8" stroke-width="8" stroke-linecap="round" opacity=".62" filter="url(#glow)"/>',
      '<path d="M74 72 C118 38 166 48 196 88 C228 38 284 42 336 86" fill="none" stroke="#FFB35B" stroke-width="9" stroke-linecap="round" opacity=".78" filter="url(#glow)"/>',
      '<g fill="#FFF7FF"><circle cx="210" cy="116" r="9"/><circle cx="336" cy="86" r="7"/><circle cx="74" cy="72" r="7"/></g>',
      '<g fill="#25E0C8" opacity=".65"><circle cx="46" cy="42" r="2"/><circle cx="382" cy="170" r="2"/><circle cx="318" cy="32" r="2"/><circle cx="122" cy="188" r="2"/></g>',
      '</svg>'
    ].join("");
  }

  function renderWelcome() {
    var hasProgress = answeredCount() > 0;
    app.innerHTML = [
      '<section class="hero">',
      introSvg(),
      '<div class="hero-body stack">',
      '<p class="eyebrow">亲密吸引力光谱测试</p>',
      '<h1>你的心动偏向哪里？</h1>',
      '<p class="lead">青春期亲密吸引力探索</p>',
      '<p>有时候，我们很难分清欣赏、依赖、友情与恋爱心动。这组问题不会替你定义身份，而是帮助你整理目前的真实感受。</p>',
      state.storageError ? '<div class="notice warning">检测到本地记录读取异常，已为你恢复到可继续使用的状态。你可以重新开始，或清除本机记录。</div>' : '',
      '<div class="button-row">',
      '<button class="btn" type="button" data-action="start">开始探索我的心动方式</button>',
      hasProgress ? '<button class="btn ghost" type="button" data-action="continue">继续上次答题</button>' : '',
      '<button class="btn secondary" type="button" data-action="instructions">先了解测试说明</button>',
      '</div>',
      '<p class="small muted">最终如何理解和称呼自己的感受，应由你本人决定。</p>',
      '</div>',
      '</section>'
    ].join("");
  }

  function renderIntro() {
    app.innerHTML = [
      '<section class="panel stack">',
      '<p class="eyebrow">产品介绍</p>',
      '<h2>这是一次温和的自我观察</h2>',
      '<p>本测试面向已年满16周岁的青少年，帮助你整理青春期的心动、浪漫吸引、情感连接和性别关注方式。</p>',
      '<ul class="soft-list">',
      '<li>它不是医学诊断、心理诊断或身份鉴定。</li>',
      '<li>它不会决定、证明或改变任何人的性取向。</li>',
      '<li>它不收集姓名、学校、城市、照片或联系方式。</li>',
      '<li>所有计算在当前浏览器本地完成。</li>',
      '</ul>',
      '<div class="button-row"><button class="btn" type="button" data-action="go-consent">我已了解，继续</button></div>',
      '</section>'
    ].join("");
  }

  function renderConsent() {
    var items = [
      ["age", "我已年满16周岁。"],
      ["purpose", "我理解本测试仅用于自我探索和娱乐参考。"],
      ["notIdentity", "我理解测试不能决定、证明或改变任何人的性取向。"],
      ["localProcess", "我同意在当前设备临时处理我的答案，用于生成结果。"]
    ];
    app.innerHTML = [
      '<section class="panel stack">',
      '<p class="eyebrow">年龄和知情确认</p>',
      '<h2>请逐项确认后再开始</h2>',
      '<p>这些选项不会默认勾选。你可以随时返回或清除本机记录。</p>',
      '<div class="check-list">',
      items.map(function (item) {
        var checked = state.confirmations && state.confirmations[item[0]] ? " checked" : "";
        return '<label class="check-item"><input type="checkbox" data-confirm="' + item[0] + '"' + checked + '><span>' + item[1] + '</span></label>';
      }).join(""),
      '</div>',
      '<div class="notice">你不需要立刻给自己贴标签。最终如何理解和称呼自己的感受，应由你本人决定。</div>',
      '<div class="button-row"><button class="btn" type="button" data-action="go-privacy" ' + (allConfirmed() ? "" : "disabled") + '>继续查看隐私说明</button></div>',
      '</section>'
    ].join("");
  }

  function renderPrivacyIntro() {
    app.innerHTML = [
      '<section class="panel stack">',
      '<p class="eyebrow">隐私说明</p>',
      '<h2>你的答案只留在当前设备</h2>',
      '<ul class="soft-list">',
      '<li>网站不要求注册，不收集姓名、手机号、学校、位置、照片和联系方式。</li>',
      '<li>不上传具体答案，不把测试结果保存到服务器。</li>',
      '<li>答题内容仅在当前设备计算，默认临时保存在 sessionStorage。</li>',
      '<li>测试结果不得用于广告画像，你也不需要把结果分享给任何人。</li>',
      '<li>如果你因为身份、家庭或校园环境感到不安全，请优先保护现实安全。</li>',
      '</ul>',
      '<div class="button-row"><button class="btn" type="button" data-action="go-instructions">继续查看测试说明</button><button class="btn secondary" type="button" data-action="clear-open">立即清除本机记录</button></div>',
      '</section>'
    ].join("");
  }

  function renderInstructions() {
    app.innerHTML = [
      '<section class="panel stack">',
      '<p class="eyebrow">测试说明</p>',
      '<h2>24 道题，每屏一道</h2>',
      '<p>每道题可以选择从“完全不符合”到“非常符合”，也可以选择“暂时不愿回答”。不愿回答不会计入该维度分数，也不会在结果页被批评。</p>',
      '<ul class="soft-list">',
      '<li>选中答案后会自动保存到当前浏览器会话。</li>',
      '<li>刷新页面后可以继续当前测试。</li>',
      '<li>提交前会显示未完成题目数量，你可以返回修改。</li>',
      '<li>这种结果不等于固定身份，你不需要立刻给自己贴标签。</li>',
      '</ul>',
      '<div class="button-row"><button class="btn" type="button" data-action="begin-quiz">开始答题</button></div>',
      '</section>'
    ].join("");
  }

  function renderQuiz() {
    var index = Math.max(0, Math.min(state.currentIndex || 0, window.HeartQuestions.length - 1));
    state.currentIndex = index;
    var question = window.HeartQuestions[index];
    var selected = state.answers[String(question.id)];
    var progress = Math.round(((index + 1) / window.HeartQuestions.length) * 100);
    app.innerHTML = [
      '<section class="question-card">',
      '<div class="progress-wrap">',
      '<div class="progress-label"><span>第 ' + (index + 1) + ' 题 / 共 ' + window.HeartQuestions.length + ' 题</span><span>已完成 ' + answeredCount() + ' 题</span></div>',
      '<div class="progress-bar"><span style="width:' + progress + '%"></span></div>',
      '</div>',
      '<h2 class="question-text">' + escapeHtml(question.text) + '</h2>',
      '<div class="option-list" role="radiogroup" aria-label="答题选项">',
      window.HeartOptions.map(function (option, optionIndex) {
        var value = option.score === null ? "skip" : String(option.score);
        var checked = String(selected) === value ? " checked" : "";
        var selectedClass = checked ? " selected" : "";
        var countText = option.score === null ? "不计分" : "计 " + option.score + " 分";
        return '<label class="option' + selectedClass + '"><input type="radio" name="answer" value="' + value + '"' + checked + '><span>' + option.label + '<br><span class="small muted">' + countText + '</span></span></label>';
      }).join(""),
      '</div>',
      '<div class="notice small">根据你目前的回答生成的结果，只用于自我观察，不会替你定义身份。</div>',
      '<div class="quiz-nav">',
      '<button class="btn secondary" type="button" data-action="prev-question" ' + (index === 0 ? "disabled" : "") + '>上一题</button>',
      index === window.HeartQuestions.length - 1
        ? '<button class="btn" type="button" data-action="submit-quiz">查看结果</button>'
        : '<button class="btn" type="button" data-action="next-question">下一题</button>',
      '</div>',
      '<div class="button-row"><button class="btn secondary" type="button" data-action="clear-open">清除本机记录</button></div>',
      '</section>'
    ].join("");
  }

  function renderCalculating() {
    app.innerHTML = [
      '<section class="panel stack">',
      '<p class="eyebrow">正在整理</p>',
      '<h2>正在生成你的心动观察报告</h2>',
      '<div class="spinner" aria-hidden="true"></div>',
      '<p>我们会根据你目前的回答计算六个维度。结果不等于固定身份，你不需要立刻给自己贴标签。</p>',
      '</section>'
    ].join("");
    window.setTimeout(function () {
      state.result = window.HeartScoring.calculateScores(state.answers || {});
      setView("result", false);
    }, 700);
  }

  function scoreList(result) {
    return window.HeartDimensions.map(function (dimension) {
      var item = result.dimensions[dimension.key];
      if (!item || item.score === null) {
        return '<div class="score-row"><div class="score-top"><span>' + dimension.name + '</span><span>信息不足</span></div><p class="small muted">目前信息还不足，暂时不对这一维度作出判断。</p></div>';
      }
      return [
        '<div class="score-row">',
        '<div class="score-top"><span>' + dimension.name + '</span><span>' + item.score + '</span></div>',
        '<div class="score-track"><div class="score-fill" style="width:' + item.score + '%"></div></div>',
        '</div>'
      ].join("");
    }).join("");
  }

  function radarSvg(result) {
    var cx = 170;
    var cy = 170;
    var maxR = 104;
    var points = window.HeartDimensions.map(function (dimension, index) {
      var score = result.dimensions[dimension.key].score;
      var ratio = score === null ? 0 : score / 100;
      var angle = -Math.PI / 2 + index * Math.PI * 2 / 6;
      return {
        x: cx + Math.cos(angle) * maxR * ratio,
        y: cy + Math.sin(angle) * maxR * ratio,
        labelX: cx + Math.cos(angle) * (maxR + 32),
        labelY: cy + Math.sin(angle) * (maxR + 32),
        name: dimension.short
      };
    });
    var grid = [0.25, 0.5, 0.75, 1].map(function (ratio) {
      var ring = [];
      for (var i = 0; i < 6; i += 1) {
        var angle = -Math.PI / 2 + i * Math.PI * 2 / 6;
        ring.push((cx + Math.cos(angle) * maxR * ratio).toFixed(1) + "," + (cy + Math.sin(angle) * maxR * ratio).toFixed(1));
      }
      return '<polygon points="' + ring.join(" ") + '" fill="none" stroke="rgba(216,199,232,.28)" stroke-width="1"/>';
    }).join("");
    var axes = points.map(function (point) {
      return '<line x1="' + cx + '" y1="' + cy + '" x2="' + point.labelX + '" y2="' + point.labelY + '" stroke="rgba(37,224,200,.22)" stroke-width="1"/>';
    }).join("");
    var polygon = points.map(function (point) {
      return point.x.toFixed(1) + "," + point.y.toFixed(1);
    }).join(" ");
    var labels = points.map(function (point) {
      return '<text x="' + point.labelX.toFixed(1) + '" y="' + point.labelY.toFixed(1) + '" text-anchor="middle" dominant-baseline="middle" fill="#D8C7E8" font-size="13">' + point.name + '</text>';
    }).join("");
    return '<svg viewBox="0 0 340 340" role="img" aria-label="六维结果图">' + grid + axes + '<polygon points="' + polygon + '" fill="rgba(255,61,154,.22)" stroke="#25E0C8" stroke-width="3"/>' + labels + '</svg>';
  }

  function renderResult() {
    if (!state.result) state.result = window.HeartScoring.calculateScores(state.answers || {});
    var result = state.result;
    var report = window.HeartReports[result.resultType.key] || window.HeartReports.exploring;
    var helper = result.resultType.helperKey ? window.HeartReportHelpers.helperName(result.resultType.helperKey) : "";

    app.innerHTML = [
      '<section class="result-card stack">',
      '<p class="eyebrow">完整结果</p>',
      '<h2>' + report.name + '</h2>',
      helper ? '<div class="tag-row"><span class="tag">辅助特征：' + helper + '</span></div>' : '',
      '<p class="lead">' + report.summary + '</p>',
      '<p>' + report.detail + '</p>',
      '<div class="radar-wrap">' + radarSvg(result) + '</div>',
      '<h3>六维分数</h3>',
      '<div class="score-grid">' + scoreList(result) + '</div>',
      '<h3>你可能容易混淆的感受</h3>',
      '<p>' + report.confusion + '</p>',
      '<h3>三条自我观察建议</h3>',
      '<ul class="soft-list">' + report.tips.map(function (tip) { return '<li>' + tip + '</li>'; }).join("") + '</ul>',
      '<div class="notice small">' + report.disclaimer + '</div>',
      '<div class="button-row">',
      '<button class="btn" type="button" data-action="show-poster">生成分享海报</button>',
      '<button class="btn secondary" type="button" data-action="edit-answers">返回修改答案</button>',
      '<button class="btn danger" type="button" data-action="clear-open">清除本机记录</button>',
      '</div>',
      '</section>'
    ].join("");
    save();
  }

  function renderPoster() {
    var result = state.result || window.HeartScoring.calculateScores(state.answers || {});
    var report = window.HeartReports[result.resultType.key] || window.HeartReports.exploring;
    app.innerHTML = [
      '<section class="panel stack">',
      '<p class="eyebrow">结果海报</p>',
      '<h2>隐私友好的分享图</h2>',
      '<p>海报只展示产品名称、核心结果、一句描述和非敏感关键词，不显示具体分数、答案或完整记录。</p>',
      '<div class="poster-preview"><canvas id="posterCanvas" width="1080" height="1440" aria-label="结果分享海报"></canvas></div>',
      '<div class="button-row">',
      '<a class="btn" id="downloadPoster" download="heart-spectrum-poster.png" href="#">保存海报</a>',
      '<button class="btn secondary" type="button" data-action="show-result">返回完整结果</button>',
      '</div>',
      '</section>'
    ].join("");
    window.setTimeout(function () {
      var canvas = document.getElementById("posterCanvas");
      var url = window.HeartPoster.drawPoster(canvas, report);
      var link = document.getElementById("downloadPoster");
      if (url && link) link.href = url;
    }, 0);
  }

  function renderPolicy() {
    app.innerHTML = [
      '<section class="panel stack">',
      '<p class="eyebrow">隐私政策</p>',
      '<h2>简明隐私政策</h2>',
      '<ul class="soft-list">',
      '<li>网站不要求注册。</li>',
      '<li>不收集姓名、手机号、学校、位置、照片和联系方式。</li>',
      '<li>不上传用户具体答案。</li>',
      '<li>不保存用户测试结果到服务器。</li>',
      '<li>答题内容仅在当前设备计算。</li>',
      '<li>用户可以随时清除本机记录。</li>',
      '<li>测试结果不得用于广告画像。</li>',
      '<li>用户不需要把结果分享给任何人。</li>',
      '<li>测试不能替代可信任的成年人、学校心理老师或专业机构的支持。</li>',
      '<li>如果用户因为身份、家庭或校园环境感到不安全，应优先保护现实安全，不应被网页鼓励公开身份。</li>',
      '</ul>',
      '<div class="button-row"><a class="btn secondary" href="privacy.html">打开独立隐私页</a><button class="btn" type="button" data-action="back-home">返回首页</button></div>',
      '</section>'
    ].join("");
  }

  function render() {
    backButton.classList.toggle("hidden", state.view === "welcome");
    if (state.view === "intro") return renderIntro();
    if (state.view === "consent") return renderConsent();
    if (state.view === "privacyIntro") return renderPrivacyIntro();
    if (state.view === "instructions") return renderInstructions();
    if (state.view === "quiz") return renderQuiz();
    if (state.view === "calculating") return renderCalculating();
    if (state.view === "result") return renderResult();
    if (state.view === "poster") return renderPoster();
    if (state.view === "policy") return renderPolicy();
    return renderWelcome();
  }

  function openClearModal() {
    clearModal.classList.remove("hidden");
  }

  function closeClearModal() {
    clearModal.classList.add("hidden");
  }

  document.addEventListener("change", function (event) {
    var confirmKey = event.target.getAttribute("data-confirm");
    if (confirmKey) {
      state.confirmations[confirmKey] = event.target.checked;
      save();
      renderConsent();
      return;
    }

    if (event.target.name === "answer") {
      var question = window.HeartQuestions[state.currentIndex];
      state.answers[String(question.id)] = event.target.value === "skip" ? "skip" : Number(event.target.value);
      save();
      notify("已保存当前答案");
      renderQuiz();
    }
  });

  document.addEventListener("click", function (event) {
    var target = event.target.closest("[data-action]");
    if (!target) return;
    var action = target.getAttribute("data-action");

    if (action === "start") return setView("intro", true);
    if (action === "continue") return setView("quiz", true);
    if (action === "instructions") return setView("instructions", true);
    if (action === "go-consent") return setView("consent", true);
    if (action === "go-privacy") {
      if (!allConfirmed()) return notify("请先逐项完成确认。");
      return setView("privacyIntro", true);
    }
    if (action === "go-instructions") return setView("instructions", true);
    if (action === "begin-quiz") {
      if (!allConfirmed()) return setView("consent", true);
      return setView("quiz", true);
    }
    if (action === "prev-question") {
      state.currentIndex = Math.max(0, state.currentIndex - 1);
      save();
      return renderQuiz();
    }
    if (action === "next-question") {
      state.currentIndex = Math.min(window.HeartQuestions.length - 1, state.currentIndex + 1);
      save();
      return renderQuiz();
    }
    if (action === "submit-quiz") {
      var remaining = unansweredCount();
      if (remaining > 0) notify("还有 " + remaining + " 道题未完成，也可以继续查看结果。");
      return setView("calculating", true);
    }
    if (action === "show-result") return setView("result", true);
    if (action === "show-poster") return setView("poster", true);
    if (action === "edit-answers") return setView("quiz", true);
    if (action === "show-policy") return setView("policy", true);
    if (action === "back-home") return setView("welcome", true);
    if (action === "clear-open") return openClearModal();
    if (action === "cancel-clear") return closeClearModal();
    if (action === "confirm-clear") {
      window.HeartStorage.clear();
      state = window.HeartStorage.fallbackState();
      closeClearModal();
      notify("本机记录已清除");
      return render();
    }
  });

  backButton.addEventListener("click", function () {
    var previous = historyStack.pop();
    if (previous) {
      state.view = previous;
      save();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setView("welcome", false);
    }
  });

  window.addEventListener("error", function () {
    if (app) {
      app.innerHTML = '<section class="panel stack"><h2>页面遇到一点小问题</h2><p>你可以刷新页面恢复。如果仍然无法继续，可以清除本机记录后重新开始。</p><div class="button-row"><button class="btn danger" type="button" data-action="clear-open">立即清除本机记录</button></div></section>';
    }
  });

  render();
})();
