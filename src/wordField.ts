// Typeset a four-point star from the words used throughout the lab's projects.
const terms = ("CURU LABS COMMIT BUILD TASK RUN BRANCH SESSION SHELL RUST AGENT TEST REVIEW " +
  "LOG DIFF PR WORKTREE CI HEAD MERGE HOST PATCH PLAN REPO BOT SYNC PUSH CODE TREE GIT " +
  "DEPLOY DESKTOP IDE CLI VIRTUAL QUEUE API RUNNER WORKSPACE SCRIPT EDIT HUB INPUT CLOUD " +
  "APPROVAL MCP TOOL SSH PROCESS TRACE SKILL OUTPUT CHECK 01 VBOT VCODER GO 00").split(" ");
const core = ["AI", "TASK", "WRITE CODE", "BUILD TEST REVIEW", "APPROVAL", "PUSH", "PR"];
const clamp = (x: number) => Math.max(0, Math.min(1, x));

export function typeset(width: number, height: number, pitch: number, step: number) {
  const tokens: { text: string; x: number; y: number; light: number }[] = [];
  const active: { text: string; y: number; w: number }[] = [];
  const small = width < 761;
  const center = Math.round(width * .515);
  const mid = Math.round(height * (small ? .37 : .43));
  const extentX = Math.min(width * .54, height * .96);
  const extentY = height * (small ? .285 : .38);

  // Use the same seed so moving the pointer or reloading won't reshuffle the field.
  let seed = 7329;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function token(text: string, x: number, y: number) {
    const u = (x - center) / extentX;
    const v = (y - mid) / extentY;
    const radius = Math.hypot(u, v);
    const distance = Math.sqrt(Math.abs(u)) + Math.sqrt(Math.abs(v));
    const ray = Math.min(Math.abs(v + u * .07), Math.abs(u - v * .045));
    const cross = Math.exp(-ray * 10) * clamp(1.12 - radius);
    const star = clamp((1.08 - distance) * 2.5);
    const dust = clamp(1.08 - radius) * (.24 + .25 * Math.cos(9 * u - 3 * v));
    const energy = clamp(.75 * cross + .65 * star + dust + .09);
    const spark = random() < energy * .82 ? (.4 + .6 * random()) * clamp(energy * 2.7) : 0;
    const base = .05 + random() * .074;
    const edge = clamp((1.14 - radius) * 4);
    tokens.push({text, x: Math.round(x), y, light: clamp(base + (spark + .12 * energy) * edge)});
  }

  for (let row = -Math.ceil(mid / step); mid + row * step < height + step; row++) {
    const y = mid + row * step;
    const highlight = core[row + Math.floor(core.length / 2)];
    const middle = highlight ?? terms[Math.floor(random() * terms.length)];
    const x = center + (highlight ? 0 : (random() - .5) * pitch * 5);
    if (highlight) active.push({ text: highlight, y, w: Math.round((middle.length + 1.1) * pitch) });
    else token(middle, x, y);
    for (const dir of [-1, 1]) {
      let offset = (middle.length / 2 + (highlight ? 1.35 : 1)) * pitch;
      while (offset < width * .56 + 70) {
        const word = terms[Math.floor(random() * terms.length)];
        const half = word.length * pitch / 2;
        token(word, x + dir * (offset + half), y);
        offset += half * 2 + pitch;
      }
    }
  }
  return { center, tokens, active };
}

export function drawWordField(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) return;
  const ctx = context;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let tokens: ReturnType<typeof typeset>["tokens"] = [];
  let frame = 0, rowHeight = 0;
  let mouseX = -500, mouseY = -500, lastX = -500, lastY = -500;

  function layout() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return;
    const scale = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.scale(scale, scale);
    const size = Math.min(13, Math.max(8, Math.round(width / 126)));
    const step = Math.round(size * 1.55);
    rowHeight = step;
    ctx.font = size + 'px "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace';
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    const field = typeset(width, height, ctx.measureText("M").width, step);
    tokens = field.tokens;
    ctx.fillStyle = "#1d1f20";
    ctx.fillRect(0, 0, width, height);
    for (const { text, y, w } of field.active) {
      ctx.fillStyle = "#ff852f";
      ctx.fillRect(Math.round(field.center - w / 2), Math.round(y - step / 2), w, step - 2);
      ctx.fillStyle = "#191a1b";
      ctx.fillText(text, field.center, y);
    }
    paint(true);
  }

  // Only re-ink individual words within reach of the pointer. No loop when idle.
  function paint(full = false) {
    for (const { text, x, y, light } of tokens) {
      const d = (x - mouseX) ** 2 + (y - mouseY) ** 2;
      if (!full) {
        if (d > 13500 && (x - lastX) ** 2 + (y - lastY) ** 2 > 13500) continue;
        ctx.fillStyle = "#1d1f20";
        const width = ctx.measureText(text).width;
        ctx.fillRect(x - width / 2 - 1, y - Math.floor(rowHeight / 2), width + 2, rowHeight);
      }
      ctx.fillStyle = "#fbfaf5";
      ctx.globalAlpha = clamp(light + clamp(1 - d / 13500) ** 3 * .86);
      ctx.fillText(text, x, y);
      ctx.globalAlpha = 1;
    }
    lastX = mouseX;
    lastY = mouseY;
  }

  function move(x: number, y: number) {
    mouseX = x;
    mouseY = y;
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; paint(); });
  }
  canvas.addEventListener("pointermove", e => {
    if (e.pointerType === "mouse" && !still.matches) move(e.offsetX, e.offsetY);
  });
  canvas.addEventListener("pointerleave", () => move(-500, -500));
  new ResizeObserver(layout).observe(canvas);
}
