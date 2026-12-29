/* ============ THE P1 BUNCH — shared site engine ============
   Sound (WebAudio), badges + backpack (localStorage, on-device only),
   badge toast + confetti. No tracking, no network calls. */
(function () {
  "use strict";

  /* ---------- sound engine ---------- */
  var Sound = {
    ctx: null,
    enabled: localStorage.getItem("p1bunch_sound") !== "off",
    ensure: function () {
      if (!this.ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
      return this.ctx;
    },
    tone: function (freq, t0, dur, type, vol, slideTo) {
      if (!this.enabled) return;
      var ctx = this.ensure(); if (!ctx) return;
      var o = ctx.createOscillator(), g = ctx.createGain();
      var start = ctx.currentTime + t0;
      o.type = type || "sine";
      o.frequency.setValueAtTime(freq, start);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, start + dur);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(vol || 0.18, start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(start); o.stop(start + dur + 0.05);
    },
    pop: function () { this.tone(520, 0, 0.12, "triangle", 0.2, 880); },
    ding: function () { this.tone(880, 0, 0.18, "sine", 0.2); this.tone(1318, 0.09, 0.24, "sine", 0.18); },
    tryAgain: function () { this.tone(300, 0, 0.16, "sine", 0.14, 240); },
    cheer: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5];
      for (var i = 0; i < notes.length; i++) this.tone(notes[i], i * 0.11, 0.22, "triangle", 0.2);
      this.tone(1318.5, 0.46, 0.34, "triangle", 0.16);
    },
    ring: function (times) {
      // classic two-tone phone ring, repeated
      for (var r = 0; r < (times || 2); r++) {
        for (var i = 0; i < 6; i++) {
          this.tone(i % 2 ? 480 : 440, r * 1.1 + i * 0.09, 0.07, "sine", 0.12);
        }
      }
    },
    setEnabled: function (on) {
      this.enabled = on;
      localStorage.setItem("p1bunch_sound", on ? "on" : "off");
      document.querySelectorAll(".sound-toggle").forEach(function (b) {
        b.classList.toggle("off", !on);
        b.querySelector(".sound-label").textContent = on ? "Sound: ON" : "Sound: OFF";
      });
      if (on) this.pop();
    }
  };
  window.P1Sound = Sound;

  /* ---------- badges ---------- */
  var BADGES = [
    { id: "coloring", name: "Coloring Star", how: "Finish a coloring page", color: "#F06595" },
    { id: "builder", name: "Sign Builder", how: "Hang your own sign", color: "#2D9CDB" },
    { id: "memory", name: "Memory Master", how: "Win the memory match", color: "#845EF7" },
    { id: "words", name: "Word Finder", how: "Find every word", color: "#37B24D" },
    { id: "mission", name: "Mission Helper", how: "Solve all 6 crew missions", color: "#E63329" },
    { id: "wrap", name: "Wrap Star", how: "Wrap a vehicle and take it for a spin", color: "#FF8A3D" },
    { id: "print", name: "Print Pro", how: "Print your first poster, card or banner", color: "#12B5A5" },
    { id: "install", name: "Install Pro", how: "Light up the whole street on Install Day", color: "#E63329" },
    { id: "hero", name: "Hero Maker", how: "Make your own sign superhero", color: "#FFC531" }
  ];
  function getBadges() {
    try { return JSON.parse(localStorage.getItem("p1bunch_badges") || "{}"); }
    catch (e) { return {}; }
  }
  function starSVG(color) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.9 7.5.7-5.6 5 1.6 7.4L12 18l-6.6 3.8L7 14.4 1.4 9.4l7.5-.7z" fill="' + color + '" stroke="#22304A" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  }
  function renderBackpack() {
    var earned = getBadges();
    var count = BADGES.filter(function (b) { return earned[b.id]; }).length;
    var cnt = document.getElementById("backpack-count");
    if (cnt) cnt.textContent = count + "/" + BADGES.length;
    var list = document.getElementById("backpack-list");
    if (list) {
      list.innerHTML = BADGES.map(function (b) {
        var has = !!earned[b.id];
        return '<div class="badge-row' + (has ? " earned" : "") + '">' +
          '<div class="badge-ic">' + starSVG(has ? b.color : "#C3CCDE") + "</div>" +
          '<div><div class="bname">' + b.name + '</div>' +
          '<div class="bstate">' + (has ? "You earned it! Great job!" : b.how) + "</div></div></div>";
      }).join("");
    }
  }
  function confetti() {
    var colors = ["#E63329", "#FFC531", "#2D9CDB", "#37B24D", "#845EF7", "#F06595"];
    for (var i = 0; i < 42; i++) {
      var bit = document.createElement("div");
      bit.className = "confetti-bit";
      bit.style.background = colors[i % colors.length];
      bit.style.left = (8 + Math.random() * 84) + "vw";
      bit.style.top = "-20px";
      document.body.appendChild(bit);
      var dx = (Math.random() - 0.5) * 220, rot = Math.random() * 540 - 270;
      bit.animate([
        { transform: "translate(0,0) rotate(0deg)", opacity: 1 },
        { transform: "translate(" + dx + "px," + (window.innerHeight * 0.75) + "px) rotate(" + rot + "deg)", opacity: 0.9 }
      ], { duration: 1400 + Math.random() * 900, easing: "cubic-bezier(.2,.7,.4,1)" }).onfinish = (function (el) {
        return function () { el.remove(); };
      })(bit);
    }
  }
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._hide);
    t._hide = setTimeout(function () { t.classList.remove("show"); }, 3200);
  }
  window.P1Badges = {
    list: BADGES,
    earned: getBadges,
    award: function (id) {
      var earned = getBadges();
      var badge = BADGES.filter(function (b) { return b.id === id; })[0];
      if (!badge) return;
      if (!earned[id]) {
        earned[id] = true;
        localStorage.setItem("p1bunch_badges", JSON.stringify(earned));
        renderBackpack();
        confetti();
        Sound.cheer();
        toast("You earned the " + badge.name + " badge! Check your backpack!");
      } else {
        toast("You already have the " + badge.name + " badge — nice work keeping it shiny!");
      }
    }
  };
  window.P1FX = { confetti: confetti, toast: toast };

  /* ---------- wire up header tools + backpack ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".sound-toggle").forEach(function (b) {
      if (!Sound.enabled) {
        b.classList.add("off");
        var lbl = b.querySelector(".sound-label");
        if (lbl) lbl.textContent = "Sound: OFF";
      }
      b.addEventListener("click", function () { Sound.setEnabled(!Sound.enabled); });
    });
    var bpBtn = document.getElementById("backpack-btn");
    var bpPanel = document.getElementById("backpack-panel");
    if (bpBtn && bpPanel) {
      bpBtn.addEventListener("click", function () {
        bpPanel.classList.toggle("open");
        Sound.pop();
      });
      document.addEventListener("click", function (e) {
        if (bpPanel.classList.contains("open") && !bpPanel.contains(e.target) && !bpBtn.contains(e.target)) {
          bpPanel.classList.remove("open");
        }
      });
    }
    renderBackpack();
  });
})();
