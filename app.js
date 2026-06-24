const lessons = {
  snake: {
    id: "snake",
    title: "Make a Snake Game",
    navTitle: "Snake",
    icon: "🐍",
    difficulty: "Level 1 • Super easy",
    description: "Help the snake move, grow, and keep going again and again.",
    goal: "You learned how a game listens, moves, grows, and repeats.",
    concepts: ["👂 Listen for keys", "➡️ Move", "➕ Grow", "🔁 Repeat", "⏱️ Game speed"],
    controls: "Use the big arrow buttons, your keyboard arrows, or W A S D.",
    touch: "snake",
    blanks: {
      grid: { answer: "20", choices: ["5", "20", "100"] },
      key: { answer: "keydown", choices: ["click", "keydown", "sleep"] },
      push: { answer: "push", choices: ["push", "hide", "paint"] },
      shift: { answer: "shift", choices: ["dance", "shift", "sing"] },
      loop: { answer: "setInterval", choices: ["setInterval", "sayHello", "stopGame"] }
    },
    lines: [
      {
        html: `<span class="code-word">const</span> boxSize = {{grid}};`,
        explain: "20 tells the game how big each little square should be."
      },
      {
        html: `document.addEventListener(<span class="code-string">'{{key}}'</span>, moveSnake);`,
        explain: "keydown means: listen when the player presses a key."
      },
      {
        html: `snake.{{push}}(newHead);`,
        explain: "push adds a new piece to the snake. That helps it grow."
      },
      {
        html: `snake.{{shift}}();`,
        explain: "shift takes away the oldest tail piece so the snake can move."
      },
      {
        html: `{{loop}}(gameLoop, 110);`,
        explain: "setInterval runs the game again and again. That makes it move."
      }
    ]
  },
  pong: {
    id: "pong",
    title: "Make a Ping Pong Game",
    navTitle: "Ping Pong",
    icon: "🏓",
    difficulty: "Level 2 • Easy",
    description: "Make a ball move, bounce, and play against the computer.",
    goal: "You learned how a ball moves, bounces, and follows the player.",
    concepts: ["⚪ Make a ball", "💨 Speed", "🖱️ Follow", "↩️ Bounce", "🎞️ Animate"],
    controls: "Use the big up and down buttons, W and S, or move your mouse.",
    touch: "pong",
    blanks: {
      radius: { answer: "10", choices: ["1", "10", "90"] },
      speedX: { answer: "6", choices: ["0", "6", "60"] },
      mouse: { answer: "mousemove", choices: ["mousemove", "goodnight", "rainbow"] },
      bounce: { answer: "-1", choices: ["0", "1", "-1"] },
      animate: { answer: "requestAnimationFrame", choices: ["drawOneTime", "requestAnimationFrame", "closeGame"] }
    },
    lines: [
      {
        html: `<span class="code-word">const</span> ballSize = {{radius}};`,
        explain: "10 makes a small round ball."
      },
      {
        html: `ball.x = ball.x + {{speedX}};`,
        explain: "6 moves the ball six tiny steps to the side."
      },
      {
        html: `canvas.addEventListener(<span class="code-string">'{{mouse}}'</span>, movePaddle);`,
        explain: "mousemove tells the paddle to follow the mouse."
      },
      {
        html: `ballSpeedY = ballSpeedY * {{bounce}};`,
        explain: "-1 turns the ball around so it bounces the other way."
      },
      {
        html: `{{animate}}(gameLoop);`,
        explain: "requestAnimationFrame draws the next picture very quickly."
      }
    ]
  },
  dino: {
    id: "dino",
    title: "Make a Dino Run Game",
    navTitle: "Dino Run",
    icon: "🦖",
    difficulty: "Level 3 • Easy",
    description: "Help the dinosaur jump over cacti and keep running.",
    goal: "You learned how jumping, falling, surprise obstacles, and crashes work.",
    concepts: ["⬇️ Gravity", "⬆️ Jump", "⌨️ Space bar", "🎲 Surprise", "💥 Crash check"],
    controls: "Press the big JUMP button, Space, W, or the up arrow.",
    touch: "dino",
    blanks: {
      gravity: { answer: "0.75", choices: ["0", "0.75", "50"] },
      jump: { answer: "-14", choices: ["14", "0", "-14"] },
      space: { answer: "Space", choices: ["Space", "Enter", "Escape"] },
      random: { answer: "Math.random", choices: ["Math.random", "Math.sleep", "Math.blue"] },
      hit: { answer: "&&", choices: ["+", "&&", "="] }
    },
    lines: [
      {
        html: `<span class="code-word">const</span> gravity = {{gravity}};`,
        explain: "0.75 gently pulls the dinosaur back down."
      },
      {
        html: `<span class="code-word">const</span> jumpPower = {{jump}};`,
        explain: "-14 pushes the dinosaur up into the air."
      },
      {
        html: `<span class="code-word">if</span> (key === <span class="code-string">'{{space}}'</span>) jump();`,
        explain: "Space means the space bar makes the dinosaur jump."
      },
      {
        html: `<span class="code-word">if</span> ({{random}}() < 0.02) makeCactus();`,
        explain: "Math.random makes a cactus appear as a surprise."
      },
      {
        html: `<span class="code-word">if</span> (dinoTouchesCactus {{hit}} dinoIsLow) gameOver();`,
        explain: "&& means both things must be true before the game says crash."
      }
    ]
  }
};

