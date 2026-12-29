/* ============ THE P1 BUNCH — games & interactive engines ============
   Karaoke jingle player, Ring-Ring missions, Build-a-Sign,
   Memory Match, Word Search, Tap-to-Fill Coloring.
   Vanilla JS. Everything runs on the family's device. */
(function () {
  "use strict";
  var S = window.P1Sound, FX = window.P1FX, Badges = window.P1Badges;
  function $(id) { return document.getElementById(id); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ================= ICON SET (simple original line icons) ================= */
  var IC = {
    bulb: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="20" r="10" fill="#FFC531"/><path d="M20 36h8M20 41h8M24 30v3M10 8l3 3M38 8l-3 3M5 20h5M38 20h5"/></svg>',
    ladder: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round"><path d="M16 5v38M32 5v38M16 14h16M16 24h16M16 34h16"/></svg>',
    signarrow: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 44V18" /><path d="M8 8h24l6 5-6 5H8z" fill="#2D9CDB"/></svg>',
    printer: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M14 16V6h20v10" /><rect x="8" y="16" width="32" height="14" rx="3" fill="#F06595"/><rect x="14" y="26" width="20" height="12" fill="#fff"/><path d="M18 32h12"/></svg>',
    phone: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M10 8h8l3 10-5 4a24 24 0 0 0 10 10l4-5 10 3v8c0 2-2 4-4 4C20 42 6 28 6 12c0-2 2-4 4-4z" fill="#37B24D"/></svg>',
    mega: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20v8h6l16 9V11L14 20H8z" fill="#E63329"/><path d="M18 30v8M36 17c3 3 3 11 0 14M41 13c5 6 5 16 0 22"/></svg>',
    truck: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h24v20H4z" fill="#2D9CDB"/><path d="M28 20h9l7 7v5H28z" fill="#FFC531"/><circle cx="12" cy="34" r="4" fill="#fff"/><circle cx="34" cy="34" r="4" fill="#fff"/></svg>',
    wrench: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M30 6a9 9 0 1 0 9 12L24 33a4 4 0 0 1-6-6l6-6A9 9 0 0 0 30 6z" fill="#98A2B8"/></svg>',
    star: '<svg viewBox="0 0 48 48"><path d="M24 4l5.6 12.4 13.4 1.3-10 9 2.8 13.2L24 33.2l-11.8 6.7L15 26.7 5 17.7l13.4-1.3z" fill="#FFC531" stroke="#22304A" stroke-width="2.6" stroke-linejoin="round"/></svg>',
    icecream: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="16" r="9" fill="#F06595"/><path d="M16 22l8 20 8-20" fill="#FFC531"/></svg>',
    moon: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M36 30A15 15 0 1 1 18 12a12 12 0 0 0 18 18z" fill="#845EF7"/></svg>',
    lock: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round"><rect x="12" y="20" width="24" height="18" rx="3" fill="#98A2B8"/><path d="M17 20v-5a7 7 0 0 1 14 0v5"/><circle cx="24" cy="29" r="3" fill="#22304A"/></svg>',
    blanket: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M8 14c6-4 10 3 16 0s10 3 16 0v20c-6 4-10-3-16 0s-10-3-16 0z" fill="#2D9CDB"/></svg>',
    crayon: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M30 6l12 12-20 20H10V26z" fill="#37B24D"/><path d="M26 10l12 12M10 32h8"/></svg>',
    calendar: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round"><rect x="8" y="10" width="32" height="30" rx="4" fill="#fff"/><path d="M8 19h32M16 6v8M32 6v8"/><path d="M15 27l5 5 10-10" stroke="#37B24D"/></svg>',
    wind: '<svg viewBox="0 0 48 48" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round"><path d="M6 18h22a6 6 0 1 0-6-6M4 27h28a6 6 0 1 1-6 6"/></svg>'
  };

  /* ================= KARAOKE JINGLE =================
     PLACEHOLDER MELODY: a cheerful WebAudio tune carries the karaoke
     until the approved sung recording is delivered. When it lands,
     set JINGLE_AUDIO to its file path and the player will use the
     recording while the same line/word highlighting keeps time. */
  var JINGLE_AUDIO = ""; // e.g. "assets/jingle-final.mp3" — not yet delivered
  (function initJingle() {
    var box = $("jingle-lines"); if (!box) return;
    var LINES = [
      { words: ["P1", "Bunch,", "we're", "on", "the", "ball!"], notes: [523, 523, 587, 659, 587, 784] },
      { words: ["Big", "signs,", "small", "signs,", "we", "make", "'em", "all!"], notes: [523, 659, 587, 523, 587, 659, 587, 784] },
      { words: ["Ring-ring!", "Who", "you", "gonna", "call?"], notes: [880, 784, 659, 587, 523] },
      { words: ["P1", "Bunch!", "One", "call", "handles", "it", "all!"], notes: [523, 659, 587, 523, 587, 659, 784] }
    ];
    var WORD_T = 0.44, LAST_T = 0.85, GAP = 0.4;
    var lineEls = box.querySelectorAll(".jingle-line");
    var ball = $("jingle-ball"), playBtn = $("jingle-play"), timers = [], playing = false, audioEl = null;

    function clearState() {
      timers.forEach(clearTimeout); timers = [];
      lineEls.forEach(function (l) { l.classList.remove("active"); l.querySelectorAll(".w").forEach(function (w) { w.classList.remove("sung"); }); });
      ball.classList.remove("bouncing"); playing = false;
      playBtn.textContent = "▶ Sing Along!";
      if (audioEl) { audioEl.pause(); audioEl.currentTime = 0; }
    }
    function moveBall(wordEl, lineEl) {
      var bw = wordEl.offsetLeft + wordEl.offsetWidth / 2 - 11;
      ball.style.left = bw + "px";
      ball.style.top = (lineEl.offsetTop - 24) + "px";
    }
    function play() {
      if (playing) { clearState(); return; }
      clearState(); playing = true; playBtn.textContent = "⏸ Stop";
      ball.classList.add("bouncing");
      if (JINGLE_AUDIO) {
        audioEl = audioEl || new Audio(JINGLE_AUDIO);
        audioEl.play();
      }
      var t = 0.15;
      LINES.forEach(function (line, li) {
        var lineEl = lineEls[li];
        line.words.forEach(function (w, wi) {
          var wordEl = lineEl.querySelectorAll(".w")[wi];
          var dur = (wi === line.words.length - 1) ? LAST_T : WORD_T;
          timers.push(setTimeout((function (le, we, f) {
            return function () {
              lineEls.forEach(function (l) { l.classList.remove("active"); });
              le.classList.add("active"); we.classList.add("sung");
              moveBall(we, le);
              if (!JINGLE_AUDIO && S) S.tone(f, 0, dur * 0.92, "triangle", 0.16);
            };
          })(lineEl, wordEl, line.notes[wi]), t * 1000));
          t += dur;
        });
        t += GAP;
      });
      timers.push(setTimeout(function () {
        clearState();
        if (S) S.cheer();
        FX.toast("Great singing! Sing it again, superstar!");
      }, t * 1000));
    }
    playBtn.addEventListener("click", play);
  })();

  /* ================= RING-RING MISSIONS ================= */
  (function initMissions() {
    var stage = $("mission-stage"); if (!stage) return;
    var MISSIONS = [
      { who: "Sam", img: "assets/crew-sam.png", problem: "Help! The Scoop Shop's sign went DARK. Nobody can see it's open!",
        choices: [ { t: "Put in new light bulbs", ic: "bulb", ok: true }, { t: "Serve more ice cream", ic: "icecream" }, { t: "Wait for tomorrow", ic: "moon" } ],
        win: "Sam says: “Bulbs in, sign shining — the Scoop Shop is OPEN!”" },
      { who: "Uno", img: "assets/crew-uno.png", problem: "Oh no! The wind blew Bibi's Bakery sign right down!",
        choices: [ { t: "Hang it back up, strong and safe", ic: "ladder", ok: true }, { t: "Blow the wind back", ic: "wind" }, { t: "Cover it with a blanket", ic: "blanket" } ],
        win: "Uno says: “Hung it strong, checked it twice — Bibi's is back!”" },
      { who: "Codey", img: "assets/crew-codey.png", problem: "Tilly's Toy Shop is hiding — nobody can find it!",
        choices: [ { t: "A big sign with an arrow", ic: "signarrow", ok: true }, { t: "Shout really, really loud", ic: "mega" }, { t: "Keep it a secret", ic: "lock" } ],
        win: "Codey says: “Plan it first — now everybody can find Tilly's!”" },
      { who: "Valentina", img: "assets/crew-valentina.png", problem: "The Happy Pup opens TOMORROW — but its sign is totally blank!",
        choices: [ { t: "Print bright, happy letters", ic: "printer", ok: true }, { t: "Leave it blank and hope", ic: "moon" }, { t: "Draw on the wall", ic: "crayon" } ],
        win: "Valentina says: “Colors exact, letters bright — the Pup opens in style!”" },
      { who: "Liza", img: "assets/crew-liza.png", problem: "TWO shops need help at the very same time! What does the crew do?",
        choices: [ { t: "Make a plan and call the whole crew", ic: "calendar", ok: true }, { t: "Try to do it all alone", ic: "wrench" }, { t: "Take a little nap first", ic: "moon" } ],
        win: "Liza says: “One call — and the whole crew handled it together!”" },
      { who: "Rocco", img: "assets/crew-rocco.png", problem: "Mr. Scoop is sad. He thinks nobody will come to his shop.",
        choices: [ { t: "Tell the whole street the good news", ic: "mega", ok: true }, { t: "Don't tell anybody", ic: "lock" }, { t: "Hide the shop", ic: "blanket" } ],
        win: "Rocco says: “We told the street — and EVERYBODY came!”" }
    ];
    var order = shuffle(MISSIONS.slice()), idx = 0, solved = {};
    var phoneArea = $("phone-area"), missionArea = $("mission-area"), starRow = $("mission-stars");

    function drawStars() {
      starRow.innerHTML = MISSIONS.map(function (m) {
        return '<span class="' + (solved[m.who] ? "" : "slot-off") + '">' + IC.star + "</span>";
      }).join("");
    }
    function ringPhone() {
      missionArea.classList.add("hidden");
      phoneArea.classList.remove("hidden");
      var ph = $("phone-svg");
      ph.classList.add("ringing");
      if (S) S.ring(2);
      $("phone-status").textContent = "Ring-ring! The phone is ringing — tap ANSWER!";
    }
    function showMission() {
      var m = order[idx % order.length];
      $("phone-svg").classList.remove("ringing");
      phoneArea.classList.add("hidden");
      missionArea.classList.remove("hidden");
      $("mission-img").src = m.img;
      $("mission-who").textContent = m.who + " has a problem!";
      $("mission-problem").textContent = m.problem;
      $("mission-win").classList.add("hidden");
      var grid = $("mission-choices");
      grid.innerHTML = "";
      shuffle(m.choices.slice()).forEach(function (c) {
        var b = document.createElement("button");
        b.className = "choice"; b.type = "button";
        b.innerHTML = IC[c.ic] + "<span>" + c.t + "</span>";
        b.addEventListener("click", function () {
          if (c.ok) {
            b.classList.add("right");
            grid.querySelectorAll(".choice").forEach(function (x) { x.disabled = true; });
            solved[m.who] = true; drawStars();
            var win = $("mission-win");
            win.textContent = m.win; win.classList.remove("hidden");
            if (S) S.cheer();
            FX.confetti();
            var doneCount = Object.keys(solved).length;
            if (doneCount >= MISSIONS.length) {
              setTimeout(function () { Badges.award("mission"); }, 700);
              $("mission-next").textContent = "Play Again!";
            } else {
              $("mission-next").textContent = "Next Mission! (" + doneCount + " of " + MISSIONS.length + " solved)";
            }
            $("mission-next").classList.remove("hidden");
          } else {
            b.classList.add("wrong");
            if (S) S.tryAgain();
            setTimeout(function () { b.classList.remove("wrong"); }, 550);
            $("mission-win").textContent = "Good thinking, crew member — try another way!";
            $("mission-win").classList.remove("hidden");
          }
        });
        grid.appendChild(b);
      });
    }
    $("phone-answer").addEventListener("click", function () { if (S) S.pop(); showMission(); });
    $("mission-next").addEventListener("click", function () {
      idx++;
      if (idx >= order.length) { order = shuffle(MISSIONS.slice()); idx = 0; }
      ringPhone();
    });
    drawStars();
    ringPhone();
  })();

  /* ================= BUILD-A-SIGN =================
     Design it (shape/colors/word) → ASSEMBLE it (spell the word with
     letter tiles) → the letters chase-light to read the word aloud →
     CRANE finale: lift the finished sign and install it on the shop.
     The Sign Builder badge fires at the install, not before. */
  (function initBuild() {
    var svg = $("build-svg"); if (!svg) return;
    var state = { shape: "rect", signColor: "#E63329", letterColor: "#FFFFFF", word: "OPEN" };
    var shapes = { rect: $("shape-rect"), round: $("shape-round"), circle: $("shape-circle"), oval: $("shape-oval"), star: $("shape-star") };
    var textEl = $("sign-text");
    function render() {
      Object.keys(shapes).forEach(function (k) { shapes[k].style.display = (k === state.shape) ? "" : "none"; });
      shapes[state.shape].setAttribute("fill", state.signColor);
      textEl.setAttribute("fill", state.letterColor);
      var w = state.word || "OPEN";
      textEl.textContent = w;
      var size = Math.min(64, Math.floor(300 / Math.max(3, w.length * 0.58)));
      textEl.setAttribute("font-size", size);
    }

    /* ---------- step 5: letter assembly ---------- */
    var stage = "assemble"; // assemble → chase → crane → lifting → ready-to-place → placing → installed
    var letters = [], filled = [], selectedTile = null;
    function asmWord() {
      var w = (state.word || "OPEN").toUpperCase().replace(/\s+/g, "");
      return w || "OPEN";
    }
    function buildAssembly() {
      stage = "assemble"; selectedTile = null; filled = [];
      letters = asmWord().split("");
      var board = $("asm-board");
      board.style.background = state.signColor;
      board.style.boxShadow = "";
      var slotsEl = $("asm-slots");
      slotsEl.innerHTML = "";
      letters.forEach(function (ch, i) {
        var s = document.createElement("div");
        s.className = "asm-slot";
        s.setAttribute("data-idx", i);
        s.setAttribute("data-letter", ch);
        s.setAttribute("role", "button");
        s.setAttribute("aria-label", "Letter spot " + (i + 1));
        s.addEventListener("click", function () { tapSlot(s); });
        slotsEl.appendChild(s);
        filled.push(false);
      });
      var tray = $("asm-tray");
      tray.innerHTML = "";
      shuffle(letters.slice()).forEach(function (ch) {
        var t = document.createElement("button");
        t.type = "button"; t.className = "asm-tile"; t.textContent = ch;
        t.setAttribute("data-letter", ch);
        t.addEventListener("click", function () { tapTile(t); });
        tray.appendChild(t);
      });
      $("asm-status").textContent = "Tap a letter tile, then tap the spot where it goes on the sign!";
      $("crane-area").classList.add("hidden");
    }
    function tapTile(t) {
      if (stage !== "assemble" || t.classList.contains("used")) return;
      if (selectedTile === t) { t.classList.remove("sel"); selectedTile = null; return; }
      if (selectedTile) selectedTile.classList.remove("sel");
      selectedTile = t; t.classList.add("sel");
      if (S) S.pop();
    }
    function tapSlot(s) {
      if (stage !== "assemble") return;
      var idx = +s.getAttribute("data-idx");
      if (filled[idx]) return;
      if (!selectedTile) {
        $("asm-status").textContent = "Pick a letter tile from the tray first — you can do it!";
        if (S) S.tryAgain();
        return;
      }
      if (selectedTile.getAttribute("data-letter") === s.getAttribute("data-letter")) {
        filled[idx] = true;
        s.classList.add("filled");
        s.textContent = s.getAttribute("data-letter");
        s.style.color = state.letterColor;
        selectedTile.classList.add("used");
        selectedTile.classList.remove("sel");
        selectedTile = null;
        if (S) S.pop();
        var left = filled.filter(function (f) { return !f; }).length;
        if (left === 0) startChase();
        else $("asm-status").textContent = "Yes! " + left + (left === 1 ? " letter" : " letters") + " to go!";
      } else {
        var t = selectedTile;
        s.classList.add("wobble"); t.classList.add("wobble");
        setTimeout(function () { s.classList.remove("wobble"); t.classList.remove("wobble"); }, 480);
        t.classList.remove("sel"); selectedTile = null;
        if (S) S.tryAgain();
        $("asm-status").textContent = "Good try! That piece goes in a different spot.";
      }
    }
    /* The sign reads itself: letters light up left → right, one by one. */
    function startChase() {
      stage = "chase";
      var slots = $("asm-slots").children;
      for (var i = 0; i < slots.length; i++) {
        (function (el, k) {
          setTimeout(function () {
            el.classList.add("lit");
            if (S) S.tone(523 + k * 70, 0, 0.16, "triangle", 0.18);
          }, 260 * k);
        })(slots[i], i);
      }
      setTimeout(function () {
        $("asm-board").style.boxShadow = "0 0 36px 10px " + state.signColor;
        if (S) S.cheer();
        FX.confetti();
        $("asm-status").textContent = "You spelled " + asmWord() + "! Your sign is shining! 🎉";
        stage = "crane";
        showCrane();
      }, 260 * slots.length + 400);
    }

    /* ---------- step 6: crane install finale ---------- */
    function showCrane() {
      var sign = $("crane-sign");
      sign.textContent = asmWord();
      sign.style.background = state.signColor;
      sign.style.color = state.letterColor;
      sign.className = "crane-sign shape-" + state.shape;
      $("crane-area").classList.remove("hidden");
      resetCrane();
      $("crane-status").textContent = "The crane truck is here! Tap LIFT IT! to pick up your sign.";
      var area = $("crane-area");
      if (area.scrollIntoView) area.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    function resetCrane() {
      var rig = $("crane-rig"), cable = $("crane-cable");
      rig.classList.add("noanim");
      rig.style.left = "20%";
      cable.style.height = "56px";
      rig.classList.remove("sway");
      $("crane-sign").classList.remove("installed");
      $("lift-btn").classList.remove("hidden");
      $("place-btn").classList.add("hidden");
      $("again-btn").classList.add("hidden");
      if (rig.offsetWidth !== undefined) void rig.offsetWidth;
      setTimeout(function () { rig.classList.remove("noanim"); }, 40);
    }
    function sparkleBurst() {
      var swing = $("crane-swing");
      var marks = ["✨", "⭐", "✨", "⭐", "✨", "⭐"];
      marks.forEach(function (m, i) {
        var sp = document.createElement("span");
        sp.className = "sparkle";
        sp.textContent = m;
        sp.style.left = (6 + i * 17) + "%";
        sp.style.top = (i % 2 ? "58%" : "-14px");
        swing.appendChild(sp);
        setTimeout(function () { sp.remove(); }, 900);
      });
    }
    $("lift-btn").addEventListener("click", function () {
      if (stage !== "crane") return;
      stage = "lifting";
      $("lift-btn").classList.add("hidden");
      var rig = $("crane-rig"), cable = $("crane-cable");
      $("crane-status").textContent = "Down comes the hook…";
      cable.style.height = "228px";
      setTimeout(function () {
        $("crane-status").textContent = "Hooked on! Going up, up, up…";
        if (S) S.pop();
        cable.style.height = "94px";
        rig.classList.add("sway");
      }, 900);
      setTimeout(function () {
        $("crane-status").textContent = "Swinging it over the shop — nice and easy…";
        rig.style.left = "79%";
      }, 2000);
      setTimeout(function () {
        stage = "ready-to-place";
        $("crane-status").textContent = "It's right over the glowing spot! Tap PLACE IT!";
        $("place-btn").classList.remove("hidden");
        if (S) S.ding();
      }, 3250);
    });
    function placeSign() {
      if (stage !== "ready-to-place") return;
      stage = "placing";
      $("place-btn").classList.add("hidden");
      $("crane-status").textContent = "Lowering it in…";
      $("crane-cable").style.height = "76px";
      setTimeout(function () {
        $("crane-rig").classList.remove("sway");
        var sign = $("crane-sign");
        sign.classList.add("installed");
        /* a friendly wobble as it settles — never a drop, never a fail */
        sign.animate([
          { transform: "rotate(1.6deg)" }, { transform: "rotate(-1.2deg)" },
          { transform: "rotate(0.6deg)" }, { transform: "rotate(0deg)" }
        ], { duration: 550, easing: "ease-out" });
        sparkleBurst();
        if (S) S.cheer();
        FX.confetti();
        $("crane-status").textContent = "You installed your sign! Now the whole street can see it! 🌟";
        stage = "installed";
        $("again-btn").classList.remove("hidden");
        Badges.award("builder");
      }, 950);
    }
    $("place-btn").addEventListener("click", placeSign);
    $("mount-spot").addEventListener("click", placeSign);
    $("again-btn").addEventListener("click", function () {
      buildAssembly();
      var b = $("asm-board");
      if (b.scrollIntoView) b.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    /* ---------- pickers (any change starts a fresh sign) ---------- */
    document.querySelectorAll("[data-shape]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-shape]").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel"); state.shape = b.getAttribute("data-shape");
        if (S) S.pop(); render(); buildAssembly();
      });
    });
    document.querySelectorAll("[data-sign-color]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-sign-color]").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel"); state.signColor = b.getAttribute("data-sign-color");
        if (S) S.pop(); render(); buildAssembly();
      });
    });
    document.querySelectorAll("[data-letter-color]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-letter-color]").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel"); state.letterColor = b.getAttribute("data-letter-color");
        if (S) S.pop(); render(); buildAssembly();
      });
    });
    document.querySelectorAll("[data-word]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.word = b.getAttribute("data-word");
        $("word-input").value = "";
        if (S) S.ding(); render(); buildAssembly();
      });
    });
    $("word-input").addEventListener("input", function (e) {
      state.word = e.target.value.toUpperCase().slice(0, 10) || "OPEN";
      render(); buildAssembly();
    });
    render();
    buildAssembly();
  })();

  /* ================= WRAP IT! =================
     Pick a vehicle, paint it, tap stickers onto the body panels,
     then take it for a spin. Wrap Star badge on the first drive-off. */
  (function initWrap() {
    var svg = $("wrap-svg"); if (!svg) return;
    var NS = "http://www.w3.org/2000/svg";
    var state = { vehicle: "car", paint: "#E63329", word: "OPEN", sticker: null, driving: false };
    /* Body-panel zones per vehicle (viewBox coords) — stickers only stick here. */
    var ZONES = {
      car: [[55, 190, 500, 125]],
      pickup: [[50, 220, 425, 95]],
      van: [[65, 160, 490, 150]],
      box: [[55, 130, 345, 175], [395, 220, 120, 90]]
    };
    function inZone(x, y) {
      return ZONES[state.vehicle].some(function (r) {
        return x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3];
      });
    }
    function stickerSVG(type) {
      if (type === "star") return '<path d="M0-30 L8-10 L29-9 L13 4 L18 25 L0 13 L-18 25 L-13 4 L-29-9 L-8-10 Z" fill="#FFC531" stroke="#22304A" stroke-width="3" stroke-linejoin="round"/>';
      if (type === "heart") return '<path d="M0 26 C -34 4 -30 -24 -12 -24 C -4 -24 0 -18 0 -12 C 0 -18 4 -24 12 -24 C 30 -24 34 4 0 26 Z" fill="#F06595" stroke="#22304A" stroke-width="3" stroke-linejoin="round"/>';
      if (type === "bolt") return '<path d="M8-30 L-16 6 L-4 6 L-10 30 L18-8 L5-8 Z" fill="#FFC531" stroke="#22304A" stroke-width="3" stroke-linejoin="round"/>';
      if (type === "stripes") return '<g transform="rotate(-16)"><rect x="-52" y="-21" width="104" height="11" rx="5" fill="#E63329"/><rect x="-52" y="-5" width="104" height="11" rx="5" fill="#FFFFFF" stroke="#22304A" stroke-width="2"/><rect x="-52" y="11" width="104" height="11" rx="5" fill="#2D9CDB"/></g>';
      if (type === "flames") return '<path d="M-40 22 Q-44 -2 -28 -14 Q-30 2 -22 6 Q-24 -16 -8 -26 Q-6 -12 2 -8 Q4 -22 14 -28 Q16 -10 26 -2 Q36 6 32 22 Q16 30 0 30 Q-24 30 -40 22 Z" fill="#FF8A3D" stroke="#22304A" stroke-width="3" stroke-linejoin="round"/><path d="M-18 24 Q-20 6 -8 0 Q-6 8 0 10 Q2 0 10 -4 Q18 6 14 24 Q0 28 -18 24 Z" fill="#FFC531"/>';
      if (type === "logo") return '<image href="assets/logo.png" x="-42" y="-42" width="84" height="84"/>';
      /* word sign */
      var w = state.word.replace(/[<>&"]/g, "") || "OPEN";
      var tw = Math.max(96, w.length * 23 + 34);
      return '<rect x="' + (-tw / 2) + '" y="-27" width="' + tw + '" height="54" rx="11" fill="#FFFFFF" stroke="#22304A" stroke-width="5"/>' +
        '<text y="2" text-anchor="middle" dominant-baseline="central" font-family="\'Baloo 2\',\'Comic Sans MS\',sans-serif" font-weight="800" font-size="27" fill="#22304A" letter-spacing="1">' + w + "</text>";
    }
    function placeSticker(x, y) {
      var g = document.createElementNS(NS, "g");
      g.setAttribute("class", "placed-sticker");
      g.setAttribute("data-sticker", state.sticker);
      g.setAttribute("transform", "translate(" + Math.round(x) + "," + Math.round(y) + ") rotate(" + (Math.floor(Math.random() * 9) - 4) + ")");
      g.innerHTML = stickerSVG(state.sticker);
      $("wrap-layer").appendChild(g);
    }
    function findSticker(node) {
      while (node && node !== svg) {
        if (node.classList && node.classList.contains("placed-sticker")) return node;
        node = node.parentNode;
      }
      return null;
    }
    document.querySelectorAll("[data-vehicle]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-vehicle]").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        state.vehicle = b.getAttribute("data-vehicle");
        ["car", "pickup", "van", "box"].forEach(function (k) {
          $("veh-" + k).style.display = (k === state.vehicle) ? "" : "none";
        });
        if (S) S.pop();
      });
    });
    document.querySelectorAll("[data-paint]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-paint]").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        state.paint = b.getAttribute("data-paint");
        svg.querySelectorAll(".veh-body").forEach(function (p) { p.setAttribute("fill", state.paint); });
        if (S) S.pop();
      });
    });
    document.querySelectorAll("[data-sticker]").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-sticker");
        if (state.sticker === t) {
          state.sticker = null; b.classList.remove("sel");
          $("wrap-status").textContent = "Tap a sticker to pick it up, then tap the vehicle to stick it on!";
          return;
        }
        document.querySelectorAll("[data-sticker]").forEach(function (x) { x.classList.remove("sel"); });
        state.sticker = t; b.classList.add("sel");
        if (S) S.pop();
        $("wrap-status").textContent = "Now tap the vehicle where it should go!";
      });
    });
    document.querySelectorAll("[data-wword]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.word = b.getAttribute("data-wword");
        $("wrap-word-input").value = "";
        if (S) S.ding();
        $("wrap-status").textContent = "Your word sign says " + state.word + "! Pick up the Word Sign sticker and stick it on!";
      });
    });
    $("wrap-word-input").addEventListener("input", function (e) {
      state.word = e.target.value.toUpperCase().replace(/[<>&"]/g, "").slice(0, 8) || "OPEN";
    });
    svg.addEventListener("click", function (e) {
      if (state.driving) return;
      var rect = svg.getBoundingClientRect();
      var x = (e.clientX - rect.left) * 640 / rect.width;
      var y = (e.clientY - rect.top) * 400 / rect.height;
      if (state.sticker) {
        if (!inZone(x, y)) {
          if (S) S.tryAgain();
          var sel = document.querySelector('.sticker-btn.sel');
          if (sel) { sel.classList.add("wobble"); setTimeout(function () { sel.classList.remove("wobble"); }, 480); }
          $("wrap-status").textContent = "Oops! Stickers only stick ON the vehicle — try the doors or the side!";
          return;
        }
        placeSticker(x, y);
        if (S) S.pop();
        $("wrap-status").textContent = "Stuck on! Add more, or tap Take It for a Spin!";
      } else {
        var g = findSticker(e.target);
        if (g) {
          g.remove();
          if (S) S.pop();
          $("wrap-status").textContent = "Sticker popped off! Tap a sticker, then tap the vehicle to stick it on.";
        }
      }
    });
    $("spin-btn").addEventListener("click", function () {
      if (state.driving) return;
      state.driving = true;
      svg.classList.add("driving");
      if (S) {
        S.tone(784, 0, 0.13, "square", 0.1);
        S.tone(784, 0.2, 0.13, "square", 0.1);
        S.tone(1046, 0.42, 0.22, "square", 0.08);
      }
      $("wrap-status").textContent = "Beep beep! There it goes — looking GREAT!";
      var g = $("drive-g");
      g.style.transition = "transform 3.6s linear, opacity .35s ease";
      g.style.transform = "translateX(780px)";
      setTimeout(function () {
        g.style.transition = "none";
        g.style.opacity = "0";
        g.style.transform = "translateX(0px)";
        setTimeout(function () {
          g.style.transition = "opacity .4s ease";
          g.style.opacity = "1";
          svg.classList.remove("driving");
          state.driving = false;
          if (S) S.cheer();
          FX.confetti();
          $("wrap-status").textContent = "What a ride! Your wrap looks AMAZING! 🌟";
          $("spin-btn").textContent = "🚗 Drive Again!";
          Badges.award("wrap");
        }, 430);
      }, 3750);
    });
  })();

  /* ================= PRINT SHOP =================
     Valentina's digital printer. Mix product + design + paper + ink,
     press PRINT, and watch the sheet roll out line by line.
     Print Pro badge on the first finished printout. */
  (function initPrint() {
    var svg = $("printer-svg"); if (!svg) return;
    var state = { product: "poster", design: "star", sheet: "#FFFFFF", ink: "#E63329", printing: false, made: 0 };
    var SIZES = { poster: [230, 290], card: [300, 185], banner: [430, 120] };
    var STAR = "M50 4 L61 38 L97 38 L68 59 L79 93 L50 71 L21 93 L32 59 L3 38 L39 38 Z";
    var HEART = "M12 21 C4 14 2 9 5 5.5 C7.5 3 11 3.5 12 6.5 C13 3.5 16.5 3 19 5.5 C22 9 20 14 12 21 Z";
    function designHTML() {
      var ink = state.ink;
      if (state.design === "star")
        return '<svg viewBox="0 0 100 100" style="width:52%; max-height:78%;"><path d="' + STAR + '" fill="' + ink + '" stroke="#22304A" stroke-width="2.5" stroke-linejoin="round"/></svg>';
      if (state.design === "logo")
        return '<img src="assets/logo.png" alt="The P1 Bunch logo" style="width:60%; max-height:82%; object-fit:contain;">';
      if (state.design === "rainbow") {
        var cols = [ink, "#FF8A3D", "#FFC531", "#37B24D", "#2D9CDB", "#845EF7"];
        return '<div style="width:100%; height:100%; display:flex; flex-direction:column;">' +
          cols.map(function (c) { return '<div style="flex:1; background:' + c + ';"></div>'; }).join("") + "</div>";
      }
      if (state.design === "hearts") {
        var one = '<svg viewBox="0 0 24 24" style="width:15%; margin:2.5%;"><path d="' + HEART + '" fill="' + ink + '"/></svg>';
        return '<div style="display:flex; flex-wrap:wrap; justify-content:center; align-content:center; width:92%; height:92%;">' + one.repeat(12) + "</div>";
      }
      if (state.design === "greatjob")
        return '<div><div class="greatjob" style="color:' + ink + ';">GREAT<br>JOB!</div>' +
          '<svg viewBox="0 0 100 100" style="width:26%; display:block; margin:8px auto 0;"><path d="' + STAR + '" fill="' + ink + '"/></svg></div>';
      return ""; /* checker is painted as the design layer's background */
    }
    function renderSheet() {
      var size = SIZES[state.product];
      var sheet = $("print-sheet");
      sheet.style.width = size[0] + "px";
      sheet.style.height = size[1] + "px";
      sheet.style.background = state.sheet;
      var d = $("sheet-design");
      if (state.design === "checker") {
        d.innerHTML = "";
        d.style.background = "repeating-conic-gradient(" + state.ink + " 0% 25%, transparent 0% 50%)";
        d.style.backgroundSize = "52px 52px";
      } else {
        d.style.background = "";
        d.style.backgroundSize = "";
        d.innerHTML = designHTML();
      }
    }
    function trayGlyph() {
      var ink = state.ink, cx = 260, cy = 51;
      if (state.design === "star")
        return '<path d="' + STAR + '" transform="translate(222,13) scale(0.76)" fill="' + ink + '" stroke="#22304A" stroke-width="3" stroke-linejoin="round"/>';
      if (state.design === "hearts")
        return '<path d="' + HEART + '" transform="translate(224,15) scale(3)" fill="' + ink + '" stroke="#22304A" stroke-width="1" stroke-linejoin="round"/>';
      if (state.design === "rainbow") {
        var cols = [ink, "#FF8A3D", "#FFC531", "#37B24D", "#2D9CDB", "#845EF7"];
        return cols.map(function (c, i) { return '<rect x="198" y="' + (14 + i * 13) + '" width="124" height="12" fill="' + c + '"/>'; }).join("");
      }
      if (state.design === "checker") {
        var out = "";
        for (var r = 0; r < 4; r++) for (var c = 0; c < 6; c++)
          if ((r + c) % 2 === 0) out += '<rect x="' + (198 + c * 21) + '" y="' + (13 + r * 19) + '" width="21" height="19" fill="' + ink + '"/>';
        return out;
      }
      if (state.design === "greatjob")
        return '<text x="' + cx + '" y="' + (cy + 2) + '" text-anchor="middle" dominant-baseline="central" font-family="\'Baloo 2\',\'Comic Sans MS\',sans-serif" font-weight="800" font-size="21" fill="' + ink + '">GREAT JOB!</text>';
      return '<image href="assets/logo.png" x="224" y="15" width="72" height="72"/>';
    }
    function renderTray() {
      $("tray-sheet-rect").setAttribute("fill", state.sheet);
      $("tray-design").innerHTML = trayGlyph();
    }
    function miniGlyph() {
      if (state.design === "logo") return '<img src="assets/logo.png" alt="">';
      if (state.design === "rainbow") return "🌈";
      if (state.design === "checker") return "🏁";
      if (state.design === "greatjob") return '<span style="color:' + state.ink + '; font-size:.62em; line-height:1;">GREAT<br>JOB!</span>';
      if (state.design === "hearts") return '<span style="color:' + state.ink + ';">♥</span>';
      return '<span style="color:' + state.ink + ';">★</span>';
    }
    function wire(attr, key) {
      document.querySelectorAll("[" + attr + "]").forEach(function (b) {
        b.addEventListener("click", function () {
          document.querySelectorAll("[" + attr + "]").forEach(function (x) { x.classList.remove("sel"); });
          b.classList.add("sel");
          state[key] = b.getAttribute(attr);
          if (S) S.pop();
          renderTray();
          if (!state.printing) $("print-status").textContent = "Looking good! Press PRINT when you're ready!";
        });
      });
    }
    wire("data-product", "product");
    wire("data-design", "design");
    wire("data-sheet-color", "sheet");
    wire("data-ink-color", "ink");
    $("print-btn").addEventListener("click", function () {
      if (state.printing) return;
      state.printing = true;
      var btn = $("print-btn");
      btn.disabled = true;
      btn.textContent = "🖨️ Printing…";
      $("printer-light").classList.add("blink");
      svg.classList.add("printing");
      if (S) {
        /* a friendly printer hum + paper whirs (only when sound is on) */
        S.tone(75, 0, 3.6, "sawtooth", 0.045);
        S.tone(150, 0, 3.6, "triangle", 0.03);
        for (var i = 0; i < 6; i++) S.tone(1400, 0.3 + i * 0.55, 0.03, "square", 0.012);
      }
      $("print-status").textContent = "Here it comes… watch it print!";
      var out = $("print-out");
      out.classList.add("noanim");
      out.style.height = "0px";
      renderSheet();
      if (out.offsetWidth !== undefined) void out.offsetWidth;
      out.classList.remove("noanim");
      out.style.height = SIZES[state.product][1] + "px";
      setTimeout(function () {
        state.printing = false;
        state.made++;
        $("printer-light").classList.remove("blink");
        svg.classList.remove("printing");
        btn.disabled = false;
        btn.textContent = "🖨️ Print Another!";
        $("print-count").textContent = "Prints made: " + state.made;
        var mini = document.createElement("div");
        mini.className = "mini-print" + (state.product === "banner" ? " banner" : "");
        mini.style.background = state.sheet;
        mini.style.transform = "rotate(" + (state.made % 2 ? -3 : 3) + "deg)";
        mini.innerHTML = miniGlyph();
        $("done-stack").appendChild(mini);
        $("print-status").textContent = "Ta-da! Your " + state.product + " is printed! 🎉 Print another — your colors are saved!";
        if (S) S.ding();
        Badges.award("print");
      }, 3750);
    });
    renderTray();
  })();

  /* ================= INSTALL DAY =================
     Liza calls in the jobs; kids drive Rocco's crane truck store to
     store, raise each sign, and pick the BEST mounting spot (every
     spot works — spots are rated 1-3 stars for visibility).
     Install Pro badge when the whole street is lit. */
  (function initInstall() {
    var svg = $("street-svg"); if (!svg) return;
    var NS = "http://www.w3.org/2000/svg";
    var SPOT_POS = { above: 140, roof: 92, mid: 192, low: 234 };
    var STORES = [
      { name: "BAKERY", label: "bakery", icon: "🧁", wall: "#FFE3C2", roof: "#E8853D", color: "#FF8A3D", spots: [
        { k: "above", stars: 3, line: "Perfect spot — everybody can see it!" },
        { k: "roof", stars: 2, line: "Good spot! Nice and high." },
        { k: "low", stars: 1, line: "It works! But the truck might block it — want to try a higher spot?" } ] },
      { name: "PIZZA", label: "pizza shop", icon: "🍕", wall: "#FFD9D9", roof: "#C92A2A", color: "#E63329", spots: [
        { k: "roof", stars: 3, line: "Perfect spot — hungry drivers spot it from down the street!" },
        { k: "above", stars: 2, line: "Good spot! Right over the door." },
        { k: "mid", stars: 1, line: "It works! But the big window hides half of it — want to try higher?" } ] },
      { name: "TOYS", label: "toy store", icon: "🧸", wall: "#E5DBFF", roof: "#7048C9", color: "#845EF7", spots: [
        { k: "above", stars: 3, line: "Perfect spot — kids see it the second they walk up!" },
        { k: "mid", stars: 2, line: "Good spot! Bright and easy to spot." },
        { k: "low", stars: 1, line: "It works! But strollers might block it — want to try a higher spot?" } ] },
      { name: "BARBER", label: "barber shop", icon: "💈", wall: "#D3F0FF", roof: "#1971C2", color: "#2D9CDB", spots: [
        { k: "mid", stars: 3, line: "Perfect spot — right where everyone walks by!" },
        { k: "above", stars: 2, line: "Good spot! Over the door works great." },
        { k: "roof", stars: 1, line: "It works! But it's SO high, people below might miss it — want to try lower?" } ] },
      { name: "ICE CREAM", label: "ice cream shop", icon: "🍦", wall: "#FFD9E8", roof: "#D6336C", color: "#F06595", spots: [
        { k: "roof", stars: 3, line: "Perfect spot — the whole street can see it!" },
        { k: "low", stars: 2, line: "Good spot! Right at treat height." },
        { k: "mid", stars: 1, line: "It works! But the awning shadow covers it — want to try the roof?" } ] },
      { name: "BOOKS", label: "book store", icon: "📚", wall: "#D8F5E3", roof: "#2B8A3E", color: "#37B24D", spots: [
        { k: "above", stars: 3, line: "Perfect spot — readers spot it from the sidewalk!" },
        { k: "roof", stars: 2, line: "Good spot! High and clear." },
        { k: "low", stars: 1, line: "It works! But the book cart might block it — want to try a higher spot?" } ] }
    ];
    var state = { idx: 0, phase: "call", placed: {} };
    var built = [];
    function signSize(name) {
      var font = name.length > 7 ? 14 : 17;
      return { w: Math.max(104, Math.round(name.length * font * 0.62) + 28), h: 40, font: font };
    }
    function el(tag, attrs) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      return e;
    }
    function renderStores() {
      var host = $("stores-g");
      STORES.forEach(function (st, i) {
        var x0 = 16 + i * 178, cx = x0 + 80, sz = signSize(st.name);
        var g = el("g", {});
        var art = el("g", {});
        art.innerHTML =
          '<rect x="' + x0 + '" y="150" width="160" height="180" fill="' + st.wall + '" stroke="#22304A" stroke-width="5"/>' +
          '<polygon points="' + (x0 - 6) + ',150 ' + (x0 + 166) + ',150 ' + (x0 + 146) + ',116 ' + (x0 + 14) + ',116" fill="' + st.roof + '" stroke="#22304A" stroke-width="5" stroke-linejoin="round"/>' +
          '<rect x="' + (x0 + 58) + '" y="262" width="44" height="68" fill="#B07D4F" stroke="#22304A" stroke-width="4"/>' +
          '<rect x="' + (x0 + 110) + '" y="262" width="38" height="42" fill="#BDEBFF" stroke="#22304A" stroke-width="4"/>' +
          '<text x="' + (x0 + 30) + '" y="296" text-anchor="middle" font-size="30">' + st.icon + "</text>";
        g.appendChild(art);
        var board = el("rect", { x: cx - sz.w / 2, y: 120, width: sz.w, height: 40, rx: 8, fill: "#3A4658", stroke: "#22304A", "stroke-width": 4 });
        g.appendChild(board);
        var sign = el("g", { "class": "store-sign" });
        sign.style.display = "none";
        sign.innerHTML =
          '<rect x="' + (-sz.w / 2) + '" y="-20" width="' + sz.w + '" height="40" rx="9" fill="' + st.color + '" stroke="#22304A" stroke-width="4"/>' +
          '<text y="1" text-anchor="middle" dominant-baseline="central" font-family="\'Baloo 2\',\'Comic Sans MS\',sans-serif" font-weight="800" font-size="' + sz.font + '" fill="#FFFFFF" letter-spacing="1">' + st.name + "</text>";
        g.appendChild(sign);
        var spots = el("g", {});
        spots.style.display = "none";
        st.spots.forEach(function (sp, si) {
          var m = el("g", { "class": "spot-marker", transform: "translate(" + cx + "," + SPOT_POS[sp.k] + ")" });
          m.innerHTML = '<circle r="17"/><text y="1" text-anchor="middle" dominant-baseline="central">⭐</text>';
          m.addEventListener("click", function () { place(i, si); });
          spots.appendChild(m);
        });
        g.appendChild(spots);
        host.appendChild(g);
        built.push({ board: board, sign: sign, spots: spots, cx: cx });
      });
    }
    function show(id, on) { $(id).style.display = on ? "" : "none"; }
    function buttons() {
      show("drive-btn", state.phase === "call");
      show("raise-btn", state.phase === "atStore");
      show("move-btn", state.phase === "placed");
      show("next-btn", state.phase === "placed" && state.idx < STORES.length - 1);
      show("newday-btn", state.phase === "done");
    }
    function counts() {
      var lit = Object.keys(state.placed).length;
      var best = Object.keys(state.placed).filter(function (k) { return state.placed[k] === 3; }).length;
      $("install-count").textContent = lit + " of 6 stores lit · Best spots: " + best + " of 6";
      return { lit: lit, best: best };
    }
    function startJob() {
      var st = STORES[state.idx];
      state.phase = "call";
      if (S) S.ring();
      $("liza-bubble").textContent = "☎️ Ring-ring! Next job: the " + st.label + " needs its sign!";
      $("rocco-bubble").textContent = "On my way! Let's roll!";
      $("install-status").textContent = "Tap DRIVE to roll to the " + st.label + "!";
      buttons();
    }
    $("drive-btn").addEventListener("click", function () {
      if (state.phase !== "call") return;
      state.phase = "driving";
      buttons();
      var tx = state.idx === 0 ? 6 : state.idx * 178 - 22;
      svg.classList.add("driving");
      if (S) { S.tone(196, 0, 0.16, "square", 0.07); S.tone(196, 0.24, 0.16, "square", 0.07); }
      $("truck-g").style.transform = "translate(" + tx + "px,232px)";
      $("install-status").textContent = "Here we go… 🚚";
      setTimeout(function () {
        svg.classList.remove("driving");
        state.phase = "atStore";
        $("rocco-bubble").textContent = "Here we are! Let's get that sign UP!";
        $("install-status").textContent = "Tap RAISE to lift the " + STORES[state.idx].name + " sign!";
        buttons();
      }, 2350);
    });
    $("raise-btn").addEventListener("click", function () {
      if (state.phase !== "atStore") return;
      state.phase = "raising";
      buttons();
      var st = STORES[state.idx], sz = signSize(st.name);
      $("inst-sign-slot").innerHTML =
        '<g transform="translate(' + (-sz.w / 2) + ',4)"><g id="inst-sign">' +
        '<rect width="' + sz.w + '" height="40" rx="9" fill="' + st.color + '" stroke="#22304A" stroke-width="4"/>' +
        '<text x="' + (sz.w / 2) + '" y="21" text-anchor="middle" dominant-baseline="central" font-family="\'Baloo 2\',\'Comic Sans MS\',sans-serif" font-weight="800" font-size="' + sz.font + '" fill="#FFFFFF" letter-spacing="1">' + st.name + "</text>" +
        "</g></g>";
      if (S) S.pop();
      $("inst-boom").style.transform = "rotate(-16deg)";
      setTimeout(function () {
        $("inst-cable").style.transform = "translateY(-150px)";
        var s = $("inst-sign"); if (s) s.classList.add("swag");
        if (S) { S.tone(520, 0, 0.14, "sine", 0.07); S.tone(660, 0.18, 0.14, "sine", 0.07); }
      }, 850);
      setTimeout(function () {
        state.phase = "choosing";
        built[state.idx].spots.style.display = "";
        $("rocco-bubble").textContent = "The sign is UP! Where should it go? Pick a glowing spot!";
        $("install-status").textContent = "Tap a glowing ⭐ spot on the shop to hang the sign there!";
        buttons();
      }, 2450);
    });
    function place(si, spotIdx) {
      if (si !== state.idx || state.phase !== "choosing") return;
      var st = STORES[si], rec = st.spots[spotIdx], b = built[si];
      state.phase = "placed";
      b.spots.style.display = "none";
      $("inst-cable").style.transform = "";
      $("inst-boom").style.transform = "";
      $("inst-sign-slot").innerHTML = "";
      b.board.style.display = "none";
      b.sign.setAttribute("transform", "translate(" + b.cx + "," + SPOT_POS[rec.k] + ")");
      b.sign.style.display = "";
      b.sign.classList.add("lit");
      state.placed[si] = rec.stars;
      var stars = "⭐".repeat(rec.stars) + "☆".repeat(3 - rec.stars);
      $("rocco-bubble").textContent = stars + " " + rec.line;
      if (S) { if (rec.stars === 3) S.cheer(); else S.ding(); }
      FX.sparkle(b.sign);
      var c = counts();
      if (c.lit === STORES.length) {
        state.phase = "done";
        $("liza-bubble").textContent = "☎️ That's every job done — amazing work, crew!";
        $("rocco-bubble").textContent = "🎉 We lit up the WHOLE street! Best spots: " + c.best + " of 6!";
        $("install-status").textContent = "🎉 THE WHOLE STREET IS LIT! Best spots: " + c.best + " of 6! Great installing!";
        if (S) { S.tone(784, 0, 0.13, "square", 0.1); S.tone(784, 0.2, 0.13, "square", 0.1); }
        FX.confetti();
        Badges.award("install");
      } else {
        $("install-status").textContent = st.name + " is lit! " + (rec.stars === 3 ? "Best spot! 🌟" : "Tap Move It to try another spot, or roll on!");
      }
      buttons();
    }
    $("move-btn").addEventListener("click", function () {
      if (state.phase !== "placed") return;
      state.phase = "choosing";
      built[state.idx].spots.style.display = "";
      $("rocco-bubble").textContent = "Okay — tap a different glowing spot!";
      $("install-status").textContent = "Tap a glowing ⭐ spot to move the sign!";
      buttons();
    });
    $("next-btn").addEventListener("click", function () {
      if (state.phase !== "placed") return;
      state.idx++;
      startJob();
    });
    $("newday-btn").addEventListener("click", function () {
      if (state.phase !== "done") return;
      state.idx = 0;
      state.placed = {};
      built.forEach(function (b) {
        b.sign.style.display = "none";
        b.sign.classList.remove("lit");
        b.board.style.display = "";
        b.spots.style.display = "none";
      });
      $("truck-g").style.transform = "translate(6px,232px)";
      counts();
      startJob();
    });
    renderStores();
    $("truck-g").style.transform = "translate(6px,232px)";
    counts();
    startJob();
  })();

  /* ================= MEMORY MATCH ================= */
  (function initMemory() {
    var grid = $("memory-grid"); if (!grid) return;
    var ICONS = ["truck", "signarrow", "bulb", "wrench", "phone", "star"];
    var first = null, lock = false, matched = 0;
    function build() {
      grid.innerHTML = ""; first = null; lock = false; matched = 0;
      shuffle(ICONS.concat(ICONS)).forEach(function (ic) {
        var card = document.createElement("button");
        card.type = "button"; card.className = "mcard"; card.setAttribute("data-icon", ic);
        card.setAttribute("aria-label", "Memory card");
        card.innerHTML = '<div class="inner"><div class="face back">' + IC.star + '</div><div class="face front">' + IC[ic] + "</div></div>";
        card.addEventListener("click", function () {
          if (lock || card.classList.contains("flip")) return;
          card.classList.add("flip");
          if (S) S.pop();
          if (!first) { first = card; return; }
          if (first.getAttribute("data-icon") === ic) {
            first.classList.add("matched"); card.classList.add("matched");
            first = null; matched++;
            if (S) S.ding();
            if (matched === ICONS.length) setTimeout(function () { Badges.award("memory"); }, 500);
          } else {
            lock = true;
            var a = first; first = null;
            setTimeout(function () { a.classList.remove("flip"); card.classList.remove("flip"); lock = false; }, 850);
          }
        });
        grid.appendChild(card);
      });
    }
    $("memory-again").addEventListener("click", build);
    build();
  })();

  /* ================= WORD SEARCH ================= */
  (function initWords() {
    var gridEl = $("ws-grid"); if (!gridEl) return;
    /* Word bank: every puzzle deals 6 fresh words at random, so the
       "New Puzzle" button really does bring new words — not just a
       reshuffle of the same six. */
    var BANK = [
      { w: "SIGN", ic: "🪧" }, { w: "CREW", ic: "👋" }, { w: "BUILD", ic: "🔨" },
      { w: "SAFETY", ic: "🦺" }, { w: "TEAM", ic: "🤝" }, { w: "HELP", ic: "💛" },
      { w: "TRUCK", ic: "🚚" }, { w: "LADDER", ic: "🪜" }, { w: "PAINT", ic: "🎨" },
      { w: "TOOLS", ic: "🧰" }, { w: "KIND", ic: "💚" }, { w: "SHARE", ic: "🤲" },
      { w: "SMILE", ic: "😊" }, { w: "LEARN", ic: "📚" }, { w: "PLAY", ic: "🧸" },
      { w: "SING", ic: "🎤" }, { w: "CALL", ic: "📞" }, { w: "RING", ic: "🔔" },
      { w: "STAR", ic: "⭐" }, { w: "FIX", ic: "🔧" }, { w: "LIFT", ic: "💪" },
      { w: "TAPE", ic: "📏" }, { w: "GLOVE", ic: "🧤" }, { w: "HAPPY", ic: "😄" },
      { w: "PROUD", ic: "🏆" }, { w: "BRAVE", ic: "🦁" }, { w: "CLEAN", ic: "🧼" },
      { w: "BOLT", ic: "🔩" }, { w: "NAIL", ic: "📌" }
    ];
    var PER_ROUND = 6;
    var N = 10, cells = [], placed = {}, active = [], activeWords = [], startCell = null, foundCount = 0;
    var FILL = "ABCDEFGHIKLMNOPRSTUWY";
    function rc(r, c) { return cells[r * N + c]; }
    /* Try to place one word; returns its coords, or null if it won't fit. */
    function tryPlace(letters, w) {
      var tries = 0;
      while (tries++ < 300) {
        var horiz = Math.random() < 0.5, rev = Math.random() < 0.5;
        var word = rev ? w.split("").reverse().join("") : w;
        var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
        var dr = horiz ? 0 : 1, dc = horiz ? 1 : 0;
        var er = r + dr * (w.length - 1), ec = c + dc * (w.length - 1);
        if (er >= N || ec >= N) continue;
        var ok = true;
        for (var k = 0; k < w.length; k++) {
          var cur = letters[(r + dr * k) * N + (c + dc * k)];
          if (cur && cur !== word[k]) { ok = false; break; }
        }
        if (!ok) continue;
        var coords = [];
        for (var k2 = 0; k2 < w.length; k2++) {
          var rr = r + dr * k2, cc = c + dc * k2;
          letters[rr * N + cc] = word[k2]; coords.push([rr, cc]);
        }
        return coords;
      }
      return null;
    }
    function build() {
      var letters = [];
      for (var i = 0; i < N * N; i++) letters.push(null);
      placed = {}; active = []; activeWords = []; foundCount = 0; startCell = null;
      /* Deal fresh words in random order until 6 are in the grid. If a
         word won't fit, the next bank word takes its place — so the
         list below always shows exactly the words in this puzzle. */
      var deal = shuffle(BANK.slice());
      for (var di = 0; di < deal.length && active.length < PER_ROUND; di++) {
        var coords = tryPlace(letters, deal[di].w);
        if (coords) { placed[deal[di].w] = coords; active.push(deal[di]); activeWords.push(deal[di].w); }
      }
      var listEl = document.querySelector(".ws-words");
      if (listEl) {
        listEl.innerHTML = active.map(function (e) {
          return '<li data-word="' + e.w + '">' + e.w + " " + e.ic + "</li>";
        }).join("");
      }
      gridEl.innerHTML = ""; cells = [];
      for (var r2 = 0; r2 < N; r2++) for (var c2 = 0; c2 < N; c2++) {
        var ch = letters[r2 * N + c2] || FILL[Math.floor(Math.random() * FILL.length)];
        var b = document.createElement("button");
        b.type = "button"; b.className = "ws-cell"; b.textContent = ch;
        b.setAttribute("data-r", r2); b.setAttribute("data-c", c2);
        b.addEventListener("click", onTap);
        gridEl.appendChild(b); cells.push(b);
      }
      $("ws-status").textContent = "Find all " + activeWords.length + " words! Tap the FIRST letter, then the LAST letter of a word.";
    }
    function clearSel() {
      cells.forEach(function (x) { x.classList.remove("start", "path"); });
      startCell = null;
    }
    function onTap(e) {
      var cell = e.currentTarget;
      if (cell.classList.contains("found")) return;
      if (!startCell) {
        startCell = cell; cell.classList.add("start");
        if (S) S.pop(); return;
      }
      var r1 = +startCell.getAttribute("data-r"), c1 = +startCell.getAttribute("data-c");
      var r2 = +cell.getAttribute("data-r"), c2 = +cell.getAttribute("data-c");
      var seg = [];
      if (r1 === r2) { var s = Math.min(c1, c2); for (var c = s; c <= Math.max(c1, c2); c++) seg.push(rc(r1, c)); }
      else if (c1 === c2) { var s2 = Math.min(r1, r2); for (var r = s2; r <= Math.max(r1, r2); r++) seg.push(rc(r, c1)); }
      var str = seg.map(function (x) { return x.textContent; }).join("");
      var strR = str.split("").reverse().join("");
      var hit = activeWords.indexOf(str) >= 0 ? str : (activeWords.indexOf(strR) >= 0 ? strR : null);
      if (hit && placed[hit]) {
        seg.forEach(function (x) { x.classList.add("found"); x.classList.remove("start", "path"); });
        var li = document.querySelector('.ws-words li[data-word="' + hit + '"]');
        if (li) li.classList.add("done");
        delete placed[hit]; foundCount++;
        if (S) S.ding();
        if (foundCount >= activeWords.length) {
          $("ws-status").textContent = "You found every word! Amazing, Word Finder!";
          setTimeout(function () { Badges.award("words"); }, 400);
        } else {
          $("ws-status").textContent = "You found " + hit + "! " + (activeWords.length - foundCount) + " to go!";
        }
      } else {
        if (S) S.tryAgain();
        $("ws-status").textContent = "Not that one — keep looking, crew!";
      }
      clearSel();
    }
    $("ws-again").addEventListener("click", build);
    build();
  })();

  /* ================= TAP-TO-FILL COLORING ================= */
  (function initColoring() {
    var stage = $("coloring-stage"); if (!stage) return;
    var currentColor = "#E63329", fills = 0;
    document.querySelectorAll(".color-dot").forEach(function (d) {
      d.addEventListener("click", function () {
        document.querySelectorAll(".color-dot").forEach(function (x) { x.classList.remove("sel"); });
        d.classList.add("sel"); currentColor = d.getAttribute("data-color");
        if (S) S.pop();
      });
    });
    document.querySelectorAll(".scene-tab").forEach(function (t) {
      t.addEventListener("click", function () {
        document.querySelectorAll(".scene-tab").forEach(function (x) { x.classList.remove("sel"); });
        t.classList.add("sel");
        document.querySelectorAll(".coloring-svg").forEach(function (s) { s.classList.add("hidden"); });
        $(t.getAttribute("data-scene")).classList.remove("hidden");
        if (S) S.pop();
      });
    });
    stage.querySelectorAll(".fillable").forEach(function (r) {
      r.addEventListener("click", function () {
        if (r.getAttribute("fill") !== currentColor) fills++;
        r.setAttribute("fill", currentColor);
        r.animate([{ transform: "scale(1)" }, { transform: "scale(1.03)" }, { transform: "scale(1)" }], { duration: 220 });
        if (S) S.pop();
      });
    });
    $("color-print").addEventListener("click", function () { window.print(); });
    $("color-finish").addEventListener("click", function () {
      if (fills < 4) { FX.toast("Color a few more spots first — you've got this!"); if (S) S.tryAgain(); return; }
      Badges.award("coloring");
    });
    $("color-reset").addEventListener("click", function () {
      stage.querySelectorAll(".fillable").forEach(function (r) { r.setAttribute("fill", "#FFFFFF"); });
      fills = 0; if (S) S.pop();
    });
  })();
})();
