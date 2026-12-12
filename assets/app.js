/* BioLern – Lern-App ohne Backend.
   Themen werden über window.LERNAPP.registerTopic(...) aus den
   einzelnen topics/<name>/topic.js Dateien registriert. */
(function () {
  "use strict";

  var topics = [];
  var categories = [];

  window.LERNAPP = {
    registerTopic: function (topic) {
      topics.push(topic);
    },
    registerCategory: function (category) {
      categories.push(category);
    }
  };

  var state = {
    category: null,
    topic: null,
    order: [],
    index: 0,
    score: 0,
    answered: false
  };

  var TYPE_LABELS = {
    label: "Abbildung beschriften",
    fill: "Skizze ausfüllen",
    text: "Freitext-Frage",
    mc: "Multiple Choice"
  };

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function showView(id) {
    ["view-topics", "view-quiz", "view-result"].forEach(function (v) {
      $("#" + v).classList.toggle("hidden", v !== id);
    });
    window.scrollTo(0, 0);
  }

  /* ---------- Ansicht 1: Kategorieauswahl ---------- */
  function renderCategories() {
    var view = $("#view-topics");
    view.innerHTML = "";
    view.appendChild(el("h2", "section-title", "Wähle eine Kategorie"));
    var grid = el("div", "topic-grid");
    categories.forEach(function (cat) {
      var card = el("button", "topic-card category-card");
      card.appendChild(el("div", "emoji", cat.emoji || "📚"));
      card.appendChild(el("h3", null, cat.title));
      card.appendChild(el("p", null, cat.description || ""));
      card.appendChild(el("span", "count",
        cat.topicIds.length + " Themen"));
      card.addEventListener("click", function () {
        state.category = cat;
        renderTopics();
      });
      grid.appendChild(card);
    });
    view.appendChild(grid);
    showView("view-topics");
  }

  /* ---------- Ansicht 2: Themenauswahl innerhalb der Kategorie ---------- */
  function renderTopics() {
    var view = $("#view-topics");
    view.innerHTML = "";
    var back = el("button", "btn secondary", "← Alle Kategorien");
    back.style.marginBottom = "1rem";
    back.addEventListener("click", renderCategories);
    view.appendChild(back);
    view.appendChild(el("h2", "section-title",
      (state.category ? state.category.title + " – " : "") + "Wähle ein Thema zum Üben"));
    var grid = el("div", "topic-grid");
    var catTopics = topics.filter(function (t) {
      return !state.category || state.category.topicIds.indexOf(t.id) !== -1;
    });
    catTopics.forEach(function (topic) {
      var card = el("button", "topic-card");
      card.appendChild(el("div", "emoji", topic.emoji || "📖"));
      card.appendChild(el("h3", null, topic.title));
      card.appendChild(el("p", null, topic.description));
      card.appendChild(el("span", "count", topic.questions.length + " Fragen"));
      card.addEventListener("click", function () { startQuiz(topic); });
      grid.appendChild(card);
    });
    view.appendChild(grid);
    showView("view-topics");
  }

  /* ---------- Quiz starten ---------- */
  function startQuiz(topic) {
    state.topic = topic;
    state.order = shuffle(topic.questions);
    state.index = 0;
    state.score = 0;
    renderQuestion();
  }

  function renderQuestion() {
    state.answered = false;
    var q = state.order[state.index];
    var view = $("#view-quiz");
    view.innerHTML = "";

    var top = el("div", "quiz-top");
    if (state.category) {
      top.appendChild(el("div", "quiz-counter", state.category.title));
    }
    var track = el("div", "progress-track");
    var fill = el("div", "progress-fill");
    fill.style.width = (state.index / state.order.length * 100) + "%";
    track.appendChild(fill);
    top.appendChild(track);
    top.appendChild(el("div", "quiz-counter",
      "Frage " + (state.index + 1) + " von " + state.order.length));
    view.appendChild(top);

    var card = el("div", "question-card");
    card.appendChild(el("span", "q-type-badge", TYPE_LABELS[q.type] || q.type));
    card.appendChild(el("h3", null, q.title));
    if (q.instruction) card.appendChild(el("p", "instruction", q.instruction));

    if (q.type === "mc") renderMc(card, q);
    else if (q.type === "text") renderText(card, q);
    else if (q.type === "label") renderLabel(card, q);
    else if (q.type === "fill") renderFill(card, q);

    view.appendChild(card);
    showView("view-quiz");
  }

  function addButtonRow(card, buttons) {
    var row = el("div", "btn-row");
    buttons.forEach(function (b) { row.appendChild(b); });
    card.appendChild(row);
    return row;
  }

  function feedbackNode(card) {
    var fb = el("div", "feedback");
    card.appendChild(fb);
    return fb;
  }

  function nextButton(label) {
    var btn = el("button", "btn", label || "Weiter ➜");
    btn.addEventListener("click", function () {
      state.index++;
      if (state.index >= state.order.length) renderResult();
      else renderQuestion();
    });
    return btn;
  }

  /* ---------- Multiple Choice ---------- */
  function renderMc(card, q) {
    var selected = -1;
    var fb = feedbackNode(card);
    var optionsWrap = el("div", "mc-options");
    var letters = "ABCDEFGH";

    q.options.forEach(function (opt, i) {
      var optEl = el("div", "mc-option");
      optEl.appendChild(el("span", "letter", letters[i]));
      optEl.appendChild(el("span", null, opt));
      optEl.addEventListener("click", function () {
        if (state.answered) return;
        selected = i;
        Array.prototype.forEach.call(optionsWrap.children, function (c, j) {
          c.classList.toggle("selected", j === i);
        });
      });
      optionsWrap.appendChild(optEl);
    });
    card.appendChild(optionsWrap);

    var checkBtn = el("button", "btn", "Antwort prüfen");
    var nextBtn = nextButton();
    nextBtn.style.display = "none";
    addButtonRow(card, [checkBtn, nextBtn]);

    checkBtn.addEventListener("click", function () {
      if (state.answered) return;
      if (selected === -1) {
        fb.className = "feedback show bad";
        fb.textContent = "Bitte wähle zuerst eine Antwort aus.";
        return;
      }
      state.answered = true;
      var correct = selected === q.correct;
      if (correct) state.score++;
      Array.prototype.forEach.call(optionsWrap.children, function (c, j) {
        c.classList.remove("selected");
        if (j === q.correct) c.classList.add("correct");
        else if (j === selected) c.classList.add("wrong");
      });
      fb.className = "feedback show " + (correct ? "ok" : "bad");
      fb.textContent = correct
        ? "✔ Richtig! " + (q.explanation || "")
        : "✘ Leider falsch. " + (q.explanation || "");
      checkBtn.style.display = "none";
      nextBtn.style.display = "";
    });
  }

  /* ---------- Freitext ---------- */
  function renderText(card, q) {
    var fb = feedbackNode(card);
    var ta = el("textarea", "answer-input");
    ta.placeholder = "Schreibe deine Antwort hier …";
    card.appendChild(ta);

    var submitBtn = el("button", "btn", "Antwort abschicken");
    var selfRow = el("div", "btn-row");
    selfRow.style.display = "none";
    var modelBox = el("div", "model-answer");
    modelBox.style.display = "none";

    addButtonRow(card, [submitBtn]);
    card.appendChild(selfRow);
    card.appendChild(modelBox);

    submitBtn.addEventListener("click", function () {
      if (state.answered) return;
      if (!ta.value.trim()) {
        fb.className = "feedback show bad";
        fb.textContent = "Bitte gib zuerst eine Antwort ein.";
        return;
      }
      state.answered = true;
      submitBtn.style.display = "none";
      modelBox.style.display = "block";
      var strong = el("strong", null, "Musterlösung:");
      modelBox.appendChild(strong);
      modelBox.appendChild(document.createTextNode(q.modelAnswer));
      fb.className = "feedback show ok";
      fb.textContent = "Vergleiche deine Antwort mit der Musterlösung und bewerte dich selbst:";
      var rightBtn = el("button", "btn", "✔ Habe ich richtig");
      var wrongBtn = el("button", "btn secondary", "✘ Nicht ganz richtig");
      rightBtn.addEventListener("click", function () {
        state.score++;
        finishText(selfRow, fb, "ok", "Punkt erhalten – gut gemacht!");
      });
      wrongBtn.addEventListener("click", function () {
        finishText(selfRow, fb, "bad", "Kein Punkt – schau dir die Musterlösung nochmal genau an.");
      });
      selfRow.appendChild(rightBtn);
      selfRow.appendChild(wrongBtn);
      selfRow.appendChild(nextButton());
      selfRow.style.display = "flex";
    });

    function finishText(row, fbEl, cls, msg) {
      fbEl.className = "feedback show " + cls;
      fbEl.textContent = msg;
      row.querySelectorAll("button").forEach(function (b) {
        if (b.textContent.indexOf("Weiter") === 0) return;
        b.style.display = "none";
      });
    }
  }

  /* ---------- Abbildung beschriften ---------- */
  function renderLabel(card, q) {
    var fb = feedbackNode(card);
    var stage = el("div", "label-stage");
    var wrap = el("div", q.image ? "label-img-wrap" : "label-svg-wrap");
    var svg = null;

    if (q.image) {
      var img = document.createElement("img");
      img.src = q.image;
      img.alt = q.title;
      img.className = "label-img";
      wrap.appendChild(img);
      q.hotspots.forEach(function (h, i) {
        var b = el("button", "hs-img");
        b.type = "button";
        b.setAttribute("data-id", h.id);
        b.style.left = h.x + "%";
        b.style.top = h.y + "%";
        b.appendChild(el("span", "hs-num", String(i + 1)));
        b.appendChild(el("span", "hs-tag", ""));
        wrap.appendChild(b);
      });
    } else {
      var holder = document.createElement("div");
      holder.innerHTML = q.svg;
      svg = holder.firstElementChild;
      wrap.appendChild(svg);
    }
    stage.appendChild(wrap);

    var assignments = {};   // hotspotId -> term
    var termByHotspot = {}; // term -> hotspotId
    var selectedTerm = null;

    var pool = el("div", "term-pool");
    var chipByTerm = {};
    shuffle(q.terms).forEach(function (term) {
      var chip = el("button", "term-chip", term);
      chip.addEventListener("click", function () {
        if (state.answered) return;
        if (chip.classList.contains("used")) {
          selectedTerm = term; // zum Verschieben erneut auswählen
        } else {
          selectedTerm = selectedTerm === term ? null : term;
        }
        Array.prototype.forEach.call(pool.children, function (c) {
          c.classList.toggle("selected", c.textContent === selectedTerm && !c.classList.contains("used"));
        });
      });
      chipByTerm[term] = chip;
      pool.appendChild(chip);
    });
    stage.appendChild(pool);
    card.appendChild(stage);

    var hsNodes = {};
    Array.prototype.forEach.call(stage.querySelectorAll("[data-id]"), function (g) {
      var id = g.getAttribute("data-id");
      hsNodes[id] = g;
      g.addEventListener("click", function () {
        if (state.answered) return;
        if (selectedTerm) {
          if (termByHotspot[selectedTerm]) {
            delete assignments[termByHotspot[selectedTerm]];
            hsNodes[termByHotspot[selectedTerm]].classList.remove("assigned");
          }
          assignments[id] = selectedTerm;
          termByHotspot[selectedTerm] = id;
          g.classList.add("assigned");
          var oldChip = chipByTerm[selectedTerm];
          oldChip.classList.add("used");
          oldChip.classList.remove("selected");
          selectedTerm = null;
        } else if (assignments[id]) {
          var t = assignments[id];
          delete assignments[id];
          delete termByHotspot[t];
          chipByTerm[t].classList.remove("used");
          g.classList.remove("assigned");
        }
        updateTags();
      });
    });

    function updateTags() {
      Array.prototype.forEach.call(stage.querySelectorAll("[data-id]"), function (g) {
        var id = g.getAttribute("data-id");
        if (q.image) {
          var tag = g.querySelector(".hs-tag");
          tag.textContent = assignments[id] || "";
        } else {
          var old = g.querySelector(".hs-label-tag");
          if (old) old.remove();
          if (assignments[id]) {
            var t = document.createElementNS("http://www.w3.org/2000/svg", "text");
            t.setAttribute("x", g.querySelector("circle").getAttribute("cx"));
            t.setAttribute("y", (parseFloat(g.querySelector("circle").getAttribute("cy")) + 30).toString());
            t.setAttribute("class", "hs-label-tag");
            t.setAttribute("fill", "#1d4ed8");
            t.textContent = assignments[id];
            g.appendChild(t);
          }
        }
      });
    }

    function resetAssignments() {
      assignments = {};
      termByHotspot = {};
      selectedTerm = null;
      Object.keys(hsNodes).forEach(function (id) {
        hsNodes[id].classList.remove("assigned", "correct-hs", "wrong-hs");
      });
      Array.prototype.forEach.call(pool.children, function (c) {
        c.classList.remove("used", "selected");
      });
      updateTags();
    }

    var checkBtn = el("button", "btn", "Antwort prüfen");
    var resetBtn = el("button", "btn secondary", "↺ Zurücksetzen");
    var skipBtn = el("button", "btn secondary", "Überspringen ⤼");
    var nextBtn = nextButton();
    nextBtn.style.display = "none";
    addButtonRow(card, [checkBtn, resetBtn, skipBtn, nextBtn]);

    resetBtn.addEventListener("click", function () {
      if (state.answered) return;
      resetAssignments();
    });

    skipBtn.addEventListener("click", function () {
      if (state.answered) return;
      state.index++;
      if (state.index >= state.order.length) renderResult();
      else renderQuestion();
    });

    checkBtn.addEventListener("click", function () {
      if (state.answered) return;
      var hotspots = q.hotspots;
      var missing = hotspots.filter(function (h) { return !assignments[h.id]; });
      if (missing.length > 0) {
        fb.className = "feedback show bad";
        fb.textContent = "Bitte beschrifte zuerst alle " + hotspots.length + " Stellen.";
        return;
      }
      state.answered = true;
      var allCorrect = true;
      hotspots.forEach(function (h) {
        var ok = assignments[h.id] === h.answer;
        if (!ok) allCorrect = false;
        hsNodes[h.id].classList.add(ok ? "correct-hs" : "wrong-hs");
        hsNodes[h.id].classList.remove("assigned");
      });
      if (allCorrect) state.score++;
      fb.className = "feedback show " + (allCorrect ? "ok" : "bad");
      fb.textContent = allCorrect
        ? "✔ Alles richtig beschriftet!"
        : "✘ Nicht alle Zuordnungen stimmen. Richtig wäre: " +
          hotspots.map(function (h) { return h.answer; }).join(", ") + ".";
      checkBtn.style.display = "none";
      resetBtn.style.display = "none";
      skipBtn.style.display = "none";
      nextBtn.style.display = "";
    });
  }

  /* ---------- Skizze ausfüllen (nummerierte Markierungen + Textfelder) ---------- */
  function normAnswer(s) {
    return (s || "").toLowerCase()
      .replace(/[^\p{L}\p{N} ]/gu, " ")
      .replace(/\s+/g, " ").trim();
  }

  function renderFill(card, q) {
    var fb = feedbackNode(card);
    var stage = el("div", "label-stage");
    var wrap = el("div", q.image ? "label-img-wrap" : "label-svg-wrap");

    if (q.image) {
      var img = document.createElement("img");
      img.src = q.image;
      img.alt = q.title;
      img.className = "label-img";
      wrap.appendChild(img);
      q.hotspots.forEach(function (h, i) {
        var dot = el("span", "hs-dot", String(i + 1));
        dot.style.left = h.x + "%";
        dot.style.top = h.y + "%";
        wrap.appendChild(dot);
      });
    } else {
      var holder = document.createElement("div");
      holder.innerHTML = q.svg;
      wrap.appendChild(holder.firstElementChild);
      wrap.classList.add("static");
    }
    stage.appendChild(wrap);
    card.appendChild(stage);

    var list = el("div", "fill-fields");
    var inputs = {};
    q.hotspots.forEach(function (h, i) {
      var row = el("div", "fill-row");
      row.setAttribute("data-id", h.id);
      row.appendChild(el("span", "fill-num", String(i + 1)));
      var inp = el("input", "fill-input");
      inp.type = "text";
      inp.placeholder = "Name eintragen …";
      inputs[h.id] = { input: inp, row: row };
      row.appendChild(inp);
      list.appendChild(row);
    });
    card.appendChild(list);

    var checkBtn = el("button", "btn", "Antwort prüfen");
    var nextBtn = nextButton();
    nextBtn.style.display = "none";
    addButtonRow(card, [checkBtn, nextBtn]);

    checkBtn.addEventListener("click", function () {
      if (state.answered) return;
      var allCorrect = true;
      var empty = false;
      q.hotspots.forEach(function (h) {
        var entry = inputs[h.id];
        var val = normAnswer(entry.input.value);
        if (!val) empty = true;
        var accepted = [h.answer].concat(h.alternatives || []).map(normAnswer);
        var ok = accepted.indexOf(val) !== -1;
        if (!ok) allCorrect = false;
        entry.row.classList.add(ok ? "correct" : "wrong");
        entry.row.classList.remove(ok ? "wrong" : "correct");
      });
      if (empty) {
        fb.className = "feedback show bad";
        fb.textContent = "Bitte fülle zuerst alle Felder aus.";
        return;
      }
      state.answered = true;
      if (allCorrect) state.score++;
      fb.className = "feedback show " + (allCorrect ? "ok" : "bad");
      fb.textContent = allCorrect
        ? "✔ Alles richtig eingetragen!"
        : "✘ Nicht alle Eingaben stimmen. Richtig wäre: " +
          q.hotspots.map(function (h) { return h.answer; }).join(", ") + ".";
      checkBtn.style.display = "none";
      nextBtn.style.display = "";
    });
  }

  /* ---------- Ansicht 3: Ergebnis mit Animation ---------- */
  function renderResult() {
    var view = $("#view-result");
    view.innerHTML = "";
    var total = state.order.length;
    var score = state.score;
    var pct = total === 0 ? 0 : Math.round((score / total) * 100);

    var card = el("div", "result-card");
    card.appendChild(el("h2", "section-title", state.topic.title + " – fertig!"));

    var ringWrap = el("div", "score-ring-wrap");
    var R = 80, CIRC = 2 * Math.PI * R;
    ringWrap.innerHTML =
      '<svg width="180" height="180" viewBox="0 0 180 180">' +
      '<circle class="score-ring-bg" cx="90" cy="90" r="' + R + '"></circle>' +
      '<circle class="score-ring-fg" cx="90" cy="90" r="' + R + '" style="stroke-dasharray:' + CIRC + ';stroke-dashoffset:' + CIRC + '"></circle>' +
      '</svg>';
    var center = el("div", "score-center");
    var percentEl = el("div", "percent", "0%");
    center.appendChild(percentEl);
    center.appendChild(el("div", "frac", score + " / " + total + " Punkte"));
    ringWrap.appendChild(center);
    card.appendChild(ringWrap);

    var stars = el("div", "stars");
    var starCount = pct >= 85 ? 3 : pct >= 60 ? 2 : pct >= 35 ? 1 : 0;
    for (var i = 0; i < 3; i++) {
      var s = el("span", "star" + (i < starCount ? " earned" : ""), "★");
      s.style.animationDelay = (0.6 + i * 0.35) + "s";
      stars.appendChild(s);
    }
    card.appendChild(stars);

    var msg = pct >= 85 ? "Hervorragend! Du beherrschst das Thema." :
              pct >= 60 ? "Gut gemacht! Ein bisschen Übung noch." :
              pct >= 35 ? "Schon ein Anfang – wiederhole das Thema." :
                          "Das Thema solltest du dir nochmal ansehen.";
    card.appendChild(el("p", "result-message", msg));

    var row = el("div", "btn-row");
    row.style.justifyContent = "center";
    var again = el("button", "btn", "↻ Nochmal üben");
    again.addEventListener("click", function () { startQuiz(state.topic); });
    var topicsBtn = el("button", "btn secondary", "Anderes Thema wählen");
    topicsBtn.addEventListener("click", renderTopics);
    var catsBtn = el("button", "btn secondary", "Andere Kategorie");
    catsBtn.addEventListener("click", renderCategories);
    row.appendChild(again);
    row.appendChild(topicsBtn);
    row.appendChild(catsBtn);
    card.appendChild(row);

    view.appendChild(card);
    showView("view-result");

    animateScore(percentEl, ringWrap.querySelector(".score-ring-fg"), CIRC, pct);
    if (pct >= 60) launchConfetti();
  }

  function animateScore(percentEl, ringEl, CIRC, pct) {
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      percentEl.textContent = Math.round(eased * pct) + "%";
      ringEl.style.strokeDashoffset = CIRC * (1 - (eased * pct) / 100);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Konfetti ---------- */
  function launchConfetti() {
    var canvas = $("#confetti-canvas");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var ctx = canvas.getContext("2d");
    var colors = ["#2563eb", "#7c3aed", "#16a34a", "#f59e0b", "#dc2626", "#ec4899"];
    var pieces = [];
    for (var i = 0; i < 160; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.5,
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        vy: 2 + Math.random() * 3.5,
        vx: -1.5 + Math.random() * 3,
        rot: Math.random() * Math.PI,
        vr: -0.1 + Math.random() * 0.2,
        color: colors[i % colors.length]
      });
    }
    var frames = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(function (p) {
        p.y += p.vy; p.x += p.vx; p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frames++;
      if (frames < 240) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- Start ---------- */
  document.addEventListener("DOMContentLoaded", renderCategories);
})();