const state = {
  lessonId: "snake",
  unlocked: false,
  completed: JSON.parse(localStorage.getItem("elego-game-basics-completed") || "{}"),
  game: null,
  raf: null,
  timer: null,
  paused: false
};

const els = {
  nav: document.getElementById("gameNav"),
  heroIcon: document.getElementById("heroIcon"),
  title: document.getElementById("lessonTitle"),
  description: document.getElementById("lessonDescription"),
  goal: document.getElementById("lessonGoal"),
  chips: document.getElementById("conceptChips"),
  editor: document.getElementById("codeEditor"),
  status: document.getElementById("codeStatus"),
  progressText: document.getElementById("progressText"),
  progressStars: document.getElementById("progressStars"),
  previewBadge: document.getElementById("previewBadge"),
  overlay: document.getElementById("canvasOverlay"),
  canvas: document.getElementById("gameCanvas"),
  controls: document.getElementById("controlHelp"),
  touchControls: document.getElementById("touchControls"),
  check: document.getElementById("checkCodeBtn"),
  reveal: document.getElementById("revealBtn"),
  reset: document.getElementById("resetLessonBtn"),
  read: document.getElementById("readBtn"),
  start: document.getElementById("startGameBtn"),
  pause: document.getElementById("pauseGameBtn"),
  restart: document.getElementById("restartGameBtn"),
  toast: document.getElementById("toast")
};

const ctx = els.canvas.getContext("2d");
els.canvas.width = 760;
els.canvas.height = 460;

function normalize(value) {
  return String(value).trim().replace(/\s+/g, " ").toLowerCase();
}

function isCorrect(blank, value) {
  return normalize(blank.answer) === normalize(value);
}

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value;
  return div.innerHTML;
}

function renderNav() {
  els.nav.innerHTML = Object.values(lessons).map(lesson => `
    <button type="button" data-lesson="${lesson.id}" class="${lesson.id === state.lessonId ? "active" : ""} ${state.completed[lesson.id] ? "completed" : ""}">
      <span class="game-icon">${lesson.icon}</span>
      <span>
        <span class="game-name">${lesson.navTitle}</span>
        <span class="game-meta">${lesson.difficulty}</span>
      </span>
      <span class="game-check" aria-label="Finished">✅</span>
    </button>
  `).join("");

  els.nav.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => switchLesson(button.dataset.lesson));
  });
}

function selectForToken(token, lesson, saved) {
  const blank = lesson.blanks[token];
  const options = blank.choices.map(choice => `
    <option value="${escapeHtml(choice)}" ${saved && choice === blank.answer ? "selected" : ""}>${escapeHtml(choice)}</option>
  `).join("");

  return `<select class="blank-select" data-blank="${token}" aria-label="Choose the missing code word">
    <option value="">Pick one</option>
    ${options}
  </select>`;
}

function renderEditor(lesson) {
  const saved = Boolean(state.completed[lesson.id]);
  els.editor.innerHTML = lesson.lines.map((line, index) => {
    const lineHtml = line.html.replace(/{{(\w+)}}/g, (_, token) => selectForToken(token, lesson, saved));
    return `
      <div class="code-puzzle ${saved ? "right" : ""}" data-puzzle="${index}">
        <div class="puzzle-number">${index + 1}</div>
        <div>
          <div class="code-line">${lineHtml}</div>
          <div class="meaning-box"><strong>It means:</strong> ${line.explain}</div>
        </div>
      </div>
    `;
  }).join("");

  getInputs().forEach(select => {
    if (saved) select.classList.add("correct");
    select.addEventListener("change", () => {
      select.classList.remove("correct", "incorrect");
      select.closest(".code-puzzle").classList.remove("right", "wrong");
      updateProgress();
    });
  });
}

