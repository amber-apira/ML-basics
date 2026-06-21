/* ============================================================
   Machine Learning Academy — app logic (no build step, vanilla JS)
   ============================================================ */
(function () {
  "use strict";

  var COURSE = window.ML_COURSE;
  var STORE_KEY = "ml-academy-progress-v1";

  /* ---------------- DOM refs ---------------- */
  var sidebarEl = document.getElementById("sidebar");
  var scrimEl = document.getElementById("sidebar-scrim");
  var mainEl = document.getElementById("main");
  var menuToggle = document.getElementById("menu-toggle");
  var progFill = document.getElementById("topbar-progress-fill");
  var progLabel = document.getElementById("topbar-progress-label");

  /* ---------------- Icons ---------------- */
  var ICONS = {
    compass:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    trend:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/></svg>',
    scale:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-3 6a3 3 0 0 0 6 0z"/><path d="M19 7l-3 6a3 3 0 0 0 6 0z"/><path d="M7 21h10"/></svg>',
    tree:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="15" r="2.5"/><circle cx="18" cy="15" r="2.5"/><path d="M12 7.5v4M12 11.5L6.8 13.4M12 11.5l5.2 1.9"/><path d="M6 17.5V21M18 17.5V21"/></svg>',
    cluster:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="7" r="2"/><circle cx="6" cy="13" r="2"/><circle cx="10" cy="10" r="2"/><circle cx="17" cy="16" r="2"/><circle cx="18" cy="9" r="2"/><circle cx="14" cy="18" r="2"/></svg>',
    network:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6.8l3.3 4M7 17.2l3.3-4M13.7 11l3.3-4M13.7 13l3.3 4"/></svg>',
    atom:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4.5"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)"/></svg>',
  };
  function icon(name) {
    return ICONS[name] || ICONS.compass;
  }

  /* ---------------- Progress store ---------------- */
  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }
  function saveProgress(p) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(p));
    } catch (e) {}
  }
  var progress = loadProgress();

  function lessonKey(unitId, lessonId) {
    return unitId + "/" + lessonId;
  }
  function getLessonState(unitId, lessonId) {
    var k = lessonKey(unitId, lessonId);
    if (!progress[k]) progress[k] = { correct: {}, done: false };
    if (!progress[k].correct) progress[k].correct = {};
    return progress[k];
  }
  function isLessonDone(unit, lesson) {
    var st = progress[lessonKey(unit.id, lesson.id)];
    if (!st) return false;
    if (!lesson.questions || lesson.questions.length === 0) return !!st.done;
    for (var i = 0; i < lesson.questions.length; i++) {
      if (!st.correct[i]) return false;
    }
    return true;
  }
  function unitProgress(unit) {
    var done = 0;
    unit.lessons.forEach(function (l) {
      if (isLessonDone(unit, l)) done++;
    });
    return { done: done, total: unit.lessons.length };
  }
  function overallProgress() {
    var done = 0,
      total = 0;
    COURSE.units.forEach(function (u) {
      var p = unitProgress(u);
      done += p.done;
      total += p.total;
    });
    return { done: done, total: total, pct: total ? Math.round((done / total) * 100) : 0 };
  }
  function updateTopbarProgress() {
    var o = overallProgress();
    progFill.style.width = o.pct + "%";
    progLabel.textContent = o.pct + "%";
  }

  /* ---------------- Lookup helpers ---------------- */
  function findUnit(unitId) {
    return COURSE.units.filter(function (u) {
      return u.id === unitId;
    })[0];
  }
  function findLesson(unit, lessonId) {
    if (!unit) return null;
    return unit.lessons.filter(function (l) {
      return l.id === lessonId;
    })[0];
  }
  // Flat ordered list of {unit, lesson} for prev/next.
  function flatLessons() {
    var out = [];
    COURSE.units.forEach(function (u) {
      u.lessons.forEach(function (l) {
        out.push({ unit: u, lesson: l });
      });
    });
    return out;
  }

  /* ---------------- Mini markdown renderer ---------------- */
  function escapeHtml(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
  // Inline: keep $...$ math intact; apply **bold** and `code` to the rest.
  function renderInline(text) {
    // Split out inline math segments so formatting/escaping doesn't touch them.
    var parts = text.split(/(\$[^$]+\$)/g);
    return parts
      .map(function (part) {
        if (part.length > 1 && part[0] === "$" && part[part.length - 1] === "$") {
          // Escape <, >, & so innerHTML stays valid; KaTeX reads the decoded text node.
          return escapeHtml(part);
        }
        var out = escapeHtml(part);
        // inline code
        out = out.replace(/`([^`]+)`/g, function (_, c) {
          return "<code>" + c + "</code>";
        });
        // bold
        out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
        return out;
      })
      .join("");
  }

  function renderMarkdown(md) {
    md = md.replace(/\r\n/g, "\n");
    // 1) Extract fenced code blocks.
    var codeBlocks = [];
    md = md.replace(/```([a-zA-Z0-9]*)\n([\s\S]*?)```/g, function (_, lang, code) {
      codeBlocks.push({ lang: lang || "plaintext", code: code.replace(/\n$/, "") });
      return "\n@@@CODE" + (codeBlocks.length - 1) + "@@@\n";
    });

    var lines = md.split("\n");
    var html = [];
    var i = 0;

    function flushParagraph(buf) {
      if (buf.length) {
        html.push("<p>" + renderInline(buf.join(" ")) + "</p>");
      }
    }

    while (i < lines.length) {
      var line = lines[i];
      var trimmed = line.trim();

      if (trimmed === "") {
        i++;
        continue;
      }

      // code placeholder
      var codeMatch = trimmed.match(/^@@@CODE(\d+)@@@$/);
      if (codeMatch) {
        var cb = codeBlocks[parseInt(codeMatch[1], 10)];
        html.push(
          '<pre><code class="language-' +
            cb.lang +
            '">' +
            escapeHtml(cb.code) +
            "</code></pre>"
        );
        i++;
        continue;
      }

      // display math on its own line: $$ ... $$
      if (trimmed.indexOf("$$") === 0 && trimmed.lastIndexOf("$$") === trimmed.length - 2 && trimmed.length > 4) {
        html.push('<div class="math-block">' + escapeHtml(trimmed) + "</div>");
        i++;
        continue;
      }

      // headings
      if (trimmed.indexOf("### ") === 0) {
        html.push("<h3>" + renderInline(trimmed.slice(4)) + "</h3>");
        i++;
        continue;
      }
      if (trimmed.indexOf("## ") === 0) {
        html.push("<h2>" + renderInline(trimmed.slice(3)) + "</h2>");
        i++;
        continue;
      }

      // unordered list
      if (/^[-*]\s+/.test(trimmed)) {
        var items = [];
        while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
          items.push("<li>" + renderInline(lines[i].trim().replace(/^[-*]\s+/, "")) + "</li>");
          i++;
        }
        html.push("<ul>" + items.join("") + "</ul>");
        continue;
      }

      // ordered list
      if (/^\d+\.\s+/.test(trimmed)) {
        var oitems = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          oitems.push("<li>" + renderInline(lines[i].trim().replace(/^\d+\.\s+/, "")) + "</li>");
          i++;
        }
        html.push("<ol>" + oitems.join("") + "</ol>");
        continue;
      }

      // paragraph (gather consecutive plain lines)
      var pbuf = [];
      while (i < lines.length) {
        var l = lines[i];
        var t = l.trim();
        if (
          t === "" ||
          /^@@@CODE\d+@@@$/.test(t) ||
          t.indexOf("## ") === 0 ||
          t.indexOf("### ") === 0 ||
          /^[-*]\s+/.test(t) ||
          /^\d+\.\s+/.test(t) ||
          (t.indexOf("$$") === 0 && t.lastIndexOf("$$") === t.length - 2 && t.length > 4)
        ) {
          break;
        }
        pbuf.push(t);
        i++;
      }
      flushParagraph(pbuf);
    }

    return html.join("\n");
  }

  function typesetAndHighlight(container) {
    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
          ],
          throwOnError: false,
        });
      } catch (e) {}
    }
    if (window.hljs) {
      container.querySelectorAll("pre code").forEach(function (block) {
        try {
          window.hljs.highlightElement(block);
        } catch (e) {}
      });
    }
  }

  /* ---------------- Sidebar ---------------- */
  function buildSidebar(active) {
    // active: {view, unitId, lessonId}
    var parts = [];
    parts.push(
      '<a class="nav-home' +
        (active.view === "home" ? " active" : "") +
        '" href="#/">' +
        '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 9.5V21h14V9.5"/></svg>' +
        "Course home</a>"
    );

    COURSE.units.forEach(function (unit) {
      var up = unitProgress(unit);
      var isOpen = active.unitId === unit.id;
      parts.push('<div class="nav-unit' + (isOpen ? " open" : "") + '" data-unit="' + unit.id + '">');
      parts.push(
        '<button class="nav-unit-head" data-toggle="' + unit.id + '">' +
          '<span class="nav-unit-badge" style="background:' + unit.color + '">' + unit.number + "</span>" +
          '<span class="nav-unit-title">' + unit.title +
          '<br><span class="nav-unit-meta">' + up.done + "/" + up.total + " lessons</span></span>" +
          '<svg class="nav-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18"/></svg>' +
          "</button>"
      );
      parts.push('<ul class="nav-lessons">');
      unit.lessons.forEach(function (lesson) {
        var done = isLessonDone(unit, lesson);
        var isActive = active.lessonId === lesson.id && active.unitId === unit.id;
        parts.push(
          '<li class="nav-lesson' + (done ? " done" : "") + '">' +
            '<a class="' + (isActive ? "active" : "") + '" href="#/lesson/' + unit.id + "/" + lesson.id + '">' +
            '<span class="nav-check">✓</span>' +
            '<span>' + lesson.title + "</span>" +
            "</a></li>"
        );
      });
      parts.push("</ul></div>");
    });

    sidebarEl.innerHTML = parts.join("");

    // toggle handlers
    sidebarEl.querySelectorAll("[data-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var unitDiv = btn.closest(".nav-unit");
        unitDiv.classList.toggle("open");
      });
    });
  }

  /* ---------------- Views ---------------- */
  function progressColor(pct) {
    if (pct >= 100) return "var(--good)";
    return "linear-gradient(90deg, var(--brand), #22c55e)";
  }

  function renderHome() {
    var o = overallProgress();
    var html = [];
    html.push('<section class="hero">');
    html.push("<h1>" + COURSE.title + "</h1>");
    html.push("<p>" + COURSE.tagline + " Work through bite-sized lessons with worked math, real Python, and multiple-choice checks that only reveal the answer after you try.</p>");

    var resume = firstUnfinishedLesson();
    html.push('<div class="hero-actions">');
    if (resume) {
      var label = o.done > 0 ? "Continue learning" : "Start the course";
      html.push('<a class="btn btn-primary" href="#/lesson/' + resume.unit.id + "/" + resume.lesson.id + '">' + label + " &nbsp;→</a>");
    }
    html.push('<a class="btn btn-ghost" href="#unit-list">Browse units</a>');
    html.push("</div>");

    html.push('<div class="hero-stats">');
    html.push('<div class="hero-stat"><strong>' + COURSE.units.length + "</strong><span>Units</span></div>");
    html.push('<div class="hero-stat"><strong>' + flatLessons().length + "</strong><span>Lessons</span></div>");
    html.push('<div class="hero-stat"><strong>' + countQuestions() + "</strong><span>Practice questions</span></div>");
    html.push('<div class="hero-stat"><strong>' + o.pct + '%</strong><span>Completed</span></div>');
    html.push("</div>");
    html.push("</section>");

    html.push('<div class="section-head" id="unit-list"><h2>Course units</h2><p>Seven units take you from the fundamentals to scientific machine learning.</p></div>');

    html.push('<div class="unit-grid">');
    COURSE.units.forEach(function (unit) {
      var up = unitProgress(unit);
      var pct = up.total ? Math.round((up.done / up.total) * 100) : 0;
      html.push('<a class="unit-card" href="#/unit/' + unit.id + '">');
      html.push('<div class="unit-card-top">');
      html.push('<span class="unit-icon" style="background:' + unit.color + '">' + icon(unit.icon) + "</span>");
      html.push('<div><div class="unit-kicker">Unit ' + unit.number + "</div><h3>" + unit.title + "</h3></div>");
      html.push("</div>");
      html.push("<p>" + unit.description + "</p>");
      html.push('<div class="unit-card-foot">');
      html.push('<div class="progress-bar"><div style="width:' + pct + "%;background:" + progressColor(pct) + '"></div></div>');
      html.push('<span class="progress-label">' + up.done + "/" + up.total + "</span>");
      html.push("</div>");
      html.push("</a>");
    });
    html.push("</div>");

    html.push('<p class="footer-note">Your progress is saved automatically in this browser. Built as a fully offline, self-contained site.</p>');

    mainEl.innerHTML = html.join("");
    buildSidebar({ view: "home" });
  }

  function renderUnit(unitId) {
    var unit = findUnit(unitId);
    if (!unit) return renderHome();
    var up = unitProgress(unit);
    var pct = up.total ? Math.round((up.done / up.total) * 100) : 0;

    var html = [];
    html.push('<nav class="crumbs"><a href="#/">Home</a> &nbsp;/&nbsp; Unit ' + unit.number + "</nav>");
    html.push('<div class="unit-hero">');
    html.push('<span class="unit-icon" style="background:' + unit.color + '">' + icon(unit.icon) + "</span>");
    html.push("<div><h1>" + unit.title + "</h1><p>" + unit.description + "</p>");
    html.push('<div class="unit-card-foot" style="max-width:340px;margin-top:14px"><div class="progress-bar"><div style="width:' + pct + "%;background:" + progressColor(pct) + '"></div></div><span class="progress-label">' + pct + "%</span></div>");
    html.push("</div></div>");

    html.push('<div class="lesson-list">');
    unit.lessons.forEach(function (lesson, idx) {
      var done = isLessonDone(unit, lesson);
      html.push('<a class="lesson-row' + (done ? " done" : "") + '" href="#/lesson/' + unit.id + "/" + lesson.id + '">');
      html.push('<span class="lesson-num">' + (done ? "✓" : idx + 1) + "</span>");
      html.push('<div class="lesson-row-body"><h3>' + lesson.title + "</h3><p>" + lesson.summary + "</p></div>");
      html.push('<div class="lesson-row-meta"><span>' + (lesson.minutes || 8) + " min</span><span>" + (lesson.questions ? lesson.questions.length : 0) + " Q</span></div>");
      html.push("</a>");
    });
    html.push("</div>");

    mainEl.innerHTML = html.join("");
    buildSidebar({ view: "unit", unitId: unitId });
    mainEl.focus();
  }

  function renderLesson(unitId, lessonId) {
    var unit = findUnit(unitId);
    var lesson = findLesson(unit, lessonId);
    if (!unit || !lesson) return renderHome();

    var flat = flatLessons();
    var idx = -1;
    for (var f = 0; f < flat.length; f++) {
      if (flat[f].unit.id === unitId && flat[f].lesson.id === lessonId) {
        idx = f;
        break;
      }
    }
    var prev = idx > 0 ? flat[idx - 1] : null;
    var next = idx < flat.length - 1 ? flat[idx + 1] : null;

    var html = [];
    html.push('<article class="lesson">');
    html.push(
      '<nav class="crumbs"><a href="#/">Home</a> &nbsp;/&nbsp; <a href="#/unit/' +
        unit.id +
        '">' +
        unit.title +
        "</a></nav>"
    );
    html.push('<div class="lesson-head">');
    html.push('<div class="unit-kicker" style="color:' + unit.color + '">Unit ' + unit.number + " · " + unit.title + "</div>");
    html.push("<h1>" + lesson.title + "</h1>");
    html.push('<p class="lesson-sub">' + lesson.summary + "</p>");
    html.push("</div>");

    if (lesson.goals && lesson.goals.length) {
      html.push('<div class="goals"><h2>What you\'ll learn</h2><ul>');
      lesson.goals.forEach(function (g) {
        html.push("<li>" + escapeHtml(g) + "</li>");
      });
      html.push("</ul></div>");
    }

    html.push('<div class="prose">' + renderMarkdown(lesson.content) + "</div>");

    // Quiz
    if (lesson.questions && lesson.questions.length) {
      html.push('<section class="quiz" id="quiz">');
      html.push('<div class="quiz-head"><h2>Check your understanding</h2><span class="quiz-badge">' + lesson.questions.length + " questions</span></div>");
      html.push('<p class="quiz-intro">Pick an answer and press <strong>Check</strong>. The correct answer stays hidden until you\'ve given it a try.</p>');
      lesson.questions.forEach(function (q, qi) {
        html.push(buildQuestionHtml(q, qi));
      });
      html.push('<div class="lesson-complete" id="lesson-complete"><span class="lc-icon">★</span><div><strong>Lesson complete!</strong>You answered every question correctly. Nice work.</div></div>');
      html.push("</section>");
    }

    // footer nav
    html.push('<nav class="lesson-nav">');
    if (prev) {
      html.push('<a class="prev" href="#/lesson/' + prev.unit.id + "/" + prev.lesson.id + '"><span class="ln-label">← Previous</span><span class="ln-title">' + prev.lesson.title + "</span></a>");
    } else {
      html.push('<a class="prev disabled" href="#/"><span class="ln-label">← Previous</span><span class="ln-title">—</span></a>');
    }
    if (next) {
      html.push('<a class="next" href="#/lesson/' + next.unit.id + "/" + next.lesson.id + '"><span class="ln-label">Next →</span><span class="ln-title">' + next.lesson.title + "</span></a>");
    } else {
      html.push('<a class="next" href="#/"><span class="ln-label">Finish →</span><span class="ln-title">Back to course home</span></a>');
    }
    html.push("</nav>");

    html.push("</article>");

    mainEl.innerHTML = html.join("");
    typesetAndHighlight(mainEl);
    buildSidebar({ view: "lesson", unitId: unitId, lessonId: lessonId });

    if (lesson.questions && lesson.questions.length) {
      wireQuiz(unit, lesson);
    }
    window.scrollTo(0, 0);
    mainEl.focus();
  }

  function buildQuestionHtml(q, qi) {
    var letters = ["A", "B", "C", "D", "E", "F"];
    var h = [];
    h.push('<div class="q-card" data-q="' + qi + '">');
    h.push(
      '<div class="q-prompt"><span class="q-index">' +
        (qi + 1) +
        ".</span><span class=\"q-text\">" +
        renderInline(q.q) +
        '</span><span class="q-status-pill todo" data-status>To do</span></div>'
    );
    h.push('<ul class="choices">');
    q.choices.forEach(function (c, ci) {
      h.push(
        '<button class="choice" data-choice="' +
          ci +
          '"><span class="marker">' +
          letters[ci] +
          '</span><span class="choice-text">' +
          renderInline(c) +
          "</span></button>"
      );
    });
    h.push("</ul>");
    h.push('<div class="q-actions">');
    h.push('<button class="btn btn-solid" data-check disabled>Check answer</button>');
    h.push('<button class="link-btn" data-reveal hidden>Reveal answer</button>');
    h.push("</div>");
    h.push('<div class="q-feedback" data-feedback></div>');
    h.push("</div>");
    return h.join("");
  }

  function wireQuiz(unit, lesson) {
    var state = getLessonState(unit.id, lesson.id);

    lesson.questions.forEach(function (q, qi) {
      var card = mainEl.querySelector('.q-card[data-q="' + qi + '"]');
      if (!card) return;
      var choiceEls = card.querySelectorAll(".choice");
      var checkBtn = card.querySelector("[data-check]");
      var revealBtn = card.querySelector("[data-reveal]");
      var feedback = card.querySelector("[data-feedback]");
      var statusPill = card.querySelector("[data-status]");
      var selected = null;
      var solved = !!state.correct[qi];

      function lockCorrect() {
        choiceEls.forEach(function (el, ci) {
          el.disabled = true;
          el.classList.remove("selected", "incorrect");
          if (ci === q.answer) el.classList.add("correct");
        });
        checkBtn.disabled = true;
        checkBtn.textContent = "Solved";
        revealBtn.hidden = true;
        statusPill.className = "q-status-pill correct";
        statusPill.textContent = "Correct";
        feedback.className = "q-feedback is-correct show";
        feedback.innerHTML =
          '<span class="q-feedback-title">Correct!</span>' + renderInline(q.explain);
        typesetAndHighlight(feedback);
      }

      if (solved) {
        lockCorrect();
        return;
      }

      choiceEls.forEach(function (el) {
        el.addEventListener("click", function () {
          if (el.disabled) return;
          selected = parseInt(el.getAttribute("data-choice"), 10);
          choiceEls.forEach(function (c) {
            c.classList.remove("selected", "incorrect");
          });
          el.classList.add("selected");
          checkBtn.disabled = false;
          // clear stale feedback if user re-picks after a wrong try
          feedback.className = "q-feedback";
          feedback.innerHTML = "";
        });
      });

      checkBtn.addEventListener("click", function () {
        if (selected === null) return;
        if (selected === q.answer) {
          state.correct[qi] = true;
          saveProgress(progress);
          lockCorrect();
          updateTopbarProgress();
          refreshLessonCompletion(unit, lesson);
          refreshSidebarStatus(unit, lesson);
        } else {
          var chosenEl = card.querySelector('.choice[data-choice="' + selected + '"]');
          chosenEl.classList.remove("selected");
          chosenEl.classList.add("incorrect");
          chosenEl.disabled = true;
          checkBtn.disabled = true;
          revealBtn.hidden = false;
          feedback.className = "q-feedback is-wrong show";
          feedback.innerHTML =
            '<span class="q-feedback-title">Not quite — try again.</span>' +
            renderInline(q.explain);
          typesetAndHighlight(feedback);
        }
      });

      revealBtn.addEventListener("click", function () {
        choiceEls.forEach(function (el, ci) {
          el.disabled = true;
          el.classList.remove("selected");
          if (ci === q.answer) el.classList.add("correct");
        });
        checkBtn.disabled = true;
        revealBtn.hidden = true;
        statusPill.textContent = "Answer shown";
        feedback.className = "q-feedback is-correct show";
        feedback.innerHTML =
          '<span class="q-feedback-title">Answer revealed</span>' + renderInline(q.explain);
        typesetAndHighlight(feedback);
      });
    });

    refreshLessonCompletion(unit, lesson);
  }

  function refreshLessonCompletion(unit, lesson) {
    var banner = document.getElementById("lesson-complete");
    if (!banner) return;
    if (isLessonDone(unit, lesson)) banner.classList.add("show");
    else banner.classList.remove("show");
  }

  function refreshSidebarStatus(unit, lesson) {
    // Update the sidebar lesson item + unit counts without full rebuild.
    buildSidebar({ view: "lesson", unitId: unit.id, lessonId: lesson.id });
  }

  /* ---------------- helpers for home ---------------- */
  function countQuestions() {
    var n = 0;
    COURSE.units.forEach(function (u) {
      u.lessons.forEach(function (l) {
        n += l.questions ? l.questions.length : 0;
      });
    });
    return n;
  }
  function firstUnfinishedLesson() {
    var flat = flatLessons();
    for (var i = 0; i < flat.length; i++) {
      if (!isLessonDone(flat[i].unit, flat[i].lesson)) return flat[i];
    }
    return flat[0];
  }

  /* ---------------- Router ---------------- */
  function route() {
    closeSidebar();
    var hash = location.hash.replace(/^#/, "");
    var parts = hash.split("/").filter(Boolean); // e.g. ["lesson","unit","lesson"]
    updateTopbarProgress();

    if (parts.length === 0 || parts[0] === "") {
      renderHome();
      return;
    }
    if (parts[0] === "unit" && parts[1]) {
      renderUnit(parts[1]);
      return;
    }
    if (parts[0] === "lesson" && parts[1] && parts[2]) {
      renderLesson(parts[1], parts[2]);
      return;
    }
    renderHome();
  }

  /* ---------------- Sidebar mobile toggle ---------------- */
  function openSidebar() {
    sidebarEl.classList.add("open");
    scrimEl.hidden = false;
  }
  function closeSidebar() {
    sidebarEl.classList.remove("open");
    scrimEl.hidden = true;
  }
  menuToggle.addEventListener("click", function () {
    if (sidebarEl.classList.contains("open")) closeSidebar();
    else openSidebar();
  });
  scrimEl.addEventListener("click", closeSidebar);

  /* ---------------- Boot ---------------- */
  window.addEventListener("hashchange", route);
  if (window.hljs && window.hljs.configure) {
    window.hljs.configure({ ignoreUnescapedHTML: true });
  }
  route();
})();
