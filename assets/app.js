/* Estudo XK0-006 · motor do site (sem dependências, sem build). */
(function () {
  "use strict";
  var XK = window.XK;
  var KEY = "xk0006:";

  /* ---------- utilidades ---------- */
  function store(k, v) {
    try {
      if (v === undefined) { var s = localStorage.getItem(KEY + k); return s ? JSON.parse(s) : null; }
      localStorage.setItem(KEY + k, JSON.stringify(v));
    } catch (e) { return null; }
    return v;
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  /* `código` vira <code> */
  function rich(s) { return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function domainById(id) { for (var i = 0; i < XK.domains.length; i++) if (XK.domains[i].id === id) return XK.domains[i]; return null; }
  XK.store = store;

  /* ---------- topo e rodapé ---------- */
  XK.chrome = function (active) {
    var top = document.getElementById("top");
    if (top) {
      var links = [["index.html", "Início", "home"]];
      XK.domains.forEach(function (d) { links.push([d.slug, "D" + d.id, "d" + d.id]); });
      links.push(["simulado.html", "Simulado", "exam"]);
      top.className = "topbar";
      top.innerHTML = '<div class="container gutter">' +
        '<a class="brand" href="index.html"><span class="logo has-img"><img src="assets/tux.svg" alt="" width="32" height="32" onerror="var s=this.parentNode;s.className=\'logo\';s.textContent=\'$_\';"></span><span>CompTIA Linux+ <span class="brand-code">XK0-006 V8</span></span></a>' +
        '<nav class="nav" aria-label="Seções">' + links.map(function (l) {
          var title = l[2].charAt(0) === "d" ? ' title="' + esc(domainById(+l[2].slice(1)).pt) + '"' : "";
          return '<a href="' + l[0] + '"' + title + (l[2] === active ? ' aria-current="page"' : "") + ">" + l[1] + "</a>";
        }).join("") + "</nav></div>";
    }
    var foot = document.getElementById("foot");
    if (foot) {
      foot.innerHTML = '<div class="container gutter">' +
        "<p style=\"margin:0\">Material de estudo independente e gratuito. Não é oficial e não tem afiliação com a CompTIA. As questões são autorais e não são da prova real.</p>" +
        '<p style="margin:0">Objetivos oficiais: <a href="https://www.comptia.org/en-us/certifications/linux/" rel="noopener">página do Linux+ na CompTIA</a>. Encontrou um erro? Abra uma issue no repositório.</p><p style="margin:0">Tux, o pinguim do Linux, foi criado por Larry Ewing com o GIMP.</p></div>';
    }
  };

  /* ---------- início ---------- */
  XK.initHome = function () {
    XK.chrome("home");
    var grid = document.getElementById("domains");
    grid.innerHTML = XK.domains.map(function (d) {
      var best = store("best:d" + d.id);
      var bestTxt = best ? '<span class="best' + (best >= 80 ? " ok" : "") + '">Melhor simulado: ' + best + "%</span>" : '<span class="best muted">Ainda não fez o simulado</span>';
      var n = (XK.content[d.id] && XK.content[d.id].questions.length) || 0;
      return '<a class="domain" href="' + d.slug + '">' +
        '<span class="num"><span>DOMÍNIO ' + d.id + ".0</span><b>" + d.weight + "%</b></span>" +
        '<span class="weight" aria-hidden="true"><span style="width:' + (d.weight / 25 * 100) + '%"></span></span>' +
        "<h3>" + esc(d.pt) + "</h3>" +
        '<span class="muted small" style="font-family:var(--mono)">' + esc(d.title) + "</span>" +
        "<p>" + esc(d.blurb) + "</p>" +
        '<span class="small muted">' + d.objectives.length + " objetivos · " + n + " questões</span>" + bestTxt + "</a>";
    }).join("");
    var ex = document.getElementById("explainers");
    if (ex) ex.innerHTML = XK.explainers.map(function (e) {
      return '<a class="explainer" href="' + e.href + '"><span class="tag">' + esc(e.tag) + "</span><b>" + esc(e.title) + "</b><span>" + esc(e.text) + "</span></a>";
    }).join("");
    var full = store("best:full");
    var fb = document.getElementById("fullBest");
    if (fb && full) fb.textContent = "Sua melhor nota no simulado completo: " + full + " (aprovação: " + XK.exam.passScore + ")";
  };

  /* ---------- página de domínio ---------- */
  XK.initDomain = function (id) {
    var d = domainById(id), c = XK.content[id];
    XK.chrome("d" + id);
    document.title = "Domínio " + id + ": " + d.pt + " · CompTIA Linux+ XK0-006 V8";
    $("#dEyebrow").textContent = "Domínio " + id + ".0 · " + d.weight + "% da prova";
    $("#dTitle").textContent = d.pt;
    $("#dSub").textContent = d.title + ". " + d.blurb;
    $("#dObjectives").innerHTML = d.objectives.map(function (o) { return "<li><b>" + o[0] + "</b><span>" + esc(o[1]) + "</span></li>"; }).join("");
    var ex = XK.explainers.filter(function (e) { return e.tag.charAt(0) === String(id); });
    var exBox = $("#dExplainers");
    if (ex.length) {
      exBox.innerHTML = ex.map(function (e) { return '<a class="explainer" href="' + e.href + '"><span class="tag">' + esc(e.tag) + "</span><b>" + esc(e.title) + "</b><span>" + esc(e.text) + "</span></a>"; }).join("");
    } else { exBox.parentNode.hidden = true; }

    var tabs = document.querySelectorAll(".tab");
    function select(name) {
      tabs.forEach(function (t) {
        var on = t.dataset.tab === name;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        document.getElementById("p-" + t.dataset.tab).hidden = !on;
      });
      store("tab:d" + id, name);
    }
    tabs.forEach(function (t) { t.addEventListener("click", function () { select(t.dataset.tab); }); });
    renderCards(c.cards);
    renderLab(id, c.lab);
    renderClassifier(c.classify);
    renderDomainQuiz(id, c.questions);
    select(store("tab:d" + id) || "fichas");
  };

  /* fichas */
  function renderCards(cards) {
    var root = $("#p-fichas"), order = cards.slice(), i = 0;
    root.innerHTML =
      '<div class="flash-wrap">' +
      '<p class="muted small" style="margin:0">Clique na ficha (ou aperte espaço) para virar. Use ← → para navegar.</p>' +
      '<button class="flash" id="flash" type="button" aria-live="polite"><div class="flash-inner">' +
      '<div class="face front"><span class="lbl">Pergunta</span><span class="txt" id="fFront"></span></div>' +
      '<div class="face back"><span class="lbl">Resposta</span><span class="txt" id="fBack"></span></div>' +
      "</div></button>" +
      '<span class="flash-count" id="fCount"></span>' +
      '<div class="row"><button class="btn" id="fPrev" type="button">← Anterior</button>' +
      '<button class="btn" id="fShuf" type="button">Embaralhar</button>' +
      '<button class="btn primary" id="fNext" type="button">Próxima →</button></div></div>';
    var flash = $("#flash", root);
    function draw() {
      var wasFlipped = flash.classList.contains("flipped");
      flash.classList.remove("flipped");
      function fill() {
        $("#fFront", root).innerHTML = rich(order[i].f);
        $("#fBack", root).innerHTML = rich(order[i].b);
      }
      /* espera a ficha desvirar para não mostrar a resposta da próxima */
      if (wasFlipped) { $("#fFront", root).innerHTML = rich(order[i].f); setTimeout(fill, 300); } else fill();
      $("#fCount", root).textContent = "Ficha " + (i + 1) + " de " + order.length;
    }
    flash.addEventListener("click", function () { flash.classList.toggle("flipped"); });
    $("#fPrev", root).addEventListener("click", function () { i = (i - 1 + order.length) % order.length; draw(); });
    $("#fNext", root).addEventListener("click", function () { i = (i + 1) % order.length; draw(); });
    $("#fShuf", root).addEventListener("click", function () { order = shuffle(cards); i = 0; draw(); });
    document.addEventListener("keydown", function (e) {
      if (root.hidden || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") { i = (i + 1) % order.length; draw(); }
      if (e.key === "ArrowLeft") { i = (i - 1 + order.length) % order.length; draw(); }
    });
    draw();
  }

  /* laboratório */
  function termHTML(t) {
    return t.split("\n").map(function (line) {
      if (/^\s*#/.test(line)) return '<span class="c">' + esc(line) + "</span>";
      if (/^\$ /.test(line)) return '<span class="p">$</span>' + esc(line.slice(1));
      return esc(line);
    }).join("\n");
  }
  function renderLab(id, lab) {
    var root = $("#p-lab");
    root.innerHTML = '<p class="muted" style="margin:0 0 14px">Faça na sua VM (Rocky/Alma para a família RPM e Ubuntu para a família Debian). Tire um snapshot antes. Marque cada tarefa quando conseguir fazer sem consultar.</p>' +
      '<p class="labprog" id="labProg"></p><ol class="lab" id="labList"></ol>';
    var list = $("#labList", root);
    lab.forEach(function (t, k) {
      var li = document.createElement("li");
      var key = "lab:d" + id + ":" + k, done = !!store(key);
      if (done) li.classList.add("done");
      li.innerHTML = '<div class="lab-head"><input type="checkbox" id="lab' + k + '"' + (done ? " checked" : "") + ' aria-label="Concluída">' +
        '<div><h3><label for="lab' + k + '">' + esc(t.t) + "</label></h3><p>" + rich(t.d) + "</p></div></div>" +
        '<div class="term"><pre>' + termHTML(t.cmd) + "</pre></div>" +
        '<p class="check"><b>Confira:</b> ' + rich(t.check) + "</p>";
      li.querySelector("input").addEventListener("change", function (e) {
        store(key, e.target.checked);
        li.classList.toggle("done", e.target.checked);
        prog();
      });
      list.appendChild(li);
    });
    function prog() {
      var n = 0; lab.forEach(function (_, k) { if (store("lab:d" + id + ":" + k)) n++; });
      $("#labProg", root).textContent = n + " de " + lab.length + " tarefas concluídas";
    }
    prog();
  }

  /* classificador */
  function renderClassifier(cfg) {
    var root = $("#p-classificador");
    var items, selected, errors, placed;
    function start() {
      items = shuffle(cfg.items); selected = null; errors = 0; placed = 0;
      root.innerHTML = '<p style="margin:0 0 6px"><b>' + esc(cfg.title) + "</b></p>" +
        '<p class="muted small" style="margin:0 0 14px">Clique num item e depois na categoria certa.</p>' +
        '<div class="pool" id="pool"></div>' +
        '<div class="cls-cats" id="cats" style="margin-top:16px"></div>' +
        '<div class="cls-msg" id="clsMsg" style="margin-top:14px">Escolha um item.</div>' +
        '<div class="row" style="margin-top:12px"><button class="btn" id="clsReset" type="button">Recomeçar</button></div>';
      var pool = $("#pool", root), cats = $("#cats", root);
      cfg.cats.forEach(function (cat, ci) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "cat"; b.dataset.ci = ci;
        b.innerHTML = "<h4>" + esc(cat) + '</h4><span class="placed"></span>';
        b.addEventListener("click", function () { drop(ci, b); });
        cats.appendChild(b);
      });
      items.forEach(function (it) {
        var p = document.createElement("button");
        p.type = "button"; p.className = "pill"; p.textContent = it.t;
        p.addEventListener("click", function () {
          if (selected) selected.el.classList.remove("sel");
          selected = { el: p, it: it }; p.classList.add("sel");
          cats.querySelectorAll(".cat").forEach(function (c) { c.classList.add("armed"); });
          msg("Agora clique na categoria de " + it.t + ".", "");
        });
        pool.appendChild(p);
      });
      $("#clsReset", root).addEventListener("click", start);
    }
    function msg(t, cls) { var m = $("#clsMsg", root); m.className = "cls-msg " + cls; m.textContent = t; }
    function drop(ci, catEl) {
      if (!selected) { msg("Primeiro clique num item.", ""); return; }
      var it = selected.it, el = selected.el;
      if (it.c === ci) {
        el.classList.remove("sel"); el.classList.add("ok"); el.disabled = true;
        catEl.querySelector(".placed").appendChild(el);
        placed++;
        msg("Certo! " + (it.why || ""), "ok");
        selected = null;
        root.querySelectorAll(".cat").forEach(function (c) { c.classList.remove("armed"); });
        if (placed === items.length) {
          msg("Terminou! " + (errors === 0 ? "Sem nenhum erro." : errors + (errors === 1 ? " erro" : " erros") + " no caminho. Recomece para fixar."), "ok");
        }
      } else {
        errors++;
        el.classList.remove("no"); void el.offsetWidth; el.classList.add("no");
        msg("Não é " + cfg.cats[ci] + ". Tente outra categoria.", "no");
      }
    }
    start();
  }

  /* ---------- motor de questões ---------- */
  function prepare(q, domainId) {
    var opts = q.o.map(function (t, k) { return { t: t, ok: k === 0 }; });
    return { q: q.q, opts: shuffle(opts), e: q.e, ref: q.ref || "", d: domainId };
  }
  var LETTERS = "ABCDE";

  function renderDomainQuiz(id, bank) {
    var root = $("#p-simulado");
    var N = Math.min(15, bank.length), list, i, score, answers;
    function intro() {
      var best = store("best:d" + id);
      root.innerHTML = '<div class="card quiz"><h2>Simulado do domínio</h2>' +
        "<p style=\"margin:0\">" + N + " questões sorteadas de um banco de " + bank.length + ". Você vê a resposta e a explicação logo depois de cada uma. A meta é passar de 80%.</p>" +
        (best ? '<p class="small muted" style="margin:0">Sua melhor nota: ' + best + "%</p>" : "") +
        '<div><button class="btn primary" id="qStart" type="button">Começar</button></div></div>';
      $("#qStart", root).addEventListener("click", begin);
    }
    function begin() {
      list = shuffle(bank).slice(0, N).map(function (q) { return prepare(q, id); });
      i = 0; score = 0; answers = [];
      ask();
    }
    function ask() {
      var q = list[i];
      root.innerHTML = '<div class="card quiz">' +
        '<div class="q-top"><span>QUESTÃO ' + (i + 1) + " DE " + list.length + "</span><span>ACERTOS: " + score + "</span></div>" +
        '<div class="bar"><span style="width:' + (i / list.length * 100) + '%"></span></div>' +
        (q.ref ? '<span class="q-tag">Objetivo ' + esc(q.ref) + "</span>" : "") +
        '<p class="q-text">' + rich(q.q) + "</p>" +
        '<div class="opts" id="opts"></div><div id="after"></div></div>';
      var box = $("#opts", root);
      q.opts.forEach(function (o, k) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "opt";
        b.innerHTML = '<span class="k">' + LETTERS[k] + "</span><span>" + rich(o.t) + "</span>";
        b.addEventListener("click", function () { choose(k); });
        box.appendChild(b);
      });
    }
    function choose(k) {
      var q = list[i], ok = q.opts[k].ok;
      if (ok) score++;
      answers.push({ q: q, pick: k, ok: ok });
      var btns = root.querySelectorAll(".opt");
      btns.forEach(function (b, j) {
        b.disabled = true;
        if (q.opts[j].ok) b.classList.add("right");
        else if (j === k) b.classList.add("wrong");
      });
      var last = i === list.length - 1;
      $("#after", root).innerHTML = '<div class="explain ' + (ok ? "ok" : "no") + '"><b>' + (ok ? "Correto!" : "Não foi dessa vez.") + "</b>" + rich(q.e) + "</div>" +
        '<div class="row" style="margin-top:12px"><button class="btn primary" id="qNext" type="button">' + (last ? "Ver resultado" : "Próxima →") + "</button></div>";
      root.querySelector(".q-top span:last-child").textContent = "ACERTOS: " + score;
      var nx = $("#qNext", root); nx.focus();
      nx.addEventListener("click", function () { if (last) finish(); else { i++; ask(); } });
    }
    function finish() {
      var pct = Math.round(score / list.length * 100);
      var best = store("best:d" + id) || 0;
      if (pct > best) store("best:d" + id, pct);
      root.innerHTML = '<div class="card quiz"><span class="q-top">RESULTADO</span>' +
        '<p class="result-big ' + (pct >= 80 ? "pass" : "fail") + '">' + pct + "%</p>" +
        "<p style=\"margin:0\">" + score + " de " + list.length + " certas. " + (pct >= 80 ? "Meta atingida. Siga para o próximo domínio ou para o simulado completo." : "Releia as fichas, refaça o laboratório e tente de novo. As questões mudam a cada rodada.") + "</p>" +
        '<div class="row"><button class="btn primary" id="qAgain" type="button">Fazer de novo</button></div>' +
        "<h3 style=\"margin-top:8px\">Revisão</h3>" + reviewHTML(answers) + "</div>";
      $("#qAgain", root).addEventListener("click", begin);
    }
    intro();
  }

  function reviewHTML(answers) {
    return '<div class="review">' + answers.map(function (a, n) {
      var right = a.q.opts.filter(function (o) { return o.ok; })[0].t;
      var picked = a.pick == null ? "(sem resposta)" : a.q.opts[a.pick].t;
      return '<details class="' + (a.ok ? "ok" : "no") + '"' + (a.ok ? "" : " open") + "><summary>" + (n + 1) + ". " + rich(a.q.q) + "</summary>" +
        (a.ok ? "" : "<p><b>Sua resposta:</b> " + rich(picked) + "</p>") +
        "<p><b>Correta:</b> " + rich(right) + "</p><p>" + rich(a.q.e) + "</p></details>";
    }).join("") + "</div>";
  }

  /* ---------- simulado completo ---------- */
  XK.initExam = function () {
    XK.chrome("exam");
    var root = document.getElementById("exam"), bar = document.getElementById("examBar");
    var SIZES = { full: { n: XK.exam.maxQuestions, min: XK.exam.minutes }, short: { n: 45, min: 45 } };
    var mode = store("exam:mode") || "prova", size = store("exam:size") || "full";
    var list, cur, picks, flags, confirmed, endAt, tick, finished, runMode;

    function plan(total) {
      var bankSizes = {}, avail = 0;
      XK.domains.forEach(function (d) { bankSizes[d.id] = XK.content[d.id].questions.length; avail += bankSizes[d.id]; });
      var n = Math.min(total, avail);
      var raw = XK.domains.map(function (d) { var x = n * d.weight / 100; return { id: d.id, base: Math.floor(x), rem: x - Math.floor(x) }; });
      var sum = raw.reduce(function (s, r) { return s + r.base; }, 0);
      raw.slice().sort(function (a, b) { return b.rem - a.rem; }).forEach(function (r) { if (sum < n) { r.base++; sum++; } });
      raw.forEach(function (r) { r.base = Math.min(r.base, bankSizes[r.id]); });
      return raw;
    }
    function intro() {
      bar.hidden = true;
      var s = SIZES[size], p = plan(s.n), best = store("best:full");
      var count = p.reduce(function (a, r) { return a + r.base; }, 0);
      var secs = Math.round(s.min * 60 / count);
      function choice(group, value, cur, title, text) {
        return '<button class="choice" type="button" data-g="' + group + '" data-v="' + value + '" aria-pressed="' + (cur === value) + '"><b>' + title + "</b><span>" + text + "</span></button>";
      }
      root.innerHTML = '<div class="card quiz">' +
        '<p class="eyebrow" style="margin:0">Simulado completo</p><h1 style="margin:0">Como na prova</h1>' +
        '<div class="stats">' +
        '<div class="stat"><b>' + count + "</b><span>questões</span></div>" +
        '<div class="stat"><b>' + (mode === "prova" ? s.min + " min" : "Livre") + "</b><span>" + (mode === "prova" ? "de tempo" : "sem cronômetro") + "</span></div>" +
        '<div class="stat"><b>' + XK.exam.passScore + "</b><span>para passar (de " + XK.exam.maxScore + ")</span></div></div>" +
        '<div><p class="sec-lbl">Modo</p><div class="choices">' +
        choice("mode", "prova", mode, "Prova", "Com cronômetro, sem mostrar as respostas. Você pode marcar questões para revisar. O resultado sai no fim.") +
        choice("mode", "treino", mode, "Treino", "Sem cronômetro. Confirme cada resposta e veja a explicação na hora.") +
        "</div></div>" +
        '<div><p class="sec-lbl">Tamanho</p><div class="choices">' +
        choice("size", "full", size, "Completo · " + plan(SIZES.full.n).reduce(function (a, r) { return a + r.base; }, 0) + " questões", "Ritmo da prova real: cerca de " + Math.round(SIZES.full.min * 60 / SIZES.full.n) + " segundos por questão.") +
        choice("size", "short", size, "Curto · " + SIZES.short.n + " questões", "Mesma proporção por domínio, em " + SIZES.short.min + " minutos.") +
        "</div></div>" +
        '<div><p class="sec-lbl">Questões por domínio</p><ul class="dist">' +
        p.map(function (r) { var d = domainById(r.id); return "<li><span>" + d.id + " · " + esc(d.pt) + " · " + d.weight + '%</span><span class="n">' + r.base + " q.</span></li>"; }).join("") +
        "</ul></div>" +
        '<p class="small muted" style="margin:0">A CompTIA não divulga a fórmula da nota. Aqui a nota é uma conversão linear dos acertos para a escala de ' + XK.exam.minScore + " a " + XK.exam.maxScore + ". A prova real também tem questões práticas (PBQ), que este simulado não reproduz." + (mode === "prova" ? "" : " No modo Treino a nota não entra no seu recorde.") + "</p>" +
        (best ? '<p class="small" style="margin:0">Sua melhor nota no modo Prova: <b>' + best + "</b></p>" : "") +
        '<div><button class="btn primary" id="exStart" type="button">Começar simulado</button></div></div>';
      root.querySelectorAll(".choice").forEach(function (b) {
        b.addEventListener("click", function () {
          if (b.dataset.g === "mode") { mode = b.dataset.v; store("exam:mode", mode); } else { size = b.dataset.v; store("exam:size", size); }
          intro();
        });
      });
      $("#exStart").addEventListener("click", function () { begin(p, s.min); });
    }
    function begin(p, minutes) {
      runMode = mode;
      list = [];
      p.forEach(function (r) { shuffle(XK.content[r.id].questions).slice(0, r.base).forEach(function (q) { list.push(prepare(q, r.id)); }); });
      list = shuffle(list);
      cur = 0; finished = false;
      picks = list.map(function () { return null; }); flags = list.map(function () { return false; }); confirmed = list.map(function () { return false; });
      bar.hidden = false;
      bar.innerHTML = '<div class="container gutter">' +
        (runMode === "prova" ? '<span class="timer" id="timer" aria-label="Tempo restante"></span>' : '<span class="timer">Treino</span>') +
        '<span class="small muted" id="answered"></span><span style="margin-left:auto"></span>' +
        '<button class="btn primary" id="exEnd" type="button">Entregar</button></div>';
      $("#exEnd").addEventListener("click", askFinish);
      clearInterval(tick);
      if (runMode === "prova") { endAt = Date.now() + minutes * 60000; tick = setInterval(updTimer, 1000); updTimer(); }
      draw();
      window.scrollTo(0, 0);
    }
    function updTimer() {
      var left = Math.max(0, endAt - Date.now()), m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
      var t = $("#timer"); if (!t) return;
      t.textContent = (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
      t.classList.toggle("low", left < 10 * 60000);
      if (left <= 0 && !finished) finish(true);
    }
    function statusText() {
      var answered = picks.filter(function (x) { return x !== null; }).length;
      if (runMode === "prova") return answered + " de " + list.length + " respondidas";
      var done = 0, ok = 0;
      list.forEach(function (q, k) { if (confirmed[k]) { done++; if (q.opts[picks[k]].ok) ok++; } });
      return done + " de " + list.length + " · " + ok + " certas";
    }
    function draw() {
      var q = list[cur], treino = runMode === "treino", locked = treino && confirmed[cur];
      $("#answered").textContent = statusText();
      var last = cur === list.length - 1;
      var mainBtn;
      if (treino && !locked) mainBtn = '<button class="btn primary" id="exConfirm" type="button"' + (picks[cur] === null ? " disabled" : "") + ">Confirmar resposta</button>";
      else mainBtn = '<button class="btn primary" id="exNext" type="button">' + (last ? "Terminar" : "Próxima →") + "</button>";
      var explain = "";
      if (locked) {
        var ok = q.opts[picks[cur]].ok;
        explain = '<div class="explain ' + (ok ? "ok" : "no") + '"><b>' + (ok ? "Correto!" : "Não foi dessa vez.") + "</b>" + rich(q.e) + "</div>";
      }
      root.innerHTML = '<div class="card quiz">' +
        '<div class="q-top"><span>QUESTÃO ' + (cur + 1) + " DE " + list.length + "</span>" + (q.ref ? "<span>Objetivo " + esc(q.ref) + "</span>" : "") + "</div>" +
        '<p class="q-text">' + rich(q.q) + '</p><div class="opts" id="opts"></div>' + explain +
        '<div class="row"><button class="btn" id="exPrev" type="button"' + (cur === 0 ? " disabled" : "") + ">← Anterior</button>" +
        (treino ? "" : '<button class="btn flagbtn" id="exFlag" type="button" aria-pressed="' + flags[cur] + '">' + (flags[cur] ? "Marcada para revisão" : "Marcar para revisão") + "</button>") +
        mainBtn + "</div></div>" +
        '<div class="card"><h3>Mapa da prova</h3><p class="small muted" style="margin:0 0 10px">' +
        (treino ? "Verde: acertou. Cinza: errou." : "Verde: respondida. Traço: marcada para revisão.") +
        '</p><div class="grid-nav" id="gridNav"></div></div><div id="confirmBox"></div>';
      var box = $("#opts");
      q.opts.forEach(function (o, k) {
        var b = document.createElement("button");
        b.type = "button";
        var cls = "opt";
        if (locked) { if (o.ok) cls += " right"; else if (k === picks[cur]) cls += " wrong"; b.disabled = true; }
        else if (picks[cur] === k) cls += " chosen";
        b.className = cls;
        b.setAttribute("aria-pressed", picks[cur] === k ? "true" : "false");
        b.innerHTML = '<span class="k">' + LETTERS[k] + "</span><span>" + rich(o.t) + "</span>";
        b.addEventListener("click", function () { picks[cur] = k; draw(); });
        box.appendChild(b);
      });
      $("#exPrev").addEventListener("click", function () { if (cur > 0) { cur--; draw(); } });
      if ($("#exNext")) $("#exNext").addEventListener("click", function () { if (!last) { cur++; draw(); } else askFinish(); });
      if ($("#exConfirm")) $("#exConfirm").addEventListener("click", function () { if (picks[cur] !== null) { confirmed[cur] = true; draw(); } });
      if ($("#exFlag")) $("#exFlag").addEventListener("click", function () { flags[cur] = !flags[cur]; draw(); });
      var g = $("#gridNav");
      list.forEach(function (qq, k) {
        var b = document.createElement("button");
        b.type = "button"; b.textContent = k + 1;
        var c = "";
        if (treino) { if (confirmed[k]) c = qq.opts[picks[k]].ok ? "answered" : "missed"; }
        else c = (picks[k] !== null ? "answered" : "") + (flags[k] ? " flag" : "");
        b.className = c + (k === cur ? " cur" : "");
        b.setAttribute("aria-label", "Questão " + (k + 1));
        b.addEventListener("click", function () { cur = k; draw(); });
        g.appendChild(b);
      });
    }
    function askFinish() {
      var blank = runMode === "treino" ? confirmed.filter(function (x) { return !x; }).length : picks.filter(function (x) { return x === null; }).length;
      var marked = flags.filter(Boolean).length;
      var cb = $("#confirmBox");
      cb.innerHTML = '<div class="notice"><p><b>Entregar o simulado?</b></p><p>' +
        (blank ? blank + " questões estão sem resposta e contam como erro. " : "Todas as questões foram respondidas. ") + (marked ? marked + " estão marcadas para revisão." : "") +
        '</p><div class="row" style="margin-top:10px"><button class="btn primary" id="cfYes" type="button">Entregar agora</button><button class="btn" id="cfNo" type="button">Continuar</button></div></div>';
      $("#cfYes").addEventListener("click", function () { finish(false); });
      $("#cfNo").addEventListener("click", function () { cb.innerHTML = ""; });
      cb.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    function finish(timeout) {
      finished = true; clearInterval(tick);
      bar.hidden = true;
      var answers = list.map(function (q, k) {
        var counted = runMode === "treino" ? confirmed[k] : picks[k] !== null;
        return { q: q, pick: counted ? picks[k] : null, ok: counted && q.opts[picks[k]].ok };
      });
      var right = answers.filter(function (a) { return a.ok; }).length;
      var pct = right / list.length;
      var scaled = Math.round(XK.exam.minScore + (XK.exam.maxScore - XK.exam.minScore) * pct);
      var pass = scaled >= XK.exam.passScore;
      if (runMode === "prova") { var best = store("best:full") || 0; if (scaled > best) store("best:full", scaled); }
      var rows = XK.domains.map(function (d) {
        var mine = answers.filter(function (a) { return a.q.d === d.id; });
        var ok = mine.filter(function (a) { return a.ok; }).length;
        var p = mine.length ? Math.round(ok / mine.length * 100) : 0;
        var color = p >= 80 ? "var(--done)" : p >= 70 ? "var(--muted)" : "var(--ink)";
        return "<tr><td>" + d.id + '.0 <a href="' + d.slug + '">' + esc(d.pt) + '</a></td><td class="n">' + ok + "/" + mine.length + '</td><td class="n">' + p + '%</td><td><div class="minibar"><span style="width:' + p + "%;background:" + color + '"></span></div></td></tr>';
      }).join("");
      var weak = XK.domains.filter(function (d) {
        var mine = answers.filter(function (a) { return a.q.d === d.id; });
        return mine.length && mine.filter(function (a) { return a.ok; }).length / mine.length < .7;
      });
      root.innerHTML = '<div class="card quiz">' +
        '<span class="q-top">' + (timeout ? "O TEMPO ACABOU · " : "") + "RESULTADO · MODO " + runMode.toUpperCase() + "</span>" +
        '<p class="result-big ' + (pass ? "pass" : "fail") + '">' + scaled + "</p>" +
        '<p style="margin:0"><b>' + (pass ? "Aprovado" : "Ainda não") + "</b> pela régua de " + XK.exam.passScore + ". Você acertou " + right + " de " + list.length + " (" + Math.round(pct * 100) + "%).</p>" +
        '<div class="tbl"><table class="report"><thead><tr><th>Domínio</th><th>Acertos</th><th>%</th><th>Desempenho</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
        (weak.length ? '<div class="notice"><p><b>Revise primeiro:</b> ' + weak.map(function (d) { return '<a href="' + d.slug + '">' + esc(d.pt) + "</a>"; }).join(", ") + " (abaixo de 70%).</p></div>" : "") +
        '<div class="row"><button class="btn primary" id="exAgain" type="button">Novo simulado</button></div>' +
        '<h3 style="margin-top:8px">Revisão das questões</h3>' + reviewHTML(answers) + "</div>";
      $("#exAgain").addEventListener("click", intro);
      window.scrollTo(0, 0);
    }
    intro();
  };
})();