function renderTouchControls(lesson) {
  if (lesson.touch === "snake") {
    els.touchControls.innerHTML = `
      <button class="control-button" data-key="ArrowLeft" aria-label="Move left">←</button>
      <button class="control-button" data-key="ArrowUp" aria-label="Move up">↑</button>
      <button class="control-button" data-key="ArrowDown" aria-label="Move down">↓</button>
      <button class="control-button" data-key="ArrowRight" aria-label="Move right">→</button>
    `;
  } else if (lesson.touch === "pong") {
    els.touchControls.innerHTML = `
      <button class="control-button wide" data-hold-key="w" aria-label="Move paddle up">⬆ UP</button>
      <button class="control-button wide" data-hold-key="s" aria-label="Move paddle down">⬇ DOWN</button>
    `;
  } else {
    els.touchControls.innerHTML = `
      <button class="control-button wide" data-code="Space" aria-label="Jump">⬆ JUMP!</button>
    `;
  }

  els.touchControls.querySelectorAll("[data-key]").forEach(button => {
    button.addEventListener("pointerdown", event => {
      event.preventDefault();
      document.dispatchEvent(new KeyboardEvent("keydown", { key: button.dataset.key, bubbles: true }));
    });
  });

  els.touchControls.querySelectorAll("[data-hold-key]").forEach(button => {
    const down = event => {
      event.preventDefault();
      document.dispatchEvent(new KeyboardEvent("keydown", { key: button.dataset.holdKey, bubbles: true }));
    };
    const up = event => {
      event.preventDefault();
      document.dispatchEvent(new KeyboardEvent("keyup", { key: button.dataset.holdKey, bubbles: true }));
    };
    button.addEventListener("pointerdown", down);
    button.addEventListener("pointerup", up);
    button.addEventListener("pointercancel", up);
    button.addEventListener("pointerleave", up);
  });

  els.touchControls.querySelectorAll("[data-code]").forEach(button => {
    button.addEventListener("pointerdown", event => {
      event.preventDefault();
      document.dispatchEvent(new KeyboardEvent("keydown", { code: button.dataset.code, key: " ", bubbles: true }));
    });
  });
}

function renderLesson() {
  const lesson = lessons[state.lessonId];
  stopGame();
  state.unlocked = Boolean(state.completed[lesson.id]);
  renderNav();
  els.heroIcon.textContent = lesson.icon;
  els.title.textContent = lesson.title;
  els.description.textContent = lesson.description;
  els.goal.textContent = lesson.goal;
  els.chips.innerHTML = lesson.concepts.map(concept => `<span class="concept-chip">${concept}</span>`).join("");
  els.controls.textContent = lesson.controls;
  renderEditor(lesson);
  renderTouchControls(lesson);
  updateProgress();

  if (state.unlocked) unlockPreview();
  else lockPreview();

  drawWelcome();
}

