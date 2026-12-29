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

  /* ================= SIGN WORD LIBRARY =================
     One shared library for Build-a-Sign AND Wrap It! Bill asked for
     "50 or more names, not just one" (Dec 28, 11:48 PM), then raised
     it the same night: "assemble a sign should have 100's of words."
     200+ unique kid-friendly words in 6 groups; every word ≤10
     letters so it fits the sign board, the letter assembly and the
     wrap word-sign. Both pickers render from this one list. */
  var SIGN_WORD_GROUPS = [
    { label: "🏪 Shops", words: ["OPEN", "WELCOME", "BAKERY", "TOYS", "BOOKS", "PETS", "SHOES", "SALON", "BARBER", "MARKET", "HOTEL", "MOTEL", "DINER", "DELI", "CAFE", "PHARMACY", "BOUTIQUE", "HARDWARE", "LAUNDRY", "JEWELRY", "FLORIST", "GROCERY", "BUTCHER", "TAILOR", "OPTICAL", "DENTAL", "CLINIC", "STUDIO", "GALLERY", "ANTIQUES", "CYCLES", "MOTORS", "GIFTS", "SPORTS", "REPAIR", "WASH", "CUTS", "NAILS", "TANS"] },
    { label: "🍕 Food", words: ["PIZZA", "TACOS", "DONUTS", "BURGERS", "NOODLES", "SUSHI", "COFFEE", "CANDY", "COOKIES", "MUFFINS", "PANCAKES", "WAFFLES", "PRETZEL", "POPCORN", "LEMONADE", "SMOOTHIE", "YOGURT", "CHEESE", "PASTA", "SALADS", "SOUP", "GRILL", "SHAKES", "CUPCAKE", "BROWNIE", "GELATO", "BAGELS", "CAKE", "ICECREAM", "APPLE", "BANANA", "CARROT", "GRAPES", "PEACH", "MELON", "HONEY", "JAM", "PIE", "TEA"] },
    { label: "📍 Places", words: ["SCHOOL", "LIBRARY", "MUSEUM", "THEATER", "CHURCH", "PARK", "ZOO", "FARM", "BEACH", "GYM", "POOL", "CIRCUS", "CASTLE", "HARBOR", "AIRPORT", "STATION", "BRIDGE", "TREEHOUSE", "PLAYGROUND", "AQUARIUM", "HOSPITAL", "FIREHOUSE", "BANK", "OFFICE", "CAMP", "LAKE", "RIVER", "ISLAND", "DESERT", "FOREST", "GARDEN", "HOUSE", "TREE", "BARN", "CABIN", "TENT", "CAVE", "TOWER", "LIGHTHOUSE"] },
    { label: "🐶 Animals", words: ["DOG", "CAT", "LION", "TIGER", "BEAR", "WOLF", "FOX", "DEER", "HORSE", "ZEBRA", "GIRAFFE", "ELEPHANT", "MONKEY", "PANDA", "KOALA", "PENGUIN", "RABBIT", "TURTLE", "FROG", "DUCK", "OWL", "BEE", "BUTTERFLY", "LADYBUG", "DRAGON", "UNICORN", "WHALE", "SHARK", "OCTOPUS", "DOLPHIN", "PARROT", "FLAMINGO", "KANGAROO", "HEDGEHOG", "RACCOON", "SQUIRREL", "HAMSTER", "GOLDFISH", "KITTEN", "PUPPY", "PONY", "GOAT", "SHEEP", "COW", "PIG", "CHICKEN", "DONKEY", "CAMEL", "MOOSE", "OTTER", "BEAVER", "SNAIL", "SPIDER", "CRAB", "LOBSTER", "SEAL", "BIRD", "FISH", "MOUSE", "BAT"] },
    { label: "🎉 Fun", words: ["GAMES", "MUSIC", "DANCE", "BALLET", "KARATE", "YOGA", "ART", "BIKES", "CARS", "BOATS", "SING", "PLAY", "READ", "DRAW", "PAINT", "SWIM", "JUMP", "SKATE", "SURF", "DIVE", "HIKE", "FISHING", "MAGIC", "PARTY", "PARADE", "CARNIVAL", "FESTIVAL", "PICNIC", "PUZZLE", "KITES", "BALLOONS", "FIREWORKS", "RAINBOW", "SUNSHINE", "MOONLIGHT", "STARLIGHT", "TREASURE", "ADVENTURE", "MYSTERY", "ROBOT", "ROCKET", "PLANET", "COMET", "ASTRONAUT", "PIRATE", "KNIGHT", "WIZARD", "FAIRY", "MERMAID", "SUPERHERO", "MONSTER", "DINOSAUR", "VOLCANO", "TORNADO", "SNOWMAN", "SANDCASTLE", "TRAIN", "PLANE", "BUS", "SUN", "MOON", "STAR", "HEART", "SNOW", "RAIN"] },
    { label: "💛 Kind Words", words: ["SMILE", "HAPPY", "SHINE", "SUPER", "KIND", "LOVE", "PEACE", "JOY", "FRIEND", "FRIENDS", "FAMILY", "TOGETHER", "THANKYOU", "BRAVE", "PROUD", "STRONG", "GENTLE", "HONEST", "PATIENT", "CARING", "SHARING", "HELPING", "GIVING", "BRIGHT", "CHEER", "BLOOM", "GROW", "LEARN", "DREAM", "HOPE", "BELIEVE", "KINDNESS", "COURAGE", "GRATEFUL", "BLESSED", "AMAZING", "WONDERFUL", "FANTASTIC", "BRILLIANT", "SHINING", "GLOWING", "SPARKLE", "TWINKLE", "RADIANT", "LOVED"] }
  ];
  var SIGN_WORD_COUNT = SIGN_WORD_GROUPS.reduce(function (n, g) { return n + g.words.length; }, 0);
  function renderWordChips(container, attr) {
    if (!container) return;
    SIGN_WORD_GROUPS.forEach(function (g) {
      var lab = document.createElement("p");
      lab.className = "word-group-label";
      lab.textContent = g.label;
      container.appendChild(lab);
      var row = document.createElement("div");
      row.className = "btn-row word-row";
      g.words.forEach(function (w) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "chip";
        b.textContent = w;
        b.setAttribute(attr, w);
        row.appendChild(b);
      });
      container.appendChild(row);
    });
  }
  function signWordsFlat() {
    var out = [];
    SIGN_WORD_GROUPS.forEach(function (g) { g.words.forEach(function (w) { out.push(w); }); });
    return out;
  }

  /* ---------- kid-safe word filter (Bill, Dec 29: "Curse words are
     stopped immediately so only clean words are used") ----------
     Every typed custom word (Build-a-Sign + the Wrap It! sign maker)
     is checked the moment it is entered. A blocked word never becomes
     a sign and never enters the assembly — the player just gets a
     friendly "not a P1 Bunch word" message. The check normalizes
     leetspeak (5H1T), repeated letters (fuuuck) and squashed spacing
     (f u c k) before matching. Strong words match as substrings;
     short risky words match whole-word only, so clean words like
     CLASS, PASS, PEACOCK and DICKENS always pass. */
  var BAD_SUBSTR = ["FUCK", "SHIT", "BITCH", "WHORE", "SLUT", "NIGGER", "NIGGA", "FAGGOT", "PORN", "PENIS", "VAGINA", "ASSHOLE", "BASTARD", "FUCKER", "BULLSHIT", "DAMNIT", "RETARD", "MASTURBATE", "ERECTION", "BLOWJOB", "HANDJOB", "DILDO", "STRIPPER", "PROSTITUTE"];
  var BAD_WHOLE = ["ASS", "SEX", "TIT", "TITS", "CUM", "DICK", "COCK", "PUSSY", "BOOBS", "WANK", "CRAP", "DAMN", "HELL", "SEXY", "PORNO", "NIGG", "FAG", "TITTY", "BOOB", "CUNT"];
  function normalizeWord(w) {
    var s = String(w || "").toUpperCase()
      .replace(/0/g, "O").replace(/1/g, "I").replace(/3/g, "E")
      .replace(/4/g, "A").replace(/5/g, "S").replace(/7/g, "T")
      .replace(/@/g, "A").replace(/\$/g, "S").replace(/!/g, "I")
      .replace(/[^A-Z]/g, "");
    return s.replace(/([A-Z])\1+/g, "$1");
  }
  function isCleanWord(w) {
    var n = normalizeWord(w);
    if (!n) return true;
    for (var i = 0; i < BAD_SUBSTR.length; i++) {
      if (n.indexOf(normalizeWord(BAD_SUBSTR[i])) >= 0) return false;
    }
    for (var j = 0; j < BAD_WHOLE.length; j++) {
      if (n === normalizeWord(BAD_WHOLE[j])) return false;
    }
    return true;
  }
  var NOT_A_P1_WORD = "Oops! That's not a P1 Bunch word. Try another one!";

  /* ================= SIGN FONTS =================
     Five kid-named letter styles. Robust CSS stacks only — no font
     downloads. The chosen stack applies to the sign letters, the
     broken-letter pieces, the finished sign, the crane sign and the
     Wrap It! word-sign. */
  var SIGN_FONTS = [
    { id: "chunky", name: "Chunky", stack: "'Baloo 2','Arial Black','Comic Sans MS',sans-serif", weight: 800 },
    { id: "round", name: "Round", stack: "'Comic Sans MS','Chalkboard SE','Segoe Print','Baloo 2',sans-serif", weight: 700 },
    { id: "tall", name: "Tall", stack: "'Arial Narrow','Oswald','Impact','Baloo 2',sans-serif", weight: 700 },
    { id: "fancy", name: "Fancy", stack: "'Segoe Script','Brush Script MT','Snell Roundhand','Comic Sans MS',cursive", weight: 700 },
    { id: "blocky", name: "Blocky", stack: "'Courier New','Courier',monospace", weight: 700 }
  ];
  function signFont(id) {
    for (var i = 0; i < SIGN_FONTS.length; i++) if (SIGN_FONTS[i].id === id) return SIGN_FONTS[i];
    return SIGN_FONTS[0];
  }
  function renderFontChips(container, attr) {
    if (!container) return;
    SIGN_FONTS.forEach(function (f, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip font-chip" + (i === 0 ? " sel" : "");
      b.setAttribute(attr, f.id);
      b.innerHTML = '<span class="font-ag" style="font-family:' + f.stack + ';font-weight:' + f.weight + '">Ag</span> ' + f.name;
      container.appendChild(b);
    });
  }

  /* ================= SIGN PICTURE ICONS =================
     Twelve original flat-SVG pictures (drawn in a -50..50 box) that
     can sit on a sign — and ride along as Wrap It! stickers too. */
  var SIGN_ICONS = [
    { id: "star", name: "Star", emoji: "⭐", svg: '<path d="M0-34 L10-11 L34-9 L15 5 L21 29 L0 15 L-21 29 L-15 5 L-34-9 L-10-11 Z" fill="#FFC531" stroke="#22304A" stroke-width="4" stroke-linejoin="round"/>' },
    { id: "heart", name: "Heart", emoji: "💗", svg: '<path d="M0 30 C -38 6 -34 -26 -13 -26 C -4 -26 0 -19 0 -13 C 0 -19 4 -26 13 -26 C 34 -26 38 6 0 30 Z" fill="#F06595" stroke="#22304A" stroke-width="4" stroke-linejoin="round"/>' },
    { id: "bolt", name: "Lightning", emoji: "⚡", svg: '<path d="M10-36 L-20 8 L-5 8 L-13 36 L22-10 L6-10 Z" fill="#FFC531" stroke="#22304A" stroke-width="4" stroke-linejoin="round"/>' },
    { id: "crown", name: "Crown", emoji: "👑", svg: '<path d="M-36 22 L-30-18 L-10 4 L0-24 L10 4 L30-18 L36 22 Z" fill="#FFC531" stroke="#22304A" stroke-width="4" stroke-linejoin="round"/><rect x="-36" y="22" width="72" height="10" rx="4" fill="#FF8A3D" stroke="#22304A" stroke-width="3"/>' },
    { id: "cupcake", name: "Cupcake", emoji: "🧁", svg: '<path d="M-22 6 L22 6 L15 36 L-15 36 Z" fill="#F06595" stroke="#22304A" stroke-width="4" stroke-linejoin="round"/><path d="M-24 8 a12 10 0 0 1 4-16 a14 11 0 0 1 20-8 a14 11 0 0 1 20 8 a12 10 0 0 1 4 16 Z" fill="#FFF3D6" stroke="#22304A" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="-24" r="6" fill="#E63329" stroke="#22304A" stroke-width="3"/>' },
    { id: "rocket", name: "Rocket", emoji: "🚀", svg: '<path d="M0-38 C 14-24 18-6 16 14 L-16 14 C-18-6 -14-24 0-38 Z" fill="#FFFFFF" stroke="#22304A" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="-10" r="7" fill="#2D9CDB" stroke="#22304A" stroke-width="3"/><path d="M-16 8 L-30 28 L-14 24 Z" fill="#E63329" stroke="#22304A" stroke-width="3" stroke-linejoin="round"/><path d="M16 8 L30 28 L14 24 Z" fill="#E63329" stroke="#22304A" stroke-width="3" stroke-linejoin="round"/><path d="M-7 16 Q0 34 7 16 Q0 22 -7 16 Z" fill="#FF8A3D" stroke="#22304A" stroke-width="3" stroke-linejoin="round"/>' },
    { id: "sun", name: "Smiley Sun", emoji: "☀️", svg: '<g stroke="#D99E06" stroke-width="5" stroke-linecap="round"><path d="M0-44 V-32 M0 32 V44 M-44 0 H-32 M32 0 H44 M-31-31 L-23-23 M23 23 L31 31 M31-31 L23-23 M-23 23 L-31 31"/></g><circle cx="0" cy="0" r="26" fill="#FFC531" stroke="#22304A" stroke-width="4"/><circle cx="-9" cy="-4" r="3" fill="#22304A"/><circle cx="9" cy="-4" r="3" fill="#22304A"/><path d="M-9 7 Q0 15 9 7" fill="none" stroke="#22304A" stroke-width="3.4" stroke-linecap="round"/>' },
    { id: "balloon", name: "Balloon", emoji: "🎈", svg: '<path d="M0-36 C 17-36 26-24 26-11 C 26 3 13 12 0 12 C-13 12 -26 3 -26-11 C-26-24 -17-36 0-36 Z" fill="#E63329" stroke="#22304A" stroke-width="4"/><path d="M-4 12 L4 12 L0 19 Z" fill="#22304A"/><path d="M0 19 C -6 26 6 30 0 40" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round"/><ellipse cx="-9" cy="-18" rx="6" ry="9" fill="#FFFFFF" opacity=".45"/>' },
    { id: "note", name: "Music Note", emoji: "🎵", svg: '<path d="M14-30 V8" stroke="#845EF7" stroke-width="6" stroke-linecap="round"/><path d="M14-30 C 22-26 28-28 34-32 V-14 C 28-18 22-16 14-20 Z" fill="#845EF7" stroke="#22304A" stroke-width="3" stroke-linejoin="round"/><ellipse cx="4" cy="12" rx="11" ry="8" fill="#845EF7" stroke="#22304A" stroke-width="3.4"/><path d="M-24-18 V16" stroke="#845EF7" stroke-width="6" stroke-linecap="round"/><ellipse cx="-34" cy="20" rx="11" ry="8" fill="#845EF7" stroke="#22304A" stroke-width="3.4"/>' },
    { id: "paw", name: "Paw", emoji: "🐾", svg: '<g fill="#B07B3F" stroke="#22304A" stroke-width="3.4"><ellipse cx="0" cy="14" rx="17" ry="13"/><circle cx="-26" cy="-4" r="7.5"/><circle cx="-9" cy="-14" r="8"/><circle cx="9" cy="-14" r="8"/><circle cx="26" cy="-4" r="7.5"/></g>' },
    { id: "flower", name: "Flower", emoji: "🌸", svg: '<g fill="#F06595" stroke="#22304A" stroke-width="3.4"><circle cx="0" cy="-19" r="12"/><circle cx="18" cy="-6" r="12"/><circle cx="11" cy="15" r="12"/><circle cx="-11" cy="15" r="12"/><circle cx="-18" cy="-6" r="12"/></g><circle cx="0" cy="0" r="9" fill="#FFC531" stroke="#22304A" stroke-width="3.4"/>' },
    { id: "thumb", name: "Thumbs-Up", emoji: "👍", svg: '<rect x="-34" y="-2" width="14" height="30" rx="4" fill="#2D9CDB" stroke="#22304A" stroke-width="3.6"/><path d="M-20 28 V-6 C -8-10 -2-20 0-32 C 1-38 10-38 12-31 L14-16 L32-14 C 38-13 40-6 37 0 L36 4 C 39 8 38 14 34 17 C 36 22 33 28 27 28 Z" fill="#FFC531" stroke="#22304A" stroke-width="3.6" stroke-linejoin="round"/>' }
  ];
  function signIcon(id) {
    for (var i = 0; i < SIGN_ICONS.length; i++) if (SIGN_ICONS[i].id === id) return SIGN_ICONS[i];
    return null;
  }

  /* ================= SIGN SHAPES / BORDERS / PATTERNS =================
     The sign face lives in a 340x110 local box, centered (170,55).
     signInner() renders one complete sign (shape, pattern, border,
     pictures, word) as SVG inner markup — shared by the Build-a-Sign
     preview, the crane sign, the Wrap It! maker and printed signs. */
  var SIGN_SHAPES = [
    { id: "rect", name: "Rectangle", emoji: "▭", tw: 1 },
    { id: "round", name: "Roundy", emoji: "⬭", tw: 1 },
    { id: "oval", name: "Oval", emoji: "🥚", tw: 1 },
    { id: "circle", name: "Circle", emoji: "●", tw: 0.6 },
    { id: "star", name: "Star", emoji: "★", tw: 0.52 },
    { id: "burst", name: "Starburst", emoji: "✸", tw: 0.58 },
    { id: "arrow", name: "Arrow", emoji: "➜", tw: 0.92 },
    { id: "shield", name: "Shield", emoji: "🛡️", tw: 0.68 },
    { id: "cloud", name: "Cloud", emoji: "☁️", tw: 0.8 },
    { id: "banner", name: "Banner", emoji: "🎀", tw: 0.94 },
    { id: "house", name: "House", emoji: "🏠", tw: 0.86 }
  ];
  function signShape(id) {
    for (var i = 0; i < SIGN_SHAPES.length; i++) if (SIGN_SHAPES[i].id === id) return SIGN_SHAPES[i];
    return SIGN_SHAPES[0];
  }
  function shapeElement(id, attrs) {
    switch (id) {
      case "round": return '<rect x="2" y="2" width="336" height="106" rx="53" ' + attrs + "/>";
      case "oval": return '<ellipse cx="170" cy="55" rx="166" ry="51" ' + attrs + "/>";
      case "circle": return '<circle cx="170" cy="55" r="53" ' + attrs + "/>";
      case "star": return '<polygon points="170,1 183.5,36.4 221.4,38.3 191.9,62.1 201.8,98.7 170,78 138.2,98.7 148.1,62.1 118.6,38.3 156.5,36.4" ' + attrs + "/>";
      case "burst": {
        var pts = [];
        for (var k = 0; k < 24; k++) {
          var ang = (Math.PI / 12) * k - Math.PI / 2, rr = (k % 2 === 0) ? 54 : 43;
          pts.push((170 + rr * Math.cos(ang)).toFixed(1) + "," + (55 + rr * Math.sin(ang) * 0.98).toFixed(1));
        }
        return '<polygon points="' + pts.join(" ") + '" ' + attrs + "/>";
      }
      case "arrow": return '<polygon points="6,28 216,28 216,4 334,55 216,106 216,82 6,82" ' + attrs + "/>";
      case "shield": return '<path d="M170 4 L322 24 V58 C322 84 256 100 170 106 C84 100 18 84 18 58 V24 Z" ' + attrs + "/>";
      case "cloud": return '<path d="M16 94 V54 a18 14 0 0 1 28-11 a24 17 0 0 1 42-13 a26 18 0 0 1 48 1 a24 17 0 0 1 42 9 a20 15 0 0 1 34 8 a18 14 0 0 1 14 12 V94 Z" ' + attrs + "/>";
      case "banner": return '<g ' + attrs + '><polygon points="2,28 28,40 28,86 2,98 12,63"/><polygon points="338,28 312,40 312,86 338,98 328,63"/><rect x="26" y="16" width="288" height="78" rx="8"/></g>';
      case "house": return '<polygon points="170,2 334,58 312,58 312,106 28,106 28,58 6,58" ' + attrs + "/>";
      default: return '<rect x="2" y="2" width="336" height="106" rx="10" ' + attrs + "/>";
    }
  }
  var SIGN_BORDERS = [
    { id: "none", name: "No Border", emoji: "🚫" },
    { id: "single", name: "Single Line", emoji: "▢" },
    { id: "double", name: "Double Line", emoji: "◎" },
    { id: "bulbs", name: "Marquee Bulbs", emoji: "💡" },
    { id: "neon", name: "Neon Tube", emoji: "🌈" },
    { id: "rope", name: "Rope", emoji: "🪢" },
    { id: "stars", name: "Stars", emoji: "✨" }
  ];
  var SIGN_PATTERNS = [
    { id: "solid", name: "Solid", emoji: "🎨" },
    { id: "stripes", name: "Stripes", emoji: "🦓" },
    { id: "dots", name: "Dots", emoji: "🔵" },
    { id: "checker", name: "Checker", emoji: "🏁" },
    { id: "rainbow", name: "Rainbow", emoji: "🌈" },
    { id: "sunset", name: "Sunset", emoji: "🌇" },
    { id: "night", name: "Night Sky", emoji: "🌃" }
  ];
  var SIGN_FINISHES = [
    { id: "plain", name: "Plain", emoji: "🙂" },
    { id: "neon", name: "Neon Glow", emoji: "💡" },
    { id: "sparkle", name: "Marquee Sparkle", emoji: "✨" },
    { id: "shadow", name: "3D Shadow", emoji: "🧊" }
  ];
  var SIGN_MOUNTS = [
    { id: "wall", name: "On the Wall", emoji: "🧱" },
    { id: "pole", name: "On a Pole", emoji: "🏗️" },
    { id: "hanging", name: "Hanging", emoji: "⛓️" },
    { id: "rooftop", name: "Rooftop", emoji: "🏠" }
  ];
  function signDefs(p) {
    return "<defs>" +
      '<pattern id="' + p + 'stripes" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="13" height="26" fill="#FFFFFF" opacity="0.20"/></pattern>' +
      '<pattern id="' + p + 'dots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="5" fill="#FFFFFF" opacity="0.28"/><circle cx="23" cy="23" r="5" fill="#FFFFFF" opacity="0.28"/></pattern>' +
      '<pattern id="' + p + 'checker" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="17" height="17" fill="#FFFFFF" opacity="0.18"/><rect x="17" y="17" width="17" height="17" fill="#FFFFFF" opacity="0.18"/><rect x="17" width="17" height="17" fill="#000000" opacity="0.08"/><rect y="17" width="17" height="17" fill="#000000" opacity="0.08"/></pattern>' +
      '<pattern id="' + p + 'nightstars" width="46" height="46" patternUnits="userSpaceOnUse"><circle cx="8" cy="10" r="2.2" fill="#FFFFFF"/><circle cx="30" cy="26" r="1.7" fill="#FFFFFF"/><circle cx="40" cy="6" r="1.3" fill="#FFE9A8"/><circle cx="18" cy="38" r="1.4" fill="#FFE9A8"/></pattern>' +
      '<linearGradient id="' + p + 'rainbow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E63329"/><stop offset=".2" stop-color="#FF8A3D"/><stop offset=".4" stop-color="#FFC531"/><stop offset=".6" stop-color="#37B24D"/><stop offset=".8" stop-color="#2D9CDB"/><stop offset="1" stop-color="#845EF7"/></linearGradient>' +
      '<linearGradient id="' + p + 'sunset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC531"/><stop offset=".55" stop-color="#FF8A3D"/><stop offset="1" stop-color="#D6336C"/></linearGradient>' +
      "</defs>";
  }
  function borderMarkup(st, p) {
    var b = st.border, out = "";
    if (b === "none") return "";
    var inner = 'fill="none" stroke="' + st.letterColor + '"';
    if (b === "single") {
      out += '<g transform="translate(170,55) scale(0.88) translate(-170,-55)">' + shapeElement(st.shape, inner + ' stroke-width="4.5"') + "</g>";
    } else if (b === "double") {
      out += '<g transform="translate(170,55) scale(0.9) translate(-170,-55)">' + shapeElement(st.shape, inner + ' stroke-width="3.4"') + "</g>";
      out += '<g transform="translate(170,55) scale(0.78) translate(-170,-55)">' + shapeElement(st.shape, inner + ' stroke-width="3"') + "</g>";
    } else if (b === "neon") {
      out += '<g transform="translate(170,55) scale(0.9) translate(-170,-55)" style="filter:drop-shadow(0 0 5px ' + st.letterColor + ') drop-shadow(0 0 11px ' + st.letterColor + ')">' + shapeElement(st.shape, inner + ' stroke-width="4"') + "</g>";
    } else if (b === "rope") {
      out += '<g transform="translate(170,55) scale(0.89) translate(-170,-55)">' + shapeElement(st.shape, 'fill="none" stroke="#C08552" stroke-width="8" stroke-dasharray="10 7" stroke-linecap="round"') + "</g>";
    } else if (b === "bulbs") {
      var bulbs = "";
      for (var k = 0; k < 18; k++) {
        var a = (Math.PI * 2 / 18) * k;
        var bx = 170 + 152 * Math.cos(a), by = 55 + 43 * Math.sin(a);
        bulbs += '<circle class="sign-bulb ' + (k % 2 ? "b2" : "b1") + '" cx="' + bx.toFixed(1) + '" cy="' + by.toFixed(1) + '" r="5.2" fill="' + (k % 2 ? "#FFF3D6" : "#FFC531") + '" stroke="#22304A" stroke-width="1.6"/>';
      }
      out += bulbs;
    } else if (b === "stars") {
      var stars = "";
      [36, 92, 148, 204, 260, 316].forEach(function (sx) {
        [13, 97].forEach(function (sy) {
          stars += '<path d="M0-7 L2-2 L7-2 L3 1.4 L4.4 6.6 L0 3.6 L-4.4 6.6 L-3 1.4 L-7-2 L-2-2 Z" transform="translate(' + sx + "," + sy + ')" fill="' + st.letterColor + '"/>';
        });
      });
      out += stars;
    }
    return out;
  }
  /* Render one complete sign. st: {shape, signColor, letterColor, font,
     pattern, border, finish, icons:[idOrNull, idOrNull], word} — word is
     the DISPLAY text (mystery mode passes masked text). p: id prefix. */
  function signInner(st, p) {
    var f = signFont(st.font);
    var baseFill = st.signColor;
    var overlay = "";
    if (st.pattern === "rainbow") baseFill = "url(#" + p + "rainbow)";
    else if (st.pattern === "sunset") baseFill = "url(#" + p + "sunset)";
    else if (st.pattern === "night") { baseFill = "#1B2A4A"; overlay = shapeElement(st.shape, 'fill="url(#' + p + 'nightstars)" stroke="none"'); }
    else if (st.pattern === "stripes" || st.pattern === "dots" || st.pattern === "checker") {
      overlay = shapeElement(st.shape, 'fill="url(#' + p + st.pattern + ')" stroke="none"');
    }
    var out = signDefs(p);
    if (st.finish === "shadow") {
      out += '<g transform="translate(7,8)" opacity="0.35">' + shapeElement(st.shape, 'fill="#141A28" stroke="none"') + "</g>";
    }
    out += shapeElement(st.shape, 'fill="' + baseFill + '" stroke="#22304A" stroke-width="6" stroke-linejoin="round"');
    out += overlay;
    out += borderMarkup(st, p);
    var shp = signShape(st.shape);
    var narrow = shp.tw < 0.75;
    var iconScale = narrow ? 0.4 : 0.52;
    var ix = narrow ? 46 : 38;
    (st.icons || []).forEach(function (ic, i) {
      if (!ic) return;
      var def = signIcon(ic); if (!def) return;
      var x = i === 0 ? ix : 340 - ix;
      out += '<g transform="translate(' + x + ',55) scale(' + iconScale + ')">' + def.svg + "</g>";
    });
    var w = st.word || "OPEN";
    var size = Math.min(54, Math.floor((292 * shp.tw) / Math.max(3, w.length * 0.58)));
    if (f.id === "blocky") size = Math.floor(size * 0.92);
    if (f.id === "tall") size = Math.floor(size * 1.04);
    out += '<text x="170" y="58" text-anchor="middle" dominant-baseline="central" font-family="' + f.stack + '" font-weight="' + f.weight + '" font-size="' + size + '" fill="' + st.letterColor + '" letter-spacing="2">' + w + "</text>";
    return out;
  }

  /* ================= BUILD-A-SIGN =================
     Design it (shape, colors, font, border, pattern, pictures,
     finish) → BUILD each letter from 4 broken pieces → the letters
     chase-light to read the word aloud → CRANE finale with a mount
     choice. Levels change the challenge (guide, mixed tray, decoys);
     modes add Customer Orders (Liza) and Mystery Sign. Progress
     (signs built + star jar) persists on-device like the badges.
     The Sign Builder badge fires at the install, not before. */
  (function initBuild() {
    var svg = $("build-svg"); if (!svg) return;
    var NS = "http://www.w3.org/2000/svg";
    renderWordChips($("word-picker"), "data-word");
    renderFontChips($("font-picker"), "data-font");
    var SIGN_COLORS = [
      { hex: "#E63329", name: "red" }, { hex: "#2D9CDB", name: "blue" },
      { hex: "#37B24D", name: "green" }, { hex: "#845EF7", name: "purple" },
      { hex: "#FF8A3D", name: "orange" }, { hex: "#F06595", name: "pink" },
      { hex: "#22304A", name: "midnight" }
    ];
    var state = {
      shape: "rect", signColor: "#E63329", letterColor: "#FFFFFF", word: "OPEN",
      font: "chunky", border: "none", pattern: "solid", finish: "plain",
      icons: [null, null], mount: "wall", level: 1, mode: "free"
    };
    var order = null, mystery = null;

    /* ---------- progression (on-device only, same pattern as badges) ---------- */
    var PROG_KEY = "p1bunch_signshop";
    function loadProg() {
      try { return JSON.parse(localStorage.getItem(PROG_KEY) || "{}") || {}; } catch (e) { return {}; }
    }
    var prog = loadProg();
    if (typeof prog.signs !== "number") prog.signs = 0;
    if (typeof prog.stars !== "number") prog.stars = 0;
    if (!prog.levels) prog.levels = {};
    function saveProg() { try { localStorage.setItem(PROG_KEY, JSON.stringify(prog)); } catch (e) {} }
    function renderProg() {
      var s = $("prog-signs"), j = $("prog-stars");
      if (s) s.textContent = prog.signs;
      if (j) j.textContent = prog.stars;
    }

    /* ---------- helpers ---------- */
    function asmWord() {
      var w = (state.word || "OPEN").toUpperCase().replace(/\s+/g, "");
      return w || "OPEN";
    }
    function displayWord() {
      var w = asmWord();
      if (state.mode === "mystery" && mystery && !mystery.revealed) {
        return w.split("").map(function (ch, i) { return built[i] ? ch : "?"; }).join("");
      }
      return w;
    }
    function wordsForLevel(l) {
      return signWordsFlat().filter(function (w) {
        if (l === 1) return w.length >= 3 && w.length <= 4;
        if (l === 2) return w.length >= 5 && w.length <= 7;
        return w.length >= 8 && w.length <= 10;
      });
    }
    function pickOf(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

    /* ---------- sign preview ---------- */
    var selectedIcon = null;
    function render() {
      var st = {
        shape: state.shape, signColor: state.signColor, letterColor: state.letterColor,
        font: state.font, pattern: state.pattern, border: state.border, finish: state.finish,
        icons: state.icons, word: displayWord()
      };
      var g = $("sign-group");
      g.innerHTML = signInner(st, "pv-");
      g.setAttribute("class", "fin-" + state.finish);
      appendSpots(g);
    }
    function appendSpots(g) {
      var shp = signShape(state.shape), narrow = shp.tw < 0.75;
      var ix = narrow ? 46 : 38;
      [0, 1].forEach(function (i) {
        var x = i === 0 ? ix : 340 - ix;
        var sp = document.createElementNS(NS, "g");
        sp.setAttribute("class", "pic-spot" + (state.icons[i] ? " has" : ""));
        sp.setAttribute("data-spot", i);
        sp.setAttribute("transform", "translate(" + x + ",55)");
        var ring = document.createElementNS(NS, "circle");
        ring.setAttribute("r", "21");
        ring.setAttribute("class", "pic-spot-ring");
        sp.appendChild(ring);
        if (!state.icons[i]) {
          var plus = document.createElementNS(NS, "text");
          plus.setAttribute("class", "pic-spot-plus");
          plus.setAttribute("y", "1");
          plus.setAttribute("text-anchor", "middle");
          plus.setAttribute("dominant-baseline", "central");
          plus.textContent = "+";
          sp.appendChild(plus);
        }
        (function (idx) {
          sp.addEventListener("click", function () { tapSpot(idx); });
        })(i);
        g.appendChild(sp);
      });
    }
    function tapSpot(i) {
      if (selectedIcon) {
        state.icons[i] = selectedIcon;
        selectedIcon = null;
        document.querySelectorAll("[data-icon]").forEach(function (x) { x.classList.remove("sel"); });
        if (S) S.ding();
        $("asm-status").textContent = "Picture placed! Looking good!";
        render(); buildAssembly();
      } else if (state.icons[i]) {
        state.icons[i] = null;
        if (S) S.pop();
        $("asm-status").textContent = "Picture popped off! Pick another, or keep building!";
        render(); buildAssembly();
      } else {
        if (S) S.tryAgain();
        $("asm-status").textContent = "Pick a picture from the tray first, then tap a spot on the sign!";
      }
    }
    /* icon tray */
    (function buildIconTray() {
      var tray = $("icon-tray"); if (!tray) return;
      SIGN_ICONS.forEach(function (ic) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "chip icon-chip";
        b.setAttribute("data-icon", ic.id);
        b.innerHTML = '<span class="big-emoji">' + ic.emoji + "</span> " + ic.name;
        b.addEventListener("click", function () {
          if (selectedIcon === ic.id) {
            selectedIcon = null; b.classList.remove("sel"); return;
          }
          document.querySelectorAll("[data-icon]").forEach(function (x) { x.classList.remove("sel"); });
          selectedIcon = ic.id; b.classList.add("sel");
          if (S) S.pop();
          $("asm-status").textContent = "Now tap a picture spot on the sign — left or right!";
        });
        tray.appendChild(b);
      });
    })();

    /* ---------- broken-letter assembly ---------- */
    var stage = "assemble"; // assemble → chase → crane → lifting → ready-to-place → placing → installed
    var letters = [], built = [], cur = 0, pool = [], quadFilled = [false, false, false, false], placedInLetter = 0, selectedPiece = null;
    function piecesFor(li, ch) {
      var out = [];
      for (var q = 0; q < 4; q++) out.push({ li: li, q: q, ch: ch, decoy: false, used: false });
      return out;
    }
    /* One single rendering of a letter, shared by the frame guide
       (q = -1: the whole letter) and by every tray/placed piece
       (q = 0..3: one quadrant of the same letter). The letter is
       drawn once on a 100x100 box; each piece's viewBox IS its
       quadrant (e.g. "50 0 50 50"), so the quadrant's content fills
       the piece at any tile size, and the four pieces side by side
       in the frame reconstruct exactly the guide letter.
       This replaces two broken attempts: (1) the original fixed-
       pixel glyph (a 120px box with -60px offsets and a 92px font),
       which only lined up on a tile whose visible area was exactly
       60px — with border-box sizing the tray tile shows 52px and a
       placed frame cell ~47px, so every fragment came out a wrong-
       scale, off-center crop; and (2) a clipPath version, which
       clipped correctly but left each fragment sitting in its own
       corner of the tile at half size instead of filling the piece
       (Bill's "still not constructing the letter correct", Dec 29). */
    var QUAD_XY = [[0, 0], [50, 0], [0, 50], [50, 50]];
    function letterSVG(ch, q) {
      var f = signFont(state.font);
      var vb = q >= 0 ? (QUAD_XY[q][0] + " " + QUAD_XY[q][1] + " 50 50") : "0 0 100 100";
      return '<svg class="glyph-svg" viewBox="' + vb + '" aria-hidden="true" focusable="false">' +
        '<text x="50" y="79" text-anchor="middle" font-size="80" style="font-family:' + f.stack + ";font-weight:" + f.weight + '" fill="' + state.letterColor + '">' + ch + "</text></svg>";
    }
    function buildAssembly() {
      ensureContrast(); /* backstop: letters can never hide */
      stage = "assemble"; selectedPiece = null;
      letters = asmWord().split("");
      built = letters.map(function () { return false; });
      var board = $("asm-board");
      board.className = "asm-board face-" + state.pattern;
      board.style.background = (state.pattern === "rainbow" || state.pattern === "sunset" || state.pattern === "night") ? "" : state.signColor;
      board.style.boxShadow = "";
      var slotsEl = $("asm-slots");
      slotsEl.className = "asm-slots" + (letters.length >= 7 ? " long" : "");
      slotsEl.innerHTML = "";
      var f = signFont(state.font);
      letters.forEach(function (ch, i) {
        var s = document.createElement("div");
        s.className = "asm-slot";
        s.setAttribute("data-idx", i);
        s.setAttribute("data-letter", ch);
        s.setAttribute("aria-label", "Letter spot " + (i + 1));
        s.style.fontFamily = f.stack;
        s.style.fontWeight = f.weight;
        slotsEl.appendChild(s);
      });
      $("crane-area").classList.add("hidden");
      setupLetter(0, true);
    }
    function setupLetter(i, first) {
      cur = i; placedInLetter = 0; quadFilled = [false, false, false, false]; selectedPiece = null;
      var ch = letters[i], f = signFont(state.font);
      /* frame with letter guide (guide strength = level) */
      var frame = $("piece-frame");
      frame.className = "piece-frame guide-" + state.level;
      frame.style.background = state.signColor;
      frame.innerHTML = "";
      var guide = document.createElement("div");
      guide.className = "piece-guide";
      guide.innerHTML = letterSVG(ch, -1);
      frame.appendChild(guide);
      var quads = document.createElement("div");
      quads.className = "piece-quads";
      [0, 1, 2, 3].forEach(function (q) {
        var qEl = document.createElement("div");
        qEl.className = "quad";
        qEl.setAttribute("data-q", q);
        qEl.setAttribute("role", "button");
        qEl.setAttribute("aria-label", "Letter piece spot " + (q + 1));
        qEl.addEventListener("click", function () { tapQuad(qEl); });
        quads.appendChild(qEl);
      });
      frame.appendChild(quads);
      /* tray pool by level */
      if (first) pool = [];
      if (state.level === 2) {
        if (first) { pool = piecesFor(0, letters[0]); if (letters.length > 1) pool = pool.concat(piecesFor(1, letters[1])); }
      } else if (state.level === 3) {
        pool = piecesFor(i, ch);
        var notInWord = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").filter(function (L) { return letters.indexOf(L) < 0; });
        for (var d = 0; d < 2; d++) {
          pool.push({ li: -1, q: Math.floor(Math.random() * 4), ch: pickOf(notInWord), decoy: true, used: false });
        }
      } else {
        pool = piecesFor(i, ch);
      }
      renderTray();
      $("piece-label").textContent = "🧩 Letter " + (i + 1) + " of " + letters.length + " — build the letter " + ch + "!";
      $("asm-status").textContent = state.mode === "mystery"
        ? "Mystery letter " + (i + 1) + "! Piece it together to reveal it!"
        : "Tap a piece of the letter " + ch + ", then tap where it goes in the frame!";
    }
    function renderTray() {
      var tray = $("asm-tray");
      tray.innerHTML = "";
      var f = signFont(state.font);
      var unused = pool.filter(function (p) { return !p.used; });
      shuffle(unused).forEach(function (p) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "piece";
        b.style.background = state.signColor;
        b.setAttribute("data-q", p.q);
        b.setAttribute("aria-label", "Letter piece");
        b.innerHTML = letterSVG(p.ch, p.q);
        b._piece = p;
        b.addEventListener("click", function () { tapPiece(b); });
        tray.appendChild(b);
      });
      /* Self-check: the tray must never come up empty while pieces
         remain — if anything above went sideways, rebuild it once. */
      if (tray.children.length === 0 && unused.length > 0) {
        unused.forEach(function (p) {
          var b = document.createElement("button");
          b.type = "button"; b.className = "piece";
          b.style.background = state.signColor;
          b.setAttribute("data-q", p.q);
          b.setAttribute("aria-label", "Letter piece");
          b.innerHTML = letterSVG(p.ch, p.q);
          b._piece = p;
          b.addEventListener("click", function () { tapPiece(b); });
          tray.appendChild(b);
        });
      }
    }
    function tapPiece(b) {
      if (stage !== "assemble" || b._piece.used) return;
      if (selectedPiece === b) { b.classList.remove("sel"); selectedPiece = null; return; }
      if (selectedPiece) selectedPiece.classList.remove("sel");
      selectedPiece = b; b.classList.add("sel");
      if (S) S.pop();
    }
    function tapQuad(qEl) {
      if (stage !== "assemble") return;
      var q = +qEl.getAttribute("data-q");
      if (quadFilled[q]) return;
      if (!selectedPiece) {
        $("asm-status").textContent = "Pick a letter piece from the tray first — you can do it!";
        if (S) S.tryAgain();
        return;
      }
      var p = selectedPiece._piece;
      if (!p.decoy && p.li === cur && p.q === q) {
        p.used = true; quadFilled[q] = true; placedInLetter++;
        var placed = document.createElement("div");
        placed.className = "piece placed";
        placed.innerHTML = selectedPiece.innerHTML;
        qEl.appendChild(placed);
        selectedPiece.remove();
        selectedPiece = null;
        if (S) S.pop();
        if (placedInLetter >= 4) letterDone();
        else $("asm-status").textContent = "Yes! " + (4 - placedInLetter) + (4 - placedInLetter === 1 ? " piece" : " pieces") + " to finish this letter!";
      } else {
        var t = selectedPiece;
        qEl.classList.add("wobble"); t.classList.add("wobble");
        setTimeout(function () { qEl.classList.remove("wobble"); t.classList.remove("wobble"); }, 480);
        t.classList.remove("sel"); selectedPiece = null;
        if (S) S.tryAgain();
        $("asm-status").textContent = p.decoy
          ? "Sneaky! That piece is from a different letter — it doesn't belong here!"
          : "Good try! That piece goes in a different corner of the frame.";
      }
    }
    function letterDone() {
      var slot = $("asm-slots").children[cur];
      built[cur] = true;
      if (slot) {
        slot.classList.add("filled");
        slot.textContent = letters[cur];
        slot.style.color = state.letterColor;
        slot.style.fontFamily = signFont(state.font).stack;
      }
      if (S) S.ding();
      render(); /* mystery letters reveal as they are built */
      if (state.level === 2 && cur + 2 < letters.length) {
        pool = pool.concat(piecesFor(cur + 2, letters[cur + 2]));
      }
      if (cur + 1 >= letters.length) { startChase(); return; }
      $("asm-status").textContent = "You built the letter " + letters[cur] + "! 🎉";
      setTimeout(function () { setupLetter(cur + 1, false); }, 650);
    }
    /* The sign reads itself: letters light up left → right, one by one. */
    function startChase() {
      stage = "chase";
      if (state.mode === "mystery" && mystery) mystery.revealed = true;
      render();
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
        var board = $("asm-board");
        if (state.finish === "neon") board.style.boxShadow = "0 0 18px 6px " + state.letterColor + ", 0 0 44px 16px " + state.signColor;
        else if (state.finish === "shadow") board.style.boxShadow = "12px 14px 0 rgba(20,26,40,.35), 0 0 30px 8px " + state.signColor;
        else board.style.boxShadow = "0 0 36px 10px " + state.signColor;
        if (state.finish === "sparkle") burstOn(board);
        if (S) S.cheer();
        FX.confetti();
        $("asm-status").textContent = state.mode === "mystery" && mystery
          ? "It was " + asmWord() + "! You solved the Mystery Sign! 🕵️🎉"
          : "You spelled " + asmWord() + "! Your sign is shining! 🎉";
        stage = "crane";
        showCrane();
      }, 260 * slots.length + 400);
    }
    function burstOn(host) {
      var marks = ["✨", "⭐", "✨", "⭐", "✨", "⭐"];
      marks.forEach(function (m, i) {
        var sp = document.createElement("span");
        sp.className = "sparkle";
        sp.textContent = m;
        sp.style.left = (6 + i * 17) + "%";
        sp.style.top = (i % 2 ? "58%" : "-14px");
        host.appendChild(sp);
        setTimeout(function () { sp.remove(); }, 900);
      });
    }

    /* ---------- crane install finale ---------- */
    function showCrane() {
      var sign = $("crane-sign");
      sign.innerHTML = '<svg viewBox="0 0 340 110" class="crane-sign-svg" aria-label="Your finished sign">' + signInner({
        shape: state.shape, signColor: state.signColor, letterColor: state.letterColor,
        font: state.font, pattern: state.pattern, border: state.border, finish: state.finish,
        icons: state.icons, word: asmWord()
      }, "cr-") + "</svg>";
      sign.className = "crane-sign fin-" + state.finish;
      $("crane-scene").className = "crane-scene mount-" + state.mount;
      $("crane-area").classList.remove("hidden");
      var or = $("order-result"); if (or) or.classList.add("hidden");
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
    function scoreOrder() {
      if (state.mode !== "order" || !order) return null;
      var wordOk = asmWord() === order.word;
      var colorOk = !order.color || state.signColor === order.color;
      var iconOk = !order.icon || state.icons.indexOf(order.icon) >= 0;
      var fontOk = !order.font || state.font === order.font;
      var borderOk = !order.border || state.border === order.border;
      /* Featured (Sign Bank) orders may also ask for a letter color,
         a shape, a background or a finish — checked only when the
         card asks for them; generated orders never set these. */
      var letterOk = !order.letterColor || state.letterColor === order.letterColor;
      var shapeOk = !order.shape || state.shape === order.shape;
      var patternOk = !order.pattern || state.pattern === order.pattern;
      var finishOk = !order.finish || state.finish === order.finish;
      if (wordOk && colorOk && iconOk && fontOk && borderOk && letterOk && shapeOk && patternOk && finishOk) return 3;
      return wordOk ? 2 : 1;
    }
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
        sign.animate([
          { transform: "rotate(1.6deg)" }, { transform: "rotate(-1.2deg)" },
          { transform: "rotate(0.6deg)" }, { transform: "rotate(0deg)" }
        ], { duration: 550, easing: "ease-out" });
        burstOn($("crane-swing"));
        if (state.finish === "sparkle") setTimeout(function () { burstOn($("crane-swing")); }, 500);
        if (S) S.cheer();
        FX.confetti();
        stage = "installed";
        $("again-btn").classList.remove("hidden");
        /* stars + progression */
        var stars = scoreOrder();
        if (stars === null) stars = state.mode === "mystery" ? 2 : 1;
        prog.signs++; prog.stars += stars;
        prog.levels[state.level] = (prog.levels[state.level] || 0) + 1;
        saveProg(); renderProg();
        if (state.mode === "order" && order) {
          var or = $("order-result");
          or.classList.remove("hidden");
          $("order-stars").textContent = "⭐".repeat(stars) + "☆".repeat(3 - stars);
          $("order-verdict").textContent = stars === 3
            ? "PERFECT! You built the order exactly — the customer is thrilled! 🎉"
            : "The customer loves it! Next time let's match the order! 👍";
          $("crane-status").textContent = "Order delivered! You earned " + stars + (stars === 1 ? " star" : " stars") + "! 🌟";
        } else {
          $("crane-status").textContent = "You installed your sign! Now the whole street can see it! 🌟";
        }
        Badges.award("builder");
        if (prog.levels[state.level] === 3 && state.level < 3) {
          setTimeout(function () {
            FX.toast("Level Up! 🎉 You finished 3 signs at Level " + state.level + " — try Level " + (state.level + 1) + "!");
            var nx = document.querySelector('[data-level="' + (state.level + 1) + '"]');
            if (nx) { nx.classList.add("pulse"); setTimeout(function () { nx.classList.remove("pulse"); }, 2600); }
          }, 900);
        }
      }, 950);
    }
    $("place-btn").addEventListener("click", placeSign);
    $("mount-spot").addEventListener("click", placeSign);
    $("again-btn").addEventListener("click", function () {
      buildAssembly();
      var b = $("asm-board");
      if (b.scrollIntoView) b.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    var newOrderBtn = $("new-order-btn");
    if (newOrderBtn) newOrderBtn.addEventListener("click", function () {
      newOrder();
      buildAssembly();
      var c = $("order-card");
      if (c && c.scrollIntoView) c.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    /* ---------- levels & modes ---------- */
    /* (Dec 29, Bill: the quick-pick row + library were two pickers
       saying the same thing — "Don't understand this one. It should
       be combined." Step 7 is now ONE picker: the full library plus
       the type-your-own box. renderLevelWords is gone with the row.) */
    function setLevel(l) {
      state.level = l;
      document.querySelectorAll("[data-level]").forEach(function (x) {
        x.classList.toggle("sel", +x.getAttribute("data-level") === l);
      });
      if (state.mode === "order") newOrder();
      if (state.mode === "mystery") newMystery();
      buildAssembly();
      render();
    }
    function setMode(m) {
      state.mode = m;
      document.querySelectorAll("[data-mode]").forEach(function (x) {
        x.classList.toggle("sel", x.getAttribute("data-mode") === m);
      });
      $("order-card").classList.toggle("hidden", m !== "order");
      $("mystery-card").classList.toggle("hidden", m !== "mystery");
      if (m === "order") newOrder();
      if (m === "mystery") newMystery();
      buildAssembly();
      render();
    }
    /* ---------- Sign Bank Batch 1 — featured orders ----------
       Real roadside classics converted to kid builds (Sign Bank,
       Dec 29). Liza's card text is EXACTLY the bank's. Featured
       orders alternate with generated ones at their level, so they
       surface in regular play. Scoring checks only what the card
       actually asks for AND the game can build: B1-4's bird icon is
       a bank proposal (interim fallback balloon), so its icon is
       flavor, not a scored requirement; B1-5's vertical-stack
       layout is likewise a proposal and is not scored. */
    var FEATURED_ORDERS = [
      { level: 2, word: "SHOES", letterColor: "#FFC531", icon: "star", shape: "house",
        text: "☎️ Order from Liza: A shoe shop called! They want the word SHOES in sunny-yellow letters, a STAR picture — and my favorite part — the whole sign shaped like a little HOUSE!" },
      { level: 3, word: "MOTEL", font: "fancy", pattern: "night", finish: "neon",
        text: "☎️ Order from Liza: A motel on the old highway wants MOTEL in fancy swirly letters, glowing against the night sky — with a little bird flying over the top!" },
      { level: 3, word: "THEATER", font: "tall", border: "bulbs",
        text: "☎️ Order from Liza: The theater wants THEATER stacked tall — one letter under the next — with twinkly bulbs all the way around, like the old movie palaces!" },
      { level: 2, word: "TACOS", font: "blocky", icon: "sun",
        text: "☎️ Order from Liza: A taco shop wants TACOS in big blocky letters and a smiley sunshine — their board makes everybody grin, every single day!" }
    ];
    var featCount = {};
    function newOrder() {
      var fl = FEATURED_ORDERS.filter(function (f) { return f.level === state.level; });
      var n = featCount[state.level] || 0;
      featCount[state.level] = n + 1;
      if (fl.length && n % 2 === 0) {
        var f = fl[Math.floor(n / 2) % fl.length];
        order = { word: f.word, color: null, colorName: null, icon: f.icon || null, font: f.font || null, border: f.border || null,
          letterColor: f.letterColor || null, shape: f.shape || null, pattern: f.pattern || null, finish: f.finish || null, featured: true };
        $("order-text").textContent = f.text;
        return;
      }
      var band = wordsForLevel(state.level);
      var col = pickOf(SIGN_COLORS);
      order = { word: pickOf(band), color: col.hex, colorName: col.name, icon: null, font: null, border: null };
      var parts = ["A <b>" + col.name + "</b> sign that says <b>" + order.word + "</b>"];
      if (state.level >= 2) {
        var ic = pickOf(SIGN_ICONS);
        order.icon = ic.id;
        parts.push("with a <b>" + ic.name + "</b> picture on it");
      }
      if (state.level >= 3) {
        if (Math.random() < 0.5) {
          var fo = pickOf(SIGN_FONTS);
          order.font = fo.id;
          parts.push("in <b>" + fo.name + "</b> letters");
        } else {
          var bo = pickOf(SIGN_BORDERS.filter(function (b) { return b.id !== "none"; }));
          order.border = bo.id;
          parts.push("with a <b>" + bo.name + "</b> border");
        }
      }
      $("order-text").innerHTML = "📋 <b>Liza's order:</b> " + parts.join(" ") + "! Build it just like that, sign builder!";
    }
    var MYSTERY_CLUES = [
      ["BAKERY", "🧁"], ["PIZZA", "🍕"], ["BURGERS", "🍔"], ["ICECREAM", "🍦"], ["CAKE", "🎂"],
      ["APPLE", "🍎"], ["BANANA", "🍌"], ["CARROT", "🥕"], ["HONEY", "🍯"], ["BOOKS", "📚"],
      ["DOG", "🐶"], ["CAT", "🐱"], ["LION", "🦁"], ["TIGER", "🐯"], ["BEAR", "🐻"],
      ["HORSE", "🐴"], ["FROG", "🐸"], ["DUCK", "🦆"], ["OWL", "🦉"], ["BEE", "🐝"],
      ["WHALE", "🐳"], ["SHARK", "🦈"], ["TURTLE", "🐢"], ["RABBIT", "🐰"], ["PANDA", "🐼"],
      ["KOALA", "🐨"], ["PENGUIN", "🐧"], ["MONKEY", "🐵"], ["PIG", "🐷"], ["COW", "🐮"],
      ["SHEEP", "🐑"], ["CHICKEN", "🐔"], ["FISH", "🐟"], ["BIRD", "🐦"], ["BUTTERFLY", "🦋"],
      ["DRAGON", "🐉"], ["UNICORN", "🦄"], ["ROCKET", "🚀"], ["ROBOT", "🤖"], ["CARS", "🚗"],
      ["TRAIN", "🚂"], ["PLANE", "✈️"], ["BOATS", "⛵"], ["BUS", "🚌"], ["SUN", "☀️"],
      ["MOON", "🌙"], ["STAR", "⭐"], ["HEART", "💗"], ["GARDEN", "🌻"], ["TREE", "🌳"],
      ["HOUSE", "🏠"], ["CASTLE", "🏰"], ["CIRCUS", "🎪"], ["BEACH", "🏖️"], ["SNOWMAN", "⛄"],
      ["VOLCANO", "🌋"], ["RAINBOW", "🌈"], ["MUSIC", "🎵"], ["ART", "🎨"], ["MAGIC", "🪄"],
      /* Sign Bank Batch 1 (Dec 29) — roadside classics as sentence clues */
      ["WELCOME", "💎✨ I am shaped like a shiny jewel, and I say HELLO to a whole city of lights!"],
      ["DREAM", "🎬⭐ My letters stand on a hill and spell a word full of dreams and movie stars!"],
      ["WASH", "🐘🫧 I am a pink elephant who helps wash cars — and I never forget a bubble!"],
      ["MOTORS", "🛣️🚗 I am a shield on America's most famous road-trip road!"]
    ];
    function newMystery() {
      var band = wordsForLevel(state.level);
      var options = MYSTERY_CLUES.filter(function (c) { return band.indexOf(c[0]) >= 0; });
      if (!options.length) options = MYSTERY_CLUES;
      var c = pickOf(options);
      mystery = { word: c[0], clue: c[1], revealed: false };
      state.word = c[0];
      var clueEl = $("mystery-clue");
      clueEl.textContent = c[1];
      /* Sentence clues (Sign Bank) get reading-size type, not the
         giant emoji size. */
      clueEl.classList.toggle("long", c[1].length > 4);
    }
    /* The chosen word must LOOK chosen: highlight its chip in the
       one combined picker, the same .sel every other picker on the
       page uses. */
    function markWordChips() {
      document.querySelectorAll("#word-picker [data-word]").forEach(function (b) {
        b.classList.toggle("sel", b.getAttribute("data-word") === state.word);
      });
    }
    function pickWord(w) {
      state.word = w;
      $("word-input").value = "";
      if (state.mode === "mystery") setMode("free");
      render(); buildAssembly();
      /* A tap must DO something the player can see from step 7: the
         chip lights up, a toast names the word, and the page glides
         down to the letter assembly it just built — the frame AND
         the pieces tray under it, so the pieces are on screen, not
         a scroll-hunt away. (Dec 29 bugs: the tap rebuilt the
         off-screen assembly with zero on-screen feedback, so the
         game looked dead; then the tray sat below the fold.) */
      markWordChips();
      if (FX) FX.toast("🧩 Building " + w + "! Piece the letters together!");
      var frame = $("piece-frame");
      if (frame && frame.scrollIntoView) {
        setTimeout(function () { frame.scrollIntoView({ behavior: "smooth", block: "center" }); }, 80);
      }
    }

    /* ---------- pickers (any design change starts a fresh sign) ---------- */
    function bindChips(attr, fn) {
      document.querySelectorAll("[" + attr + "]").forEach(function (b) {
        b.addEventListener("click", function () {
          document.querySelectorAll("[" + attr + "]").forEach(function (x) { x.classList.remove("sel"); });
          b.classList.add("sel");
          fn(b.getAttribute(attr), b);
          if (S) S.pop();
        });
      });
    }
    /* ---------- contrast guard (Dec 29 pieces bug) ----------
       Bill's phone test: sign color AND letter color both ended up
       midnight, so the guide letter and every letter piece painted
       midnight-on-midnight — present, tappable, and INVISIBLE. The
       game looked like it had no pieces at all. Rule from now on:
       letters may never match the sign they sit on (and midnight
       letters may never sit on the night-sky background). If a pick
       would hide the letters, the letters switch to a color that
       shows, the swatch row re-syncs, and the player is told why. */
    function lettersHidden() {
      if (state.letterColor === state.signColor) return true;
      if (state.pattern === "night" && state.letterColor === "#22304A") return true;
      return false;
    }
    function ensureContrast() {
      if (!lettersHidden()) return false;
      state.letterColor = state.signColor === "#FFFFFF" ? "#22304A" : "#FFFFFF";
      document.querySelectorAll("[data-letter-color]").forEach(function (x) {
        x.classList.toggle("sel", x.getAttribute("data-letter-color") === state.letterColor);
      });
      return true;
    }
    function announceContrast() {
      $("asm-status").textContent = "👀 Sneaky colors! Letters the same color as the sign disappear — we switched your letter color so you can see them!";
    }
    bindChips("data-shape", function (v) { state.shape = v; render(); buildAssembly(); });
    bindChips("data-sign-color", function (v) { state.signColor = v; var fixed = ensureContrast(); render(); buildAssembly(); if (fixed) announceContrast(); });
    bindChips("data-letter-color", function (v) { state.letterColor = v; var fixed = ensureContrast(); render(); buildAssembly(); if (fixed) announceContrast(); });
    bindChips("data-font", function (v) { state.font = v; render(); buildAssembly(); });
    bindChips("data-border", function (v) { state.border = v; render(); buildAssembly(); });
    bindChips("data-pattern", function (v) { state.pattern = v; var fixed = ensureContrast(); render(); buildAssembly(); if (fixed) announceContrast(); });
    bindChips("data-finish", function (v) { state.finish = v; render(); buildAssembly(); });
    bindChips("data-mount", function (v) {
      state.mount = v;
      $("crane-scene").className = "crane-scene mount-" + v;
    });
    document.querySelectorAll("[data-word]").forEach(function (b) {
      b.addEventListener("click", function () { pickWord(b.getAttribute("data-word")); if (S) S.ding(); });
    });
    document.querySelectorAll("[data-level]").forEach(function (b) {
      b.addEventListener("click", function () { setLevel(+b.getAttribute("data-level")); if (S) S.pop(); });
    });
    document.querySelectorAll("[data-mode]").forEach(function (b) {
      b.addEventListener("click", function () { setMode(b.getAttribute("data-mode")); if (S) S.ding(); });
    });
    /* Custom words pass the kid-safe filter on EVERY keystroke: the
       moment the typed word is a curse word it is stopped — cleared
       from the box, never applied to the sign, never assembled —
       and the sign goes back to the word from before typing. */
    var wordBeforeTyping = state.word;
    $("word-input").addEventListener("focus", function () { wordBeforeTyping = state.word; });
    $("word-input").addEventListener("input", function (e) {
      /* Check the RAW text first — leetspeak hides in the digits and
         symbols, so the filter must see them before they are
         stripped away. */
      var raw = e.target.value.toUpperCase().slice(0, 12);
      var typed = raw.replace(/[^A-Z]/g, "").slice(0, 10);
      if (!isCleanWord(raw)) {
        e.target.value = "";
        state.word = wordBeforeTyping;
        if (state.mode === "mystery") setMode("free");
        render(); buildAssembly(); markWordChips();
        $("asm-status").textContent = "🚫 " + NOT_A_P1_WORD;
        if (FX) FX.toast("🚫 " + NOT_A_P1_WORD);
        if (S) S.tryAgain();
        return;
      }
      state.word = typed || "OPEN";
      if (state.mode === "mystery") setMode("free");
      render(); buildAssembly();
      markWordChips();
    });
    renderProg();
    render();
    buildAssembly();
  })();

  /* ================= WRAP IT! =================
     Pick from 8 vehicles, paint it (solid or two-tone), stick
     pictures on its PANELS — and design your OWN signs with the
     sign maker, print them out, and wrap with those! Placed pieces
     can be selected, nudged and flipped Big/Small. Take It for a
     Spin adds a card to the My Wraps strip (session only).
     Wrap Star badge on the first drive-off. */
  (function initWrap() {
    var svg = $("wrap-svg"); if (!svg) return;
    renderWordChips($("wrap-word-picker"), "data-wword");
    renderFontChips($("maker-font-picker"), "data-mfont");
    var NS = "http://www.w3.org/2000/svg";
    var state = {
      vehicle: "car", paint: "#E63329", paint2: "#FFFFFF", paintMode: "solid",
      word: "OPEN", sticker: null, driving: false, printing: false,
      maker: { signColor: "#2D9CDB", letterColor: "#FFFFFF", font: "chunky", shape: "rect", icon: null }
    };
    var printedSigns = [], selectedPiece = null, wrapCount = 0;
    var VEHICLE_NAMES = { car: "Car", pickup: "Pickup Truck", van: "Work Van", box: "Box Truck", suv: "SUV", sport: "Sports Car", bus: "Bus", icecream: "Ice Cream Truck" };
    /* Body panels per vehicle (viewBox coords) — pieces only stick here. */
    var PANELS = {
      car: [{ id: "roof", label: "Roof", r: [180, 196, 200, 44] }, { id: "hood", label: "Hood", r: [392, 232, 146, 58] }, { id: "door", label: "Door", r: [178, 240, 152, 66] }, { id: "back", label: "Back", r: [440, 244, 96, 60] }, { id: "front", label: "Front", r: [66, 248, 104, 56] }],
      pickup: [{ id: "bed", label: "Truck Bed", r: [58, 240, 190, 64] }, { id: "door", label: "Door", r: [252, 238, 112, 66] }, { id: "hood", label: "Hood", r: [364, 256, 100, 46] }],
      van: [{ id: "side", label: "Big Side", r: [88, 180, 252, 122] }, { id: "door", label: "Cab Door", r: [348, 186, 92, 114] }, { id: "front", label: "Front", r: [450, 198, 68, 90] }],
      box: [{ id: "boxside", label: "Box Side", r: [60, 144, 324, 158] }, { id: "cab", label: "Cab", r: [392, 232, 110, 74] }],
      suv: [{ id: "roof", label: "Roof", r: [150, 190, 250, 36] }, { id: "side", label: "Side", r: [84, 224, 290, 82] }, { id: "door", label: "Door", r: [216, 214, 128, 90] }, { id: "hood", label: "Hood", r: [416, 238, 128, 58] }, { id: "tail", label: "Tailgate", r: [492, 222, 56, 82] }],
      sport: [{ id: "roof", label: "Roof", r: [212, 230, 156, 28] }, { id: "hood", label: "Hood", r: [356, 246, 168, 48] }, { id: "door", label: "Door", r: [168, 250, 152, 58] }, { id: "side", label: "Side", r: [66, 260, 98, 46] }],
      bus: [{ id: "side", label: "Big Side", r: [70, 176, 322, 118] }, { id: "door", label: "Door", r: [412, 196, 58, 114] }, { id: "front", label: "Front", r: [478, 180, 100, 114] }, { id: "roof", label: "Roof Sign Spot", r: [110, 148, 240, 26] }],
      icecream: [{ id: "side", label: "Serving Side", r: [84, 188, 252, 112] }, { id: "cab", label: "Cab", r: [428, 202, 86, 94] }, { id: "roof", label: "Roof", r: [118, 158, 210, 28] }, { id: "back", label: "Back", r: [340, 196, 80, 100] }]
    };
    function panelAt(x, y) {
      var list = PANELS[state.vehicle] || [];
      for (var i = 0; i < list.length; i++) {
        var r = list[i].r;
        if (x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]) return list[i];
      }
      return null;
    }
    function stickerSVG(type) {
      if (type === "star") return '<path d="M0-30 L8-10 L29-9 L13 4 L18 25 L0 13 L-18 25 L-13 4 L-29-9 L-8-10 Z" fill="#FFC531" stroke="#22304A" stroke-width="3" stroke-linejoin="round"/>';
      if (type === "heart") return '<path d="M0 26 C -34 4 -30 -24 -12 -24 C -4 -24 0 -18 0 -12 C 0 -18 4 -24 12 -24 C 30 -24 34 4 0 26 Z" fill="#F06595" stroke="#22304A" stroke-width="3" stroke-linejoin="round"/>';
      if (type === "bolt") return '<path d="M8-30 L-16 6 L-4 6 L-10 30 L18-8 L5-8 Z" fill="#FFC531" stroke="#22304A" stroke-width="3" stroke-linejoin="round"/>';
      if (type === "stripes") return '<g transform="rotate(-16)"><rect x="-52" y="-21" width="104" height="11" rx="5" fill="#E63329"/><rect x="-52" y="-5" width="104" height="11" rx="5" fill="#FFFFFF" stroke="#22304A" stroke-width="2"/><rect x="-52" y="11" width="104" height="11" rx="5" fill="#2D9CDB"/></g>';
      if (type === "flames") return '<path d="M-40 22 Q-44 -2 -28 -14 Q-30 2 -22 6 Q-24 -16 -8 -26 Q-6 -12 2 -8 Q4 -22 14 -28 Q16 -10 26 -2 Q36 6 32 22 Q16 30 0 30 Q-24 30 -40 22 Z" fill="#FF8A3D" stroke="#22304A" stroke-width="3" stroke-linejoin="round"/><path d="M-18 24 Q-20 6 -8 0 Q-6 8 0 10 Q2 0 10 -4 Q18 6 14 24 Q0 28 -18 24 Z" fill="#FFC531"/>';
      if (type === "logo") return '<image href="assets/logo.png" x="-42" y="-42" width="84" height="84"/>';
      if (type.indexOf("pic-") === 0) {
        var ic = signIcon(type.slice(4));
        return ic ? '<g transform="scale(0.62)">' + ic.svg + "</g>" : "";
      }
      /* word sign — uses the sign maker's letter style */
      var f = signFont(state.maker.font);
      var w = state.word.replace(/[<>&"]/g, "") || "OPEN";
      var tw = Math.max(96, w.length * 23 + 34);
      return '<rect x="' + (-tw / 2) + '" y="-27" width="' + tw + '" height="54" rx="11" fill="#FFFFFF" stroke="#22304A" stroke-width="5"/>' +
        '<text y="2" text-anchor="middle" dominant-baseline="central" font-family="' + f.stack + '" font-weight="' + f.weight + '" font-size="27" fill="#22304A" letter-spacing="1">' + w + "</text>";
    }
    function applyTransform(el) {
      var base = el._kind === "sign" ? 0.5 : 1;
      var sc = base * (el._big ? 1.55 : 1);
      el.setAttribute("transform", "translate(" + Math.round(el._x) + "," + Math.round(el._y) + ") rotate(" + (el._rot || 0) + ") scale(" + sc + ")");
    }
    function placePiece(x, y, panel) {
      var g = document.createElementNS(NS, "g");
      var kind = state.sticker;
      g.setAttribute("class", "placed-sticker");
      if (kind.indexOf("sign:") === 0) {
        var idx = +kind.slice(5), cfg = printedSigns[idx];
        g.setAttribute("data-sticker", "sign");
        g.setAttribute("data-word", cfg.word);
        g.innerHTML = '<g transform="translate(-170,-55)">' + signInner(cfg, "wp" + idx + "-") + "</g>";
        g._kind = "sign";
      } else {
        g.setAttribute("data-sticker", kind);
        g.innerHTML = stickerSVG(kind);
        g._kind = "sticker";
      }
      g._x = x; g._y = y; g._rot = Math.floor(Math.random() * 9) - 4; g._big = false; g._panel = panel;
      applyTransform(g);
      $("wrap-layer").appendChild(g);
      return g;
    }
    function findSticker(node) {
      while (node && node !== svg) {
        if (node.classList && node.classList.contains("placed-sticker")) return node;
        node = node.parentNode;
      }
      return null;
    }
    function selectPiece(g) {
      if (selectedPiece) selectedPiece.classList.remove("piece-sel");
      selectedPiece = g;
      var ctl = $("piece-controls");
      if (g) {
        g.classList.add("piece-sel");
        if (ctl) ctl.classList.remove("hidden");
        var pl = $("piece-label");
        if (pl) pl.textContent = "Your piece is on the " + (g._panel ? g._panel.label : "vehicle") + " — nudge it, size it, or pop it off!";
        $("wrap-status").textContent = "Piece picked! Use the arrows to nudge it into just the right spot!";
      } else {
        if (ctl) ctl.classList.add("hidden");
      }
    }
    function clampToPanel(g) {
      if (!g._panel) return;
      var r = g._panel.r, m = 8;
      g._x = Math.max(r[0] + m, Math.min(r[0] + r[2] - m, g._x));
      g._y = Math.max(r[1] + m, Math.min(r[1] + r[3] - m, g._y));
    }
    /* ---------- vehicle + paint ---------- */
    document.querySelectorAll("[data-vehicle]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-vehicle]").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        state.vehicle = b.getAttribute("data-vehicle");
        Object.keys(VEHICLE_NAMES).forEach(function (k) {
          var v = $("veh-" + k);
          if (v) v.style.display = (k === state.vehicle) ? "" : "none";
        });
        selectPiece(null);
        if (S) S.pop();
      });
    });
    function applyPaint() {
      svg.querySelectorAll(".veh-body").forEach(function (p) { p.setAttribute("fill", state.paint); });
      svg.querySelectorAll(".veh-body2").forEach(function (p) {
        p.setAttribute("fill", state.paintMode === "two" ? state.paint2 : state.paint);
      });
    }
    document.querySelectorAll("[data-paint]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-paint]").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel"); state.paint = b.getAttribute("data-paint");
        applyPaint(); if (S) S.pop();
      });
    });
    document.querySelectorAll("[data-paint2]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-paint2]").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel"); state.paint2 = b.getAttribute("data-paint2");
        applyPaint(); if (S) S.pop();
      });
    });
    document.querySelectorAll("[data-paintmode]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-paintmode]").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        state.paintMode = b.getAttribute("data-paintmode");
        var row = $("paint2-row");
        if (row) row.classList.toggle("hidden", state.paintMode !== "two");
        applyPaint(); if (S) S.pop();
      });
    });
    /* ---------- sticker tray + word ---------- */
    document.querySelectorAll("[data-sticker]").forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-sticker");
        if (state.sticker === t) {
          state.sticker = null; b.classList.remove("sel");
          $("wrap-status").textContent = "Tap a sticker to pick it up, then tap the vehicle to stick it on!";
          return;
        }
        clearHand();
        state.sticker = t; b.classList.add("sel");
        selectPiece(null);
        if (S) S.pop();
        $("wrap-status").textContent = "Now tap a panel on the vehicle where it should go!";
      });
    });
    function clearHand() {
      state.sticker = null;
      document.querySelectorAll("[data-sticker]").forEach(function (x) { x.classList.remove("sel"); });
      document.querySelectorAll(".printed-chip").forEach(function (x) { x.classList.remove("sel"); });
    }
    document.querySelectorAll("[data-wword]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.word = b.getAttribute("data-wword");
        $("wrap-word-input").value = "";
        if (S) S.ding();
        $("wrap-status").textContent = "Your word is " + state.word + "! Use it on the Word Sign sticker — or print your own sign below!";
      });
    });
    /* Same kid-safe filter as Build-a-Sign: a curse word is stopped
       the moment it is typed — cleared, never applied, never printed. */
    var wrapWordBeforeTyping = state.word;
    $("wrap-word-input").addEventListener("focus", function () { wrapWordBeforeTyping = state.word; });
    $("wrap-word-input").addEventListener("input", function (e) {
      var raw = e.target.value.toUpperCase().slice(0, 10);
      var typed = raw.replace(/[<>&"]/g, "").slice(0, 8);
      if (!isCleanWord(raw)) {
        e.target.value = "";
        state.word = wrapWordBeforeTyping;
        $("wrap-status").textContent = "🚫 " + NOT_A_P1_WORD;
        if (S) S.tryAgain();
        return;
      }
      state.word = typed || "OPEN";
    });
    /* ---------- sign maker ---------- */
    function makerCfg() {
      return {
        shape: state.maker.shape, signColor: state.maker.signColor, letterColor: state.maker.letterColor,
        font: state.maker.font, pattern: "solid", border: "single", finish: "plain",
        icons: [state.maker.icon, null], word: state.word.replace(/[<>&"]/g, "") || "OPEN"
      };
    }
    function renderMakerPreview() {
      var pv = $("maker-preview");
      if (pv) pv.innerHTML = '<svg viewBox="0 0 340 110" style="width:100%;display:block;">' + signInner(makerCfg(), "mk-") + "</svg>";
    }
    function bindMaker(attr, fn) {
      document.querySelectorAll("[" + attr + "]").forEach(function (b) {
        b.addEventListener("click", function () {
          document.querySelectorAll("[" + attr + "]").forEach(function (x) { x.classList.remove("sel"); });
          b.classList.add("sel"); fn(b.getAttribute(attr));
          renderMakerPreview(); if (S) S.pop();
        });
      });
    }
    bindMaker("data-mcolor", function (v) { state.maker.signColor = v; });
    bindMaker("data-mlcolor", function (v) { state.maker.letterColor = v; });
    bindMaker("data-mfont", function (v) { state.maker.font = v; });
    bindMaker("data-mshape", function (v) { state.maker.shape = v; });
    bindMaker("data-micon", function (v) { state.maker.icon = v === "none" ? null : v; });
    document.querySelectorAll("[data-wword]").forEach(function () {});
    var printBtn = $("print-sign-btn");
    if (printBtn) printBtn.addEventListener("click", function () {
      if (state.printing) return;
      state.printing = true;
      var stage = $("maker-stage"); if (stage) stage.classList.remove("hidden");
      var paper = $("maker-paper");
      renderMakerPreview();
      if (S) { S.tone(220, 0, 0.5, "sawtooth", 0.05); S.tone(180, 0.5, 0.5, "sawtooth", 0.05); S.tone(240, 1.0, 0.5, "sawtooth", 0.05); }
      if (paper) {
        paper.style.transition = "none"; paper.style.height = "0px";
        void paper.offsetWidth;
        paper.style.transition = "height 1.7s ease-in-out"; paper.style.height = "92px";
      }
      $("wrap-status").textContent = "Printing your sign… whirr, buzz, print!";
      setTimeout(function () {
        state.printing = false;
        var cfg = makerCfg();
        printedSigns.push(cfg);
        var idx = printedSigns.length - 1;
        var tray = $("printed-tray");
        if (tray) {
          var chip = document.createElement("button");
          chip.type = "button"; chip.className = "printed-chip";
          chip.innerHTML = '<svg viewBox="0 0 340 110">' + signInner(cfg, "pt" + idx + "-") + "</svg><span>" + cfg.word + "</span>";
          chip.addEventListener("click", function () {
            if (state.sticker === "sign:" + idx) { clearHand(); return; }
            clearHand();
            state.sticker = "sign:" + idx; chip.classList.add("sel");
            selectPiece(null);
            if (S) S.pop();
            $("wrap-status").textContent = "Your printed sign is in your hand — tap a panel on the vehicle to stick it on!";
          });
          tray.appendChild(chip);
          chip.click();
        }
        if (S) S.ding();
        $("wrap-status").textContent = "Printed! Your " + cfg.word + " sign is ready — tap a panel on the vehicle to stick it on!";
      }, 1800);
    });
    /* ---------- piece controls ---------- */
    function nudge(dx, dy) {
      if (!selectedPiece) return;
      selectedPiece._x += dx; selectedPiece._y += dy;
      clampToPanel(selectedPiece);
      applyTransform(selectedPiece);
      if (S) S.pop();
    }
    var nb;
    if ((nb = $("nudge-l"))) nb.addEventListener("click", function () { nudge(-12, 0); });
    if ((nb = $("nudge-r"))) nb.addEventListener("click", function () { nudge(12, 0); });
    if ((nb = $("nudge-u"))) nb.addEventListener("click", function () { nudge(0, -12); });
    if ((nb = $("nudge-d"))) nb.addEventListener("click", function () { nudge(0, 12); });
    if ((nb = $("size-btn"))) nb.addEventListener("click", function () {
      if (!selectedPiece) return;
      selectedPiece._big = !selectedPiece._big;
      applyTransform(selectedPiece);
      nb.textContent = selectedPiece._big ? "🔍 Make it Small" : "🔍 Make it Big";
      if (S) S.pop();
    });
    if ((nb = $("pop-btn"))) nb.addEventListener("click", function () {
      if (!selectedPiece) return;
      selectedPiece.remove();
      selectPiece(null);
      if (S) S.pop();
      $("wrap-status").textContent = "Sticker popped off! Tap a sticker, then tap the vehicle to stick it on.";
    });
    /* ---------- vehicle canvas ---------- */
    svg.addEventListener("click", function (e) {
      if (state.driving) return;
      var rect = svg.getBoundingClientRect();
      var x = (e.clientX - rect.left) * 640 / rect.width;
      var y = (e.clientY - rect.top) * 400 / rect.height;
      if (state.sticker) {
        var panel = panelAt(x, y);
        if (!panel) {
          if (S) S.tryAgain();
          var sel = document.querySelector(".sticker-btn.sel") || document.querySelector(".printed-chip.sel");
          if (sel) { sel.classList.add("wobble"); setTimeout(function () { sel.classList.remove("wobble"); }, 480); }
          $("wrap-status").textContent = "Oops! Pieces only stick ON the vehicle — try a door, the hood, or the big side!";
          return;
        }
        var g = placePiece(x, y, panel);
        clampToPanel(g); applyTransform(g);
        if (S) S.pop();
        $("wrap-status").textContent = "Stuck on the " + panel.label + "! Add more, nudge it just right, or tap Take It for a Spin!";
      } else {
        selectPiece(findSticker(e.target));
      }
    });
    /* ---------- drive off + My Wraps ---------- */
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
          addWrapCard();
          Badges.award("wrap");
        }, 430);
      }, 3750);
    });
    function addWrapCard() {
      var strip = $("my-wraps-strip"); if (!strip) return;
      var wrapSec = $("my-wraps"); if (wrapSec) wrapSec.classList.remove("hidden");
      var pieces = $("wrap-layer").children.length;
      var signs = [];
      var kids = $("wrap-layer").children;
      for (var i = 0; i < kids.length; i++) {
        if (kids[i].getAttribute("data-sticker") === "sign") signs.push(kids[i].getAttribute("data-word"));
      }
      wrapCount++;
      var card = document.createElement("div");
      card.className = "mywrap-card";
      var VEHICLE_EMOJI = { car: "🚗", pickup: "🛻", van: "🚐", box: "🚚", suv: "🚙", sport: "🏎️", bus: "🚌", icecream: "🍦" };
      card.innerHTML = '<div class="mywrap-emoji">' + (VEHICLE_EMOJI[state.vehicle] || "🚗") + "</div>" +
        "<div><b>" + VEHICLE_NAMES[state.vehicle] + " #" + wrapCount + "</b><br>" +
        pieces + (pieces === 1 ? " piece" : " pieces") +
        (signs.length ? " · carrying a " + signs.join(" + ") + " sign" : "") + "</div>";
      strip.appendChild(card);
    }
    renderMakerPreview();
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
      /* Sign Bank Batch 1 (Dec 29) — B1-1 "The Giant Donut": the
         bakery's job is the rooftop donut sign, with the bank's
         exact Liza call-in and Rocco spot lines. */
      { name: "DONUTS", label: "bakery", icon: "🧁", wall: "#FFE3C2", roof: "#E8853D", color: "#F06595", letter: "#FFFFFF", badge: "🧁",
        call: "Ring-ring! Next job: the bakery wants a sign NOBODY can miss — a giant donut, right on the roof!", spots: [
        { k: "roof", stars: 3, line: "Way up high! Drivers can spot that donut from down the street!" },
        { k: "above", stars: 2, line: "Good spot! It looks extra tasty right over the door." },
        { k: "low", stars: 1, line: "Hmm — down low, the donut hides behind the parked cars. Want to try higher?" } ] },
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
      /* Sign Bank Batch 1 (Dec 29) — B1-2 "The Big Arrow": the ice
         cream shop's job is the big arrow sign, with the bank's
         exact Liza call-in and Rocco spot lines. */
      { name: "ICECREAM", label: "ice cream shop", icon: "🍦", wall: "#FFD9E8", roof: "#D6336C", color: "#E63329", letter: "#FFF3D6", badge: "☀️",
        call: "Ring-ring! Next job: the ice cream shop needs a sign that points everybody straight to the door!", spots: [
        { k: "roof", stars: 3, line: "Up on the pole, every car on the street can see it!" },
        { k: "above", stars: 2, line: "Good spot! The arrow shows everybody where to walk in." },
        { k: "low", stars: 1, line: "Down here the arrow points at the sidewalk. Want to lift it up?" } ] },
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
          (st.badge ? '<text x="' + (-sz.w / 2 + 17) + '" y="1" text-anchor="middle" dominant-baseline="central" font-size="19">' + st.badge + "</text>" : "") +
          '<text x="' + (st.badge ? 9 : 0) + '" y="1" text-anchor="middle" dominant-baseline="central" font-family="\'Baloo 2\',\'Comic Sans MS\',sans-serif" font-weight="800" font-size="' + sz.font + '" fill="' + (st.letter || "#FFFFFF") + '" letter-spacing="1">' + st.name + "</text>";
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
      $("liza-bubble").textContent = st.call ? "☎️ " + st.call : "☎️ Ring-ring! Next job: the " + st.label + " needs its sign!";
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
        (st.badge ? '<text x="17" y="21" text-anchor="middle" dominant-baseline="central" font-size="19">' + st.badge + "</text>" : "") +
        '<text x="' + (sz.w / 2 + (st.badge ? 9 : 0)) + '" y="21" text-anchor="middle" dominant-baseline="central" font-family="\'Baloo 2\',\'Comic Sans MS\',sans-serif" font-weight="800" font-size="' + sz.font + '" fill="' + (st.letter || "#FFFFFF") + '" letter-spacing="1">' + st.name + "</text>" +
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
      /* (Dec 29 fix: this called FX.sparkle, which does not exist —
         P1FX only has confetti + toast. The throw killed counts()
         and buttons() on EVERY placement: Rocco's line showed, but
         the counter never moved and the street could never finish.
         Best-spot placements get the real confetti instead.) */
      if (rec.stars === 3) FX.confetti();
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
    var WS_COUNTS = { 1: 6, 2: 8, 3: 10 };
    var wsLevel = 1;
    try { wsLevel = +localStorage.getItem("p1bunch_ws_level") || 1; } catch (e) {}
    if (!WS_COUNTS[wsLevel]) wsLevel = 1;
    var PER_ROUND = WS_COUNTS[wsLevel];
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
    document.querySelectorAll("[data-ws-level]").forEach(function (b) {
      b.classList.toggle("sel", +b.getAttribute("data-ws-level") === wsLevel);
      b.addEventListener("click", function () {
        wsLevel = +b.getAttribute("data-ws-level");
        PER_ROUND = WS_COUNTS[wsLevel];
        try { localStorage.setItem("p1bunch_ws_level", String(wsLevel)); } catch (e) {}
        document.querySelectorAll("[data-ws-level]").forEach(function (x) { x.classList.toggle("sel", x === b); });
        if (S) S.ding();
        build();
      });
    });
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
  /* ================= MAKE YOUR SIGN SUPERHERO =================
     Bill, Dec 29: kids answer tap-only questions (their strength,
     favorite dessert, favorite activity) and the sign shop builds
     them a superhero PERSON whose mission statement treats their
     strength as a real superpower. Bill, Dec 29 3:00 PM: step 1 also
     asks the hero's NAME (optional — typed, page memory only, run
     through the same isCleanWord guard as every typed word on the
     site) and Boy Hero / Girl Hero, which switches the hairstyle.
     Nothing is stored or sent — every pick lives in page memory
     only. Every statement closes with Bill's line: "Every kid is
     special and the world is waiting on you to do great things.
     Go be great!" */
  var HERO_CLOSING = "Every kid is special and the world is waiting on you to do great things. Go be great!";
  var HERO_STRENGTHS = [
    { id: "kindness", word: "Kindness", emoji: "💛", color: "#F06595", dark: "#C74B78", name: "Captain Kindness", emblem: "heart", templates: [
      "I am {name}! My superpower is kindness — I use it to help every friend feel included, because nobody should ever feel left out. {snack} {act}",
      "I am {name}! With my power of kindness, I turn regular days into better days — one kind word, one shared smile at a time. {snack} {act}",
      "I am {name}! My kindness power is always on: I notice when a friend feels small, and I know just how to help them feel big again. {snack} {act}"
    ] },
    { id: "courage", word: "Courage", emoji: "🦁", color: "#E63329", dark: "#B71F16", name: "Captain Courage", emblem: "bolt", templates: [
      "I am {name}! My superpower is being brave — I can do hard things even when my knees feel wobbly, and I help my friends feel brave too. {snack} {act}",
      "I am {name}! Being brave is my power: I speak up, I try new things, and I never let being scared make my choices for me. {snack} {act}",
      "I am {name}! My brave power reminds me that brave doesn't mean not scared — it means going anyway, and bringing a friend along. {snack} {act}"
    ] },
    { id: "calm", word: "Calm", emoji: "🌊", color: "#2D9CDB", dark: "#1B6FA8", name: "Super Calm", emblem: "wave", templates: [
      "I am {name}! My superpower is staying calm — when feelings get stormy, I breathe slow and steady, and my calm helps everybody around me settle too. {snack} {act}",
      "I am {name}! I carry calm like a superpower: four slow breaths, quiet shoulders, clear head — ready for anything. {snack} {act}",
      "I am {name}! My calm power keeps my heart slow and my mind clear, even when the day gets loud. A calm hero helps the whole crew think. {snack} {act}"
    ] },
    { id: "patience", word: "Patience", emoji: "🌱", color: "#12B5A5", dark: "#0B8577", name: "Captain Patience", emblem: "leaf", templates: [
      "I am {name}! My superpower is patience — I know good things grow one day at a time, and I can wait without giving up on them. {snack} {act}",
      "I am {name}! Patience is my power: I can wait my turn with a smile, and waiting never wastes my day. {snack} {act}",
      "I am {name}! With my patience power, I give things the time they need to grow — seeds, skills, and friendships too. {snack} {act}"
    ] },
    { id: "honesty", word: "Honesty", emoji: "☀️", color: "#FFC531", dark: "#D99E06", name: "Captain Honesty", emblem: "sun", templates: [
      "I am {name}! My superpower is telling the truth — my words are strong because they're real, and everybody knows they can trust me. {snack} {act}",
      "I am {name}! Honesty is my power: I tell the truth kindly, I own my mistakes out loud, and I fix what I can. {snack} {act}",
      "I am {name}! With my truth power, I keep my promises and say what I mean — that's how a hero earns trust. {snack} {act}"
    ] },
    { id: "helping", word: "Helping", emoji: "👐", color: "#37B24D", dark: "#258636", name: "The Great Helper", emblem: "star", templates: [
      "I am {name}! My superpower is helping — I see what needs doing and I jump in, because a hero's hands are always ready. {snack} {act}",
      "I am {name}! Helping is my power: big jobs, small jobs, somebody else's jobs — if it helps, I'm there. {snack} {act}",
      "I am {name}! My helping power makes loads lighter and days brighter — nobody has to carry the heavy stuff alone. {snack} {act}"
    ] },
    { id: "listening", word: "Listening", emoji: "👂", color: "#845EF7", dark: "#6741D9", name: "Super Listener", emblem: "ear", templates: [
      "I am {name}! My superpower is listening — I hear the words AND the feelings under them, so my friends know they truly matter. {snack} {act}",
      "I am {name}! Listening is my power: ears open, heart open, mouth quiet until it's my turn — that's how I learn what people really need. {snack} {act}",
      "I am {name}! With my listening power, I catch the quiet voices other heroes miss — every voice deserves to be heard. {snack} {act}"
    ] },
    { id: "grit", word: "Never Giving Up", emoji: "💪", color: "#FF8A3D", dark: "#D96C1E", name: "Captain Never-Give-Up", emblem: "mountain", templates: [
      "I am {name}! My superpower is never giving up — when something is hard, I try again, and again, until hard turns into done. {snack} {act}",
      "I am {name}! Never giving up is my power: falling down is just part of the trip, and I always, always get back up. {snack} {act}",
      "I am {name}! With my keep-going power, every mistake teaches me something and every try makes me stronger. {snack} {act}"
    ] }
  ];
  var HERO_DESSERTS = [
    { id: "cupcake", word: "Cupcake", emoji: "🧁", snack: "Cupcakes are my power snack — one bite and I'm charged up and ready to help!" },
    { id: "icecream", word: "Ice Cream", emoji: "🍦", snack: "Ice cream is my power snack — cool, sweet, and perfect after a heroic day!" },
    { id: "donut", word: "Donut", emoji: "🍩", snack: "Donuts are my power snack — round, happy, and full of hero fuel!" },
    { id: "cookies", word: "Cookies", emoji: "🍪", snack: "Cookies are my power snack — and I always save one to share with a friend!" },
    { id: "brownie", word: "Brownie", emoji: "🍫", snack: "Brownies are my power snack — a little square of pure power!" },
    { id: "fruitcup", word: "Fruit Cup", emoji: "🍓", snack: "Fruit cups are my power snack — fresh, bright, and full of growing power!" },
    { id: "pudding", word: "Pudding", emoji: "🍮", snack: "Pudding is my power snack — smooth, sweet, and ready in a flash!" },
    { id: "cakepop", word: "Cake Pop", emoji: "🍭", snack: "Cake pops are my power snack — a tiny treat with big hero energy!" }
  ];
  var HERO_ACTIVITIES = [
    { id: "building", word: "Building", emoji: "🔨", prop: "wrench", act: "When I build, I stack my strength into everything I make — and I build up my friends too!" },
    { id: "drawing", word: "Drawing", emoji: "🎨", prop: "brush", act: "When I draw, I color the world a little brighter for everybody in it!" },
    { id: "dancing", word: "Dancing", emoji: "💃", prop: "music", act: "When I dance, I spread joy everywhere I go — try not to smile, I dare you!" },
    { id: "reading", word: "Reading", emoji: "📚", prop: "book", act: "When I read, I collect new ideas and share the best ones with my friends!" },
    { id: "outside", word: "Playing Outside", emoji: "🌳", prop: "ball", act: "When I play outside, the whole playground gets happier — everybody's invited!" },
    { id: "singing", word: "Singing", emoji: "🎤", prop: "mic", act: "When I sing, my song lifts everybody up a little higher!" },
    { id: "helping", word: "Helping Friends", emoji: "🤝", prop: "heart", act: "When I help my friends, my power doubles — helping is how heroes multiply!" },
    { id: "sports", word: "Sports", emoji: "⚽", prop: "trophy", act: "When I play sports, I cheer for the whole team — win or lose, we rise together!" }
  ];
  function heroEmblem(kind, color) {
    switch (kind) {
      case "heart": return '<path d="M50 86C22 64 12 48 12 32 12 18 22 10 33 10c7 0 14 4 17 11 3-7 10-11 17-11 11 0 21 8 21 22 0 16-10 32-38 54z" fill="' + color + '"/>';
      case "bolt": return '<path d="M56 4L24 56h20l-8 40 36-54H50z" fill="' + color + '"/>';
      case "sun": return '<circle cx="50" cy="50" r="17" fill="' + color + '"/><g stroke="' + color + '" stroke-width="7" stroke-linecap="round"><path d="M50 10v11M50 79v11M10 50h11M79 50h11M22 22l8 8M70 70l8 8M78 22l-8 8M30 70l-8 8"/></g>';
      case "wave": return '<g fill="none" stroke="' + color + '" stroke-width="8" stroke-linecap="round"><path d="M8 36c11-12 21-12 32 0s21 12 32 0 16-10 20-6"/><path d="M8 63c11-12 21-12 32 0s21 12 32 0 16-10 20-6"/></g>';
      case "leaf": return '<path d="M50 6c26 12 36 32 32 56C78 86 60 96 42 92 22 88 12 66 18 42 23 22 34 12 50 6z" fill="' + color + '"/><path d="M32 76C42 54 58 34 76 22" fill="none" stroke="#FFF9EF" stroke-width="5" stroke-linecap="round"/>';
      case "star": return '<path d="M50 5l12.5 27.5L92 36 70 56l7.5 29L50 69 22.5 85 30 56 8 36l29.5-3.5z" fill="' + color + '"/>';
      case "ear": return '<path d="M63 12C41 12 27 29 27 47c0 13 7 20 13 27 5 6 9 13 19 13 9 0 14-7 12-14-2-7-9-8-14-14-4-5-5-11-3-17 2-6 8-10 14-10" fill="none" stroke="' + color + '" stroke-width="8" stroke-linecap="round"/><circle cx="56" cy="53" r="4.5" fill="' + color + '"/>';
      case "mountain": return '<path d="M6 88L36 36l13 20 11-14 34 46z" fill="' + color + '"/><path d="M36 36V15" stroke="#22304A" stroke-width="5" stroke-linecap="round"/><path d="M36 15h17l-5.5 6.5L53 28H36z" fill="#E63329"/>';
    }
    return "";
  }
  function heroDessertArt(id) {
    var ink = 'stroke="#22304A" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
    switch (id) {
      case "cupcake": return '<g ' + ink + '><path d="M28 42h40l-6 26H34z" fill="#FFC531"/><path d="M35 42v26M48 42v26M61 42v26" stroke-width="2.5"/><path d="M48 10c-12 0-20 8-19 17-8 2-9 12-1 15h40c8-3 7-13-1-15 1-9-7-17-19-17z" fill="#F06595"/><circle cx="48" cy="9" r="5.5" fill="#E63329"/></g>';
      case "icecream": return '<g ' + ink + '><path d="M33 36h30l-15 34z" fill="#E8A33D"/><path d="M37 48l14-8M59 48l-14-8" stroke-width="2.5"/><circle cx="48" cy="25" r="16" fill="#F06595"/><circle cx="48" cy="7" r="4.5" fill="#E63329"/></g>';
      case "donut": return '<g ' + ink + '><path d="M48 12a24 24 0 1 0 0 48 24 24 0 1 0 0-48zM48 28a8 8 0 1 1 0 16 8 8 0 1 1 0-16z" fill="#E8A33D" fill-rule="evenodd"/><circle cx="48" cy="36" r="18.5" fill="none" stroke="#F06595" stroke-width="9"/><g stroke="#fff" stroke-width="3"><path d="M35 22l6 3M57 19l2 6M61 41l-6 2M36 49l5-3"/></g></g>';
      case "cookies": return '<g ' + ink + '><circle cx="46" cy="38" r="24" fill="#D9903F"/><g fill="#5B3A1E" stroke="none"><circle cx="36" cy="30" r="3.4"/><circle cx="52" cy="26" r="3.4"/><circle cx="56" cy="44" r="3.4"/><circle cx="40" cy="48" r="3.4"/><circle cx="48" cy="37" r="3.4"/></g></g>';
      case "brownie": return '<g ' + ink + '><rect x="25" y="22" width="46" height="34" rx="8" fill="#6B4226"/><path d="M25 30a8 8 0 0 1 8-8h30a8 8 0 0 1 8 8v4H25z" fill="#8A5A33"/><g fill="#4A2C14" stroke="none"><circle cx="36" cy="44" r="2.6"/><circle cx="50" cy="49" r="2.6"/><circle cx="61" cy="43" r="2.6"/></g></g>';
      case "fruitcup": return '<g ' + ink + '><path d="M29 27h38l-6 39H35z" fill="#CDEFFF"/><circle cx="39" cy="19" r="8" fill="#E63329"/><circle cx="52" cy="14" r="8" fill="#FF8A3D"/><circle cx="61" cy="21" r="7" fill="#845EF7"/><path d="M52 6c2-3 6-4 9-3-1 3-3 5-7 5" fill="#37B24D"/></g>';
      case "pudding": return '<g ' + ink + '><path d="M32 32h32l-5 34H37z" fill="#FFE3EE"/><path d="M32 32c0-11 7-17 16-17s16 6 16 17z" fill="#FFC531"/><circle cx="48" cy="12" r="4.5" fill="#E63329"/></g>';
      case "cakepop": return '<g ' + ink + '><rect x="45" y="36" width="6" height="32" rx="3" fill="#E8A33D"/><circle cx="48" cy="24" r="16" fill="#845EF7"/><g stroke="#fff" stroke-width="2.6"><path d="M40 16l4 3M54 14l1 5M58 26l-5 2M42 30l4-2"/></g></g>';
    }
    return "";
  }
  function heroPropArt(id) {
    var ink = 'stroke="#22304A" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
    switch (id) {
      case "wrench": return '<g transform="translate(10 10) scale(1.25)"><path d="M30 6a9 9 0 1 0 9 12L24 33a4 4 0 0 1-6-6l6-6A9 9 0 0 0 30 6z" fill="#98A2B8" stroke="#22304A" stroke-width="2.6" stroke-linejoin="round"/></g>';
      case "brush": return '<g ' + ink + '><path d="M52 4l20 20-12 12-20-20z" fill="#E63329"/><path d="M40 16l20 20-8 8-20-20z" fill="#C3CCDE"/><path d="M32 24l20 20c-9 5-20 3-27-4S18 30 32 24z" fill="#2D9CDB"/></g>';
      case "music": return '<g><path d="M32 58V20l34-8v38" fill="none" stroke="#22304A" stroke-width="6" stroke-linejoin="round"/><path d="M32 20l34-8v13l-34 8z" fill="#845EF7" stroke="#22304A" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="24" cy="60" rx="9" ry="6.5" fill="#22304A" transform="rotate(-18 24 60)"/><ellipse cx="58" cy="52" rx="9" ry="6.5" fill="#22304A" transform="rotate(-18 58 52)"/></g>';
      case "book": return '<g ' + ink + '><path d="M40 20C32 12 18 10 8 14v48c10-4 24-2 32 6 8-8 22-10 32-6V14c-10-4-24-2-32 6z" fill="#2D9CDB"/><path d="M40 20v48" stroke="#FFF9EF"/><g stroke="#FFF9EF" stroke-width="2.5"><path d="M15 25c6-2 12-1 17 2M15 37c6-2 12-1 17 2M48 27c5-3 11-4 17-2M48 39c5-3 11-4 17-2"/></g></g>';
      case "ball": return '<g ' + ink + '><circle cx="40" cy="40" r="27" fill="#fff"/><path d="M40 27l10 7-4 12H34l-4-12z" fill="#22304A"/><g stroke-width="2.6"><path d="M40 14v13M62 29l-12 5M57 61l-7-15M23 61l7-15M18 29l12 5"/></g></g>';
      case "mic": return '<g ' + ink + '><rect x="29" y="6" width="22" height="34" rx="11" fill="#4A5878"/><path d="M32 18h16M32 27h16" stroke="#CDEFFF" stroke-width="3"/><path d="M23 33a17 17 0 0 0 34 0" fill="none" stroke-width="4.5"/><path d="M40 52v9" stroke-width="4.5"/><rect x="33" y="60" width="14" height="12" rx="4" fill="#22304A"/></g>';
      case "heart": return '<g transform="translate(6 8) scale(0.68)"><path d="M50 86C22 64 12 48 12 32 12 18 22 10 33 10c7 0 14 4 17 11 3-7 10-11 17-11 11 0 21 8 21 22 0 16-10 32-38 54z" fill="#E63329"/></g>';
      case "trophy": return '<g ' + ink + '><path d="M24 10h32v12a16 14 0 0 1-32 0z" fill="#FFC531"/><path d="M24 16c-8-2-13 2-12 8 1 7 8 10 14 9M56 16c8-2 13 2 12 8-1 7-8 10-14 9" fill="none"/><rect x="35" y="38" width="10" height="10" fill="#D99E06"/><rect x="25" y="48" width="30" height="9" rx="3" fill="#22304A"/></g>';
    }
    return "";
  }
  function heroShield(s) {
    /* Superman-style chest shield (Bill, Dec 29): the strength's emblem
       sits BIG inside a bold shield on the hero's chest — strength-color
       rim, dark outline, cream field, dark inner ring — so a kid reads
       it instantly as THE hero's badge, like Superman's S. The emblem
       swaps with the strength pick because heroSVG is rebuilt per hero. */
    var ec = s.id === "honesty" ? s.dark : s.color; /* yellow sun needs the darker gold on cream */
    return '<g class="h-shield">'
      + '<path d="M150 290C117 269 103 241 103 201v-11h94v11c0 40-14 68-47 89z" fill="' + s.color + '" stroke="#22304A" stroke-width="5" stroke-linejoin="round"/>'
      + '<path d="M150 277C125 261 114 238 114 203v-2h72v2c0 35-11 58-36 74z" fill="#FFF9EF" stroke="' + s.dark + '" stroke-width="4" stroke-linejoin="round"/>'
      + '<g transform="translate(120.5 201) scale(0.59)">' + heroEmblem(s.emblem, ec) + '</g>'
      + '</g>';
  }
  function heroHair(g, s) {
    /* Boy / girl hair (Bill, Dec 29, 3:00 PM): the Boy/Girl Hero pick
       switches the hairstyle — short cap + cowlick for a boy; long
       back hair, wavy fringe, face-framing locks, hair clips and
       lashes for a girl. HAIR color is the same warm brown either
       way; the SHAPE is what changes. */
    var ink = 'stroke="#22304A" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
    if (g === "girl") {
      return {
        /* long hair behind the head/shoulders — drawn before the body
           so the suit covers its bottom and it frames the face */
        back: '<ellipse class="h-hair-back" cx="150" cy="76" rx="47" ry="50" fill="#8A5A2B" stroke="#22304A" stroke-width="3.5"/>',
        front: '<g class="h-hair">'
          + '<path d="M115 68A35 35 0 0 1 185 68L185 58C176 48 166 53 158 50 152 48 148 48 142 50 134 53 124 48 115 58Z" fill="#8A5A2B" ' + ink + '/>'
          + '<rect x="112" y="70" width="11" height="36" rx="5.5" fill="#8A5A2B" stroke="#22304A" stroke-width="3"/>'
          + '<rect x="177" y="70" width="11" height="36" rx="5.5" fill="#8A5A2B" stroke="#22304A" stroke-width="3"/>'
          + '<circle cx="129" cy="51" r="4.5" fill="' + s.color + '" stroke="#22304A" stroke-width="2.5"/>'
          + '<circle cx="171" cy="51" r="4.5" fill="' + s.color + '" stroke="#22304A" stroke-width="2.5"/>'
          + '</g>',
        lashes: '<path d="M128 57l-5.5-4M172 57l5.5-4" stroke="#22304A" stroke-width="3" stroke-linecap="round"/>',
        cheek: ".65"
      };
    }
    return {
      back: "",
      front: '<g class="h-hair">'
        + '<path d="M148 35C150 26 158 21 165 23 158 26 154 30 152 37Z" fill="#8A5A2B" ' + ink + '/>'
        + '<path d="M115 68A35 35 0 0 1 185 68L185 59C174 46 126 46 115 59Z" fill="#8A5A2B" ' + ink + '/>'
        + '</g>',
      lashes: "",
      cheek: ".5"
    };
  }
  function heroSVG(s, d, a, g) {
    /* A PERSON-SHAPED kid superhero (Bill, Dec 29, 2:59 PM: "Where is
       the superhero character" — the sign-board body read as a sign,
       not a hero). Round head, hero eye-mask, one-piece suit in the
       strength color, arms, legs with hero boots, flowing cape — and
       the Superman chest shield (heroShield, unchanged art) centered
       on the torso. The dessert is a hat ON the head; the activity
       prop sits in the hero's right hand. Parts stay grouped for the
       CSS animation: .h-bob floats, .h-cape flutters, .h-arm-l/.h-arm-r
       sway and fly up under #hero-figure.cheering, .h-shield pops.
       The shield art is drawn for the old board, so it is wrapped in
       a positioning transform that lands it on the chest at the same
       kid-readable size (about 83x88 units). */
    var hair = heroHair(g, s);
    var skin = "#FFD9B3";
    return '<svg class="hero-svg" viewBox="0 -10 300 370" role="img" aria-label="Your superhero">'
      + '<g class="h-bob">'
      + '<g class="h-cape"><path d="M112 104C64 128 44 210 50 330h200c6-120-14-202-62-226-20 14-56 14-76 0z" fill="' + s.dark + '"/></g>'
      + hair.back
      /* legs + hero boots */
      + '<rect x="121" y="246" width="24" height="66" rx="9" fill="' + s.dark + '" stroke="#22304A" stroke-width="4"/>'
      + '<rect x="155" y="246" width="24" height="66" rx="9" fill="' + s.dark + '" stroke="#22304A" stroke-width="4"/>'
      + '<rect x="110" y="304" width="42" height="27" rx="10" fill="' + s.color + '" stroke="#22304A" stroke-width="4"/>'
      + '<rect x="148" y="304" width="42" height="27" rx="10" fill="' + s.color + '" stroke="#22304A" stroke-width="4"/>'
      /* one-piece suit + belt */
      + '<rect x="102" y="100" width="96" height="166" rx="30" fill="' + s.color + '" stroke="#22304A" stroke-width="5"/>'
      + '<rect x="106" y="228" width="88" height="17" rx="6" fill="#FFC531" stroke="#22304A" stroke-width="3.5"/>'
      + '<rect x="139" y="229" width="22" height="15" rx="4" fill="#FFF9EF" stroke="#22304A" stroke-width="3"/>'
      /* arms hang at the sides (resting angle baked into the inner
         group, like before) so the CSS sway + cheer rotations pivot
         at the shoulders and the swing-up stays fully visible */
      + '<g class="h-arm-l"><g transform="rotate(-38 108 123.5)"><rect x="58" y="114" width="56" height="19" rx="9.5" fill="' + s.color + '" stroke="#22304A" stroke-width="3.5"/><circle cx="59" cy="123.5" r="10.5" fill="' + skin + '" stroke="#22304A" stroke-width="3.5"/></g></g>'
      + '<g class="h-arm-r"><g transform="rotate(38 192 123.5)"><rect x="186" y="114" width="56" height="19" rx="9.5" fill="' + s.color + '" stroke="#22304A" stroke-width="3.5"/><circle cx="241" cy="123.5" r="10.5" fill="' + skin + '" stroke="#22304A" stroke-width="3.5"/></g></g>'
      /* the activity prop, held at the right hand */
      + '<g transform="translate(196 118) scale(0.82)">' + heroPropArt(a.prop) + '</g>'
      /* THE shield — centerpiece of the chest, art reused as built */
      + '<g transform="translate(18 -51.2) scale(0.88)">' + heroShield(s) + '</g>'
      /* head: ears, face, hair, mask, face features */
      + '<g class="h-head">'
      + '<circle cx="117" cy="72" r="7" fill="' + skin + '" stroke="#22304A" stroke-width="3"/>'
      + '<circle cx="183" cy="72" r="7" fill="' + skin + '" stroke="#22304A" stroke-width="3"/>'
      + '<circle cx="150" cy="70" r="34" fill="' + skin + '" stroke="#22304A" stroke-width="4.5"/>'
      + hair.front
      + '<g class="h-mask"><rect x="113" y="55" width="74" height="21" rx="10.5" fill="' + s.color + '" stroke="#22304A" stroke-width="3.5"/>'
      + '<ellipse cx="136" cy="65.5" rx="7" ry="5.5" fill="#fff"/><ellipse cx="164" cy="65.5" rx="7" ry="5.5" fill="#fff"/>'
      + '<circle cx="136" cy="66" r="2.8" fill="#22304A"/><circle cx="164" cy="66" r="2.8" fill="#22304A"/>'
      + '<circle cx="137.2" cy="64.8" r="1" fill="#fff"/><circle cx="165.2" cy="64.8" r="1" fill="#fff"/>'
      + hair.lashes
      + '</g>'
      + '<path d="M148 80q2.5 3 5 0" fill="none" stroke="#22304A" stroke-width="3" stroke-linecap="round"/>'
      + '<path d="M137 86q13 11 26 0" fill="none" stroke="#22304A" stroke-width="4.5" stroke-linecap="round"/>'
      + '<circle cx="125" cy="84" r="6" fill="#F06595" opacity="' + hair.cheek + '"/><circle cx="175" cy="84" r="6" fill="#F06595" opacity="' + hair.cheek + '"/>'
      + '</g>'
      /* the dessert, worn as a hat on the head */
      + '<g transform="translate(110 0) scale(0.82)">' + heroDessertArt(d.id) + '</g>'
      + '<path class="h-spark" d="M36 100l3 7.5L46.5 110 39 113.5 36 121l-3-7.5L25.5 110 33 106.5z" fill="#FFC531"/>'
      + '<path class="h-spark two" d="M262 92l2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4z" fill="#FFC531"/>'
      + '</g>'
      + '</svg>';
  }
  (function initHero() {
    var gS = $("hero-strengths"), gD = $("hero-desserts"), gA = $("hero-activities");
    if (!gS || !gD || !gA) return;
    var picks = { name: "", gender: null, s: null, d: null, a: null };
    var missionText = "";
    function dots(n) {
      document.querySelectorAll(".hero-dot").forEach(function (el) {
        var d = +el.getAttribute("data-dot");
        el.classList.toggle("on", d === n);
        el.classList.toggle("done", d < n);
      });
    }
    function show(id) {
      ["hero-step-1", "hero-step-2", "hero-step-3", "hero-step-4", "hero-result"].forEach(function (x) {
        $(x).classList.toggle("hidden", x !== id);
      });
    }
    function scrollTop() {
      var box = $("hero-stage-box");
      if (box && box.scrollIntoView) box.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    function go(n) { show("hero-step-" + n); dots(n); scrollTop(); }
    function fillChoices(el, items, key, next) {
      items.forEach(function (it) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "choice";
        b.innerHTML = '<span class="big-emoji" aria-hidden="true">' + it.emoji + '</span><span>' + it.word + '</span>';
        b.addEventListener("click", function () {
          picks[key] = it;
          el.querySelectorAll(".choice").forEach(function (x) { x.classList.remove("sel"); });
          b.classList.add("sel");
          if (S) S.pop();
          setTimeout(next, 380);
        });
        el.appendChild(b);
      });
    }
    fillChoices(gS, HERO_STRENGTHS, "s", function () { go(3); });
    fillChoices(gD, HERO_DESSERTS, "d", function () { go(4); });
    fillChoices(gA, HERO_ACTIVITIES, "a", finish);
    /* --- Step 1 (Bill, Dec 29 3:00 PM): the hero's name + Boy/Girl.
       The name is OPTIONAL, typed into one box, and treated exactly
       like every typed word on this site: the RAW text passes the
       isCleanWord guard on every keystroke (a curse is cleared the
       moment it is typed, with the same kid-voice message), and the
       cleaned name — letters and spaces only, first name length —
       lives in page memory only. Boy/Girl is a tap pick that only
       switches the hairstyle in heroHair(). */
    var nameInput = $("hero-name-input");
    if (nameInput) nameInput.addEventListener("input", function (e) {
      if (!isCleanWord(e.target.value)) {
        e.target.value = "";
        picks.name = "";
        if (FX) FX.toast("🚫 " + NOT_A_P1_WORD);
        if (S) S.tryAgain();
      }
    });
    var gG = $("hero-genders");
    if (gG) gG.querySelectorAll(".choice").forEach(function (b) {
      b.addEventListener("click", function () {
        picks.gender = b.getAttribute("data-gender");
        gG.querySelectorAll(".choice").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        if (S) S.pop();
      });
    });
    var nextBtn = $("hero-next");
    if (nextBtn) nextBtn.addEventListener("click", function () {
      var raw = nameInput ? nameInput.value : "";
      if (raw.trim() && !isCleanWord(raw)) {
        nameInput.value = "";
        picks.name = "";
        if (FX) FX.toast("🚫 " + NOT_A_P1_WORD);
        if (S) S.tryAgain();
        return;
      }
      if (!picks.gender) {
        if (FX) FX.toast("Tap Boy Hero or Girl Hero first! 👦👧");
        if (S) S.tryAgain();
        return;
      }
      picks.name = raw.replace(/[^A-Za-z ]/g, "").replace(/\s+/g, " ").trim().slice(0, 14).trim();
      if (S) S.pop();
      go(2);
    });
    function celebrate() {
      var f = $("hero-figure");
      if (!f) return;
      f.classList.remove("cheering");
      void f.offsetWidth; /* restart the animation if it is already running */
      f.classList.add("cheering");
      setTimeout(function () { f.classList.remove("cheering"); }, 1000);
    }
    function finish() {
      var s = picks.s, d = picks.d, a = picks.a;
      if (!s || !d || !a) return;
      var t = s.templates[Math.floor(Math.random() * s.templates.length)];
      /* A named hero opens the mission with their own name in front
         of the Captain title ("I am Mia, Captain Kindness! ...");
         a skipped name keeps the classic Captain-only opening. */
      var who = picks.name ? picks.name + ", " + s.name : s.name;
      missionText = t.split("{name}").join(who).split("{snack}").join(d.snack).split("{act}").join(a.act) + " " + HERO_CLOSING;
      $("hero-figure").innerHTML = heroSVG(s, d, a, picks.gender || "boy");
      $("hero-name").textContent = picks.name ? "Meet " + picks.name + "!" : s.name;
      var pill = $("hero-power");
      pill.textContent = "⚡ Superpower: " + s.word;
      pill.style.background = s.color;
      pill.style.color = s.id === "honesty" ? "#22304A" : "#fff";
      $("hero-card").style.borderColor = s.color;
      $("hero-mission").textContent = missionText;
      show("hero-result");
      dots(5);
      scrollTop();
      var fig = $("hero-figure");
      fig.classList.remove("enter");
      void fig.offsetWidth;
      fig.classList.add("enter"); /* heroic landing, then the celebration */
      setTimeout(celebrate, 700);
      Badges.award("hero");
    }
    var speakBtn = $("hero-speak");
    if (speakBtn) {
      if (!("speechSynthesis" in window)) speakBtn.classList.add("hidden");
      speakBtn.addEventListener("click", function () {
        if (!missionText) return;
        if (S && !S.enabled) { FX.toast("Ask a grown-up to turn the Sound ON to hear it!"); return; }
        try {
          window.speechSynthesis.cancel();
          var u = new SpeechSynthesisUtterance(missionText);
          u.rate = 0.95;
          u.pitch = 1.1;
          window.speechSynthesis.speak(u);
          celebrate(); /* arms up, chest out while the mission is read */
        } catch (e) { FX.toast("Your hero's mission is right there to read!"); }
      });
    }
    var again = $("hero-again");
    if (again) again.addEventListener("click", function () {
      picks = { name: "", gender: null, s: null, d: null, a: null };
      if (nameInput) nameInput.value = "";
      missionText = "";
      $("hero-figure").classList.remove("enter", "cheering");
      document.querySelectorAll(".hero-choices .choice").forEach(function (x) { x.classList.remove("sel"); });
      if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
      if (S) S.pop();
      go(1);
    });
  })();
})();