function switchLesson(id) {
  if (!lessons[id] || id === state.lessonId) return;
  state.lessonId = id;
  renderLesson();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getInputs() {
  return [...els.editor.querySelectorAll(".blank-select")];
}

function updateProgress() {
  const inputs = getInputs();
  const filled = inputs.filter(input => input.value).length;
  const total = inputs.length || 5;
  els.progressText.textContent = `${filled} of ${total}`;
  els.progressStars.textContent = "★".repeat(filled) + "☆".repeat(total - filled);

  if (!state.unlocked) {
    els.status.textContent = filled === total ? "Great! Now tap Check my code." : `You filled ${filled} of ${total} blanks.`;
    els.status.className = "friendly-status";
  }
}

function checkCode() {
  const lesson = lessons[state.lessonId];
  const inputs = getInputs();
  let correct = 0;
  let firstWrong = null;

  inputs.forEach(input => {
    const okay = isCorrect(lesson.blanks[input.dataset.blank], input.value);
    const puzzle = input.closest(".code-puzzle");
    input.classList.toggle("correct", okay);
    input.classList.toggle("incorrect", !okay);
    puzzle.classList.toggle("right", okay);
    puzzle.classList.toggle("wrong", !okay);
    if (okay) correct += 1;
    if (!okay && !firstWrong) firstWrong = input;
  });

  if (correct === inputs.length) {
    state.unlocked = true;
    state.completed[state.lessonId] = true;
    localStorage.setItem("elego-game-basics-completed", JSON.stringify(state.completed));
    els.status.textContent = "🎉 You did it! Your game is ready to play!";
    els.status.className = "friendly-status success";
    unlockPreview();
    renderNav();
    showToast(`Amazing! You built ${lesson.navTitle}!`, "success");
  } else {
    els.status.textContent = `You got ${correct} right. The red box needs another try.`;
    els.status.className = "friendly-status error";
    firstWrong?.focus();
    showToast("Almost! Look at the red box and try a different answer.", "error");
  }
}

function revealOne() {
  const lesson = lessons[state.lessonId];
  const target = getInputs().find(input => !isCorrect(lesson.blanks[input.dataset.blank], input.value));
  if (!target) {
    showToast("All your answers are already right!", "success");
    return;
  }

  target.value = lesson.blanks[target.dataset.blank].answer;
  target.classList.remove("incorrect");
  target.classList.add("correct");
  target.closest(".code-puzzle").classList.remove("wrong");
  target.closest(".code-puzzle").classList.add("right");
  updateProgress();
  showToast("Here is one answer. Read the blue meaning box too!", "success");
}

function resetLesson() {
  delete state.completed[state.lessonId];
  localStorage.setItem("elego-game-basics-completed", JSON.stringify(state.completed));
  state.unlocked = false;
  stopGame();
  renderLesson();
  showToast("Okay! You can build this game again.");
}

function readLesson() {
  const lesson = lessons[state.lessonId];
  if (!("speechSynthesis" in window)) {
    showToast("This browser cannot read the lesson out loud.", "error");
    return;
  }
  window.speechSynthesis.cancel();
  const words = `${lesson.title}. ${lesson.description}. ${lesson.lines.map((line, index) => `Code number ${index + 1}. ${line.explain}`).join(" ")}`;
  const message = new SpeechSynthesisUtterance(words);
  message.rate = 0.86;
  message.pitch = 1.08;
  window.speechSynthesis.speak(message);
  showToast("Reading the lesson out loud! 🔊");
}

function unlockPreview() {
  els.overlay.classList.add("hidden");
  els.previewBadge.textContent = "✅ Ready!";
  els.previewBadge.className = "game-badge ready";
  els.start.disabled = false;
  els.pause.disabled = true;
  els.restart.disabled = false;
}

function lockPreview() {
  els.overlay.classList.remove("hidden");
  els.previewBadge.textContent = "🔒 Finish code";
  els.previewBadge.className = "game-badge locked";
  els.start.disabled = true;
  els.pause.disabled = true;
  els.restart.disabled = true;
}

function showToast(message, type = "") {
  els.toast.textContent = message;
  els.toast.className = `toast show ${type}`;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    els.toast.className = "toast";
  }, 2800);
}

function drawBackground(label) {
  const gradient = ctx.createLinearGradient(0, 0, 760, 460);
  gradient.addColorStop(0, "#dff5ff");
  gradient.addColorStop(1, "#eee5ff");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 760, 460);

  ctx.strokeStyle = "rgba(75,123,236,.12)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= 760; x += 38) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 460);
    ctx.stroke();
  }
  for (let y = 0; y <= 460; y += 38) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(760, y);
    ctx.stroke();
  }

  ctx.fillStyle = "#4b67a0";
  ctx.font = "900 15px Trebuchet MS";
  ctx.fillText(label.toUpperCase(), 23, 31);
}

function drawWelcome() {
  const lesson = lessons[state.lessonId];
  drawBackground(lesson.navTitle);
  ctx.textAlign = "center";
  ctx.font = "900 60px Trebuchet MS";
  ctx.fillStyle = "#27324a";
  ctx.fillText(lesson.icon, 380, 205);
  ctx.font = "900 30px Trebuchet MS";
  ctx.fillText(lesson.navTitle, 380, 252);
  ctx.font = "800 16px Trebuchet MS";
  ctx.fillStyle = "#68738a";
  ctx.fillText(state.unlocked ? "Press Play!" : "Fill all 5 blanks to play", 380, 284);
  ctx.textAlign = "start";
}

function startSelectedGame() {
  if (!state.unlocked) return;
  stopGame();
  state.paused = false;
  els.start.disabled = true;
  els.pause.disabled = false;
  els.pause.textContent = "⏸ Pause";

  if (state.lessonId === "snake") startSnake();
  if (state.lessonId === "pong") startPong();
  if (state.lessonId === "dino") startDino();
}

function cleanupGameListeners() {
  const game = state.game;
  if (!game) return;
  if (game.type === "snake" || game.type === "dino") {
    document.removeEventListener("keydown", game.keyHandler);
  }
  if (game.type === "pong") {
    document.removeEventListener("keydown", game.keyDown);
    document.removeEventListener("keyup", game.keyUp);
    els.canvas.removeEventListener("mousemove", game.mouse);
  }
}

function stopGame() {
  cleanupGameListeners();
  if (state.raf) cancelAnimationFrame(state.raf);
  if (state.timer) clearInterval(state.timer);
  state.raf = null;
  state.timer = null;
  state.game = null;
  state.paused = false;
  els.start.textContent = "▶ Play";
  els.pause.textContent = "⏸ Pause";
  if (state.unlocked) {
    els.start.disabled = false;
    els.pause.disabled = true;
  }
}

function togglePause() {
  if (!state.game) return;
  state.paused = !state.paused;
  els.pause.textContent = state.paused ? "▶ Keep going" : "⏸ Pause";
}

function gameOver(title, score) {
  state.paused = true;
  ctx.fillStyle = "rgba(255,255,255,.88)";
  ctx.fillRect(0, 0, 760, 460);
  ctx.textAlign = "center";
  ctx.fillStyle = "#27324a";
  ctx.font = "900 40px Trebuchet MS";
  ctx.fillText(title, 380, 198);
  ctx.font = "900 21px Trebuchet MS";
  ctx.fillStyle = "#68738a";
  ctx.fillText(score, 380, 238);
  ctx.font = "900 16px Trebuchet MS";
  ctx.fillStyle = "#7a4bdb";
  ctx.fillText("Tap Again to play one more time!", 380, 278);
  ctx.textAlign = "start";
  els.pause.disabled = true;
  els.start.disabled = true;
}

// SNAKE GAME
function startSnake() {
  const grid = 20;
  const cols = 38;
  const rows = 23;
  const game = {
    type: "snake",
    snake: [{ x: 9, y: 11 }, { x: 10, y: 11 }, { x: 11, y: 11 }],
    dir: { x: 1, y: 0 },
    nextDir: { x: 1, y: 0 },
    food: { x: 26, y: 11 },
    score: 0,
    over: false
  };
  state.game = game;

  game.keyHandler = event => {
    const keys = {
      ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 }, W: { x: 0, y: -1 },
      ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 }, S: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 }, A: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 }, D: { x: 1, y: 0 }
    };
    const next = keys[event.key];
    if (next && !(next.x === -game.dir.x && next.y === -game.dir.y)) {
      game.nextDir = next;
      event.preventDefault();
    }
  };
  document.addEventListener("keydown", game.keyHandler);

  function spawnFood() {
    do {
      game.food = {
        x: Math.floor(Math.random() * cols),
        y: Math.floor(Math.random() * rows)
      };
    } while (game.snake.some(part => part.x === game.food.x && part.y === game.food.y));
  }

  function tick() {
    if (state.paused || game.over) return;
    game.dir = game.nextDir;
    const head = game.snake[game.snake.length - 1];
    const next = { x: head.x + game.dir.x, y: head.y + game.dir.y };
    const hitWall = next.x < 0 || next.x >= cols || next.y < 0 || next.y >= rows;
    const hitSelf = game.snake.some(part => part.x === next.x && part.y === next.y);

    if (hitWall || hitSelf) {
      game.over = true;
      drawSnake();
      gameOver("Good try!", `You ate ${game.score} snacks`);
      return;
    }

    game.snake.push(next);
    if (next.x === game.food.x && next.y === game.food.y) {
      game.score += 1;
      spawnFood();
    } else {
      game.snake.shift();
    }
    drawSnake();
  }

  function drawSnake() {
    drawBackground("Snake");
    ctx.fillStyle = "#ff6fae";
    ctx.beginPath();
    ctx.arc(game.food.x * grid + 10, game.food.y * grid + 10, 9, 0, Math.PI * 2);
    ctx.fill();

    game.snake.forEach((part, index) => {
      ctx.fillStyle = index === game.snake.length - 1 ? "#15995e" : "#2ecf89";
      ctx.fillRect(part.x * grid + 2, part.y * grid + 2, grid - 4, grid - 4);
    });

    ctx.fillStyle = "#27324a";
    ctx.font = "900 19px Trebuchet MS";
    ctx.fillText(`Snacks: ${game.score}`, 630, 31);
  }

  drawSnake();
  state.timer = setInterval(tick, 125);
}

// PING PONG GAME
function startPong() {
  const game = {
    type: "pong",
    leftY: 184,
    rightY: 184,
    paddleH: 92,
    paddleW: 14,
    ball: { x: 380, y: 230, r: 10, vx: 6, vy: 4 },
    playerScore: 0,
    cpuScore: 0,
    keys: {},
    over: false
  };
  state.game = game;

  game.keyDown = event => {
    game.keys[event.key.toLowerCase()] = true;
  };
  game.keyUp = event => {
    game.keys[event.key.toLowerCase()] = false;
  };
  game.mouse = event => {
    const rect = els.canvas.getBoundingClientRect();
    const y = (event.clientY - rect.top) * (els.canvas.height / rect.height);
    game.leftY = Math.max(0, Math.min(460 - game.paddleH, y - game.paddleH / 2));
  };

  document.addEventListener("keydown", game.keyDown);
  document.addEventListener("keyup", game.keyUp);
  els.canvas.addEventListener("mousemove", game.mouse);

  function resetBall(direction) {
    game.ball = {
      x: 380,
      y: 230,
      r: 10,
      vx: 6 * direction,
      vy: Math.random() > 0.5 ? 4 : -4
    };
  }

  function drawPong() {
    drawBackground("Ping Pong");
    ctx.setLineDash([10, 12]);
    ctx.strokeStyle = "rgba(75,103,160,.35)";
    ctx.beginPath();
    ctx.moveTo(380, 45);
    ctx.lineTo(380, 440);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#9c6bff";
    ctx.fillRect(28, game.leftY, game.paddleW, game.paddleH);
    ctx.fillStyle = "#2ecf89";
    ctx.fillRect(718, game.rightY, game.paddleW, game.paddleH);
    ctx.beginPath();
    ctx.arc(game.ball.x, game.ball.y, game.ball.r, 0, Math.PI * 2);
    ctx.fillStyle = "#27324a";
    ctx.fill();

    ctx.textAlign = "center";
    ctx.font = "900 31px Trebuchet MS";
    ctx.fillStyle = "#27324a";
    ctx.fillText(game.playerScore, 335, 65);
    ctx.fillText(game.cpuScore, 425, 65);
    ctx.textAlign = "start";
  }

  function loop() {
    if (!state.game || state.game.type !== "pong") return;

    if (!state.paused && !game.over) {
      if (game.keys.w) game.leftY -= 7;
      if (game.keys.s) game.leftY += 7;
      game.leftY = Math.max(0, Math.min(460 - game.paddleH, game.leftY));

      game.rightY += (game.ball.y - (game.rightY + game.paddleH / 2)) * 0.065;
      game.rightY = Math.max(0, Math.min(460 - game.paddleH, game.rightY));

      game.ball.x += game.ball.vx;
      game.ball.y += game.ball.vy;
      if (game.ball.y < game.ball.r || game.ball.y > 460 - game.ball.r) {
        game.ball.vy *= -1;
      }

      const leftHit = game.ball.x - game.ball.r <= 42 && game.ball.x > 28 && game.ball.y >= game.leftY && game.ball.y <= game.leftY + game.paddleH;
      const rightHit = game.ball.x + game.ball.r >= 718 && game.ball.x < 732 && game.ball.y >= game.rightY && game.ball.y <= game.rightY + game.paddleH;

      if (leftHit && game.ball.vx < 0) {
        game.ball.vx *= -1.03;
        game.ball.vy += (game.ball.y - (game.leftY + game.paddleH / 2)) * 0.05;
      }
      if (rightHit && game.ball.vx > 0) {
        game.ball.vx *= -1.03;
        game.ball.vy += (game.ball.y - (game.rightY + game.paddleH / 2)) * 0.05;
      }

      if (game.ball.x < -20) {
        game.cpuScore += 1;
        resetBall(1);
      }
      if (game.ball.x > 780) {
        game.playerScore += 1;
        resetBall(-1);
      }

      if (game.playerScore >= 5 || game.cpuScore >= 5) {
        game.over = true;
        drawPong();
        gameOver(game.playerScore > game.cpuScore ? "You win! 🎉" : "Good game!", `${game.playerScore} to ${game.cpuScore}`);
        return;
      }
    }

    drawPong();
    state.raf = requestAnimationFrame(loop);
  }

  loop();
}

// DINO RUN GAME
function startDino() {
  const groundY = 390;
  const game = {
    type: "dino",
    dino: { x: 90, y: groundY - 56, w: 48, h: 56, vy: 0 },
    cacti: [],
    gravity: 0.75,
    score: 0,
    speed: 6,
    over: false
  };
  state.game = game;

  game.keyHandler = event => {
    if (["Space", "ArrowUp", "KeyW"].includes(event.code)) {
      if (game.dino.y >= groundY - game.dino.h - 1) {
        game.dino.vy = -14;
      }
      event.preventDefault();
    }
  };
  document.addEventListener("keydown", game.keyHandler);

  function spawnCactus() {
    const tall = Math.random() > 0.55;
    game.cacti.push({
      x: 780,
      y: groundY - (tall ? 58 : 40),
      w: tall ? 28 : 34,
      h: tall ? 58 : 40,
      counted: false
    });
  }

  function drawDino() {
    drawBackground("Dino Run");
    ctx.strokeStyle = "rgba(75,103,160,.42)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(760, groundY);
    ctx.stroke();

    const dino = game.dino;
    ctx.fillStyle = "#2ecf89";
    ctx.fillRect(dino.x + 8, dino.y, 34, 38);
    ctx.fillRect(dino.x, dino.y + 22, 30, 26);
    ctx.fillRect(dino.x + 35, dino.y + 7, 13, 12);
    ctx.fillStyle = "#27324a";
    ctx.fillRect(dino.x + 33, dino.y + 8, 4, 4);
    ctx.fillStyle = "#2ecf89";
    ctx.fillRect(dino.x + 9, dino.y + 45, 8, 11);
    ctx.fillRect(dino.x + 29, dino.y + 45, 8, 11);

    game.cacti.forEach(cactus => {
      ctx.fillStyle = "#e9ad18";
      ctx.fillRect(cactus.x, cactus.y, cactus.w, cactus.h);
      ctx.fillRect(cactus.x - 8, cactus.y + 16, 10, 8);
      ctx.fillRect(cactus.x + cactus.w - 2, cactus.y + 25, 10, 8);
    });

    ctx.fillStyle = "#27324a";
    ctx.font = "900 19px Trebuchet MS";
    ctx.fillText(`Jumps: ${game.score}`, 630, 31);
  }

  function loop() {
    if (!state.game || state.game.type !== "dino") return;

    if (!state.paused && !game.over) {
      if (Math.random() < 0.012 + Math.min(game.score * 0.00025, 0.008) && game.cacti.length < 3) {
        spawnCactus();
      }

      game.dino.vy += game.gravity;
      game.dino.y = Math.min(game.dino.y + game.dino.vy, groundY - game.dino.h);
      if (game.dino.y >= groundY - game.dino.h) game.dino.vy = 0;

      game.cacti.forEach(cactus => {
        cactus.x -= game.speed;
        if (!cactus.counted && cactus.x + cactus.w < game.dino.x) {
          cactus.counted = true;
          game.score += 1;
          game.speed = Math.min(9, 6 + game.score * 0.11);
        }
      });
      game.cacti = game.cacti.filter(cactus => cactus.x > -60);

      const dino = game.dino;
      const hit = game.cacti.some(cactus =>
        dino.x + 5 < cactus.x + cactus.w &&
        dino.x + dino.w - 5 > cactus.x &&
        dino.y + 5 < cactus.y + cactus.h &&
        dino.y + dino.h > cactus.y + 4
      );

      if (hit) {
        game.over = true;
        drawDino();
        gameOver("Good jump!", `You passed ${game.score} cacti`);
        return;
      }
    }

    drawDino();
    state.raf = requestAnimationFrame(loop);
  }

  loop();
}

els.check.addEventListener("click", checkCode);
els.reveal.addEventListener("click", revealOne);
els.reset.addEventListener("click", resetLesson);
els.read.addEventListener("click", readLesson);
els.start.addEventListener("click", startSelectedGame);
els.pause.addEventListener("click", togglePause);
els.restart.addEventListener("click", startSelectedGame);

renderLesson();
