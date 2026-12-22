import { projectStar } from "./star.ts";

// Typeset the projected Curu mark in engineering words.
const terms = ("CURU LABS COMMIT BUILD TASK RUN BRANCH SESSION SHELL RUST AGENT TEST REVIEW " +
  "LOG DIFF PR WORKTREE CI HEAD MERGE HOST PATCH PLAN REPO BOT SYNC PUSH CODE TREE GIT " +
  "DEPLOY DESKTOP IDE CLI VIRTUAL QUEUE API RUNNER WORKSPACE SCRIPT EDIT HUB INPUT CLOUD " +
  "APPROVAL MCP TOOL SSH PROCESS TRACE SKILL OUTPUT CHECK 01 VBOT VCODER GO 00").split(" ");
const shortTerms = terms.filter(word => word.length <= 4);

const core = [
  { text: "AI", shift: 0, color: "#ffab55" },
  { text: "TASK", shift: 0, color: "#ffa048" },
  { text: "RUN CODE", shift: .3, color: "#ff9239" },
  { text: "BUILD TEST REVIEW", shift: 0, color: "#ff852f" },
  { text: "APPROVAL", shift: -.3, color: "#fc7f29" },
  { text: "PUSH", shift: -.4, color: "#f97726" },
  { text: "PR", shift: -.45, color: "#ed7023" },
];
const clamp = (x: number) => Math.max(0, Math.min(1, x));

// Fit a square into the space above the copy. Only the surrounding grid
// grows when more horizontal space becomes available.
function starFrame(width: number, height: number, copyTop = height * .7) {
  const small = width <= 760;
  const top = small ? 78 : Math.max(84, height * .105);
  const bottom = Math.max(top + 1, Math.min(copyTop, height * (small ? .66 : .7)));
  const radius = Math.min(width * .41, (bottom - top) * .47);
  return { top, bottom, radius };
}

export function typeset(width: number, height: number, pitch: number, step: number, copyTop?: number) {
  const tokens: { text: string; x: number; y: number; base: number; grain: number; light: number }[] = [];
  const active: { text: string; x: number; y: number; w: number; color: string }[] = [];
  const center = Math.round(width / 2);
  const { top, bottom, radius } = starFrame(width, height, copyTop);
  const yaw = .215, tilt = -.245;
  const star = projectStar(yaw, tilt);
  const cx = center + .03 * radius, cy = top + .53 * (bottom - top);
  const mid = Math.round(cy + radius * star.peak.y);
  const peakX = Math.round(cx + radius * star.peak.x);

  // Keep the scattered words still on redraw and pointer movement.
  let seed: number;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function pick(words: string[]) {
    return words[Math.floor(random() * words.length)];
  }

  // Use the same grain across one word, but sample the ridges at each letter.
  function word(text: string, x: number, y: number) {
    const base = .055 + random() * .072;
    const grain = random() < .10 ? .48 : .78 + random() * .44;
    const dx = (x - cx) / radius, dy = (y - cy) / radius;
    if (Math.abs(dx) > 1.16 || Math.abs(dy) > 1.12 || y < top || y > bottom) {
      tokens.push({ text, x, y, base, grain: 0, light: base });
      return;
    }
    const start = x - (text.length - 1) / 2 * pitch;
    for (let i = 0; i < text.length; i++) {
      const px = start + i * pitch;
      tokens.push({ text: text[i], x: px, y, base, grain, light: base });
    }
  }

  // Shorter words give the tapered tips a finer resolution.
  function wordAt(x: number, y: number) {
    const distance = Math.hypot(x - cx, y - cy) / radius;
    return pick(distance < 1.1 && distance > .6 ? shortTerms : terms);
  }

  for (let row = -Math.ceil(mid / step); mid + row * step < height + step; row++) {
    // Independent streams prevent extra words on one edge from reshuffling
    // the opposite side or the rows below it during a resize.
    const rowSeed = 7329 + Math.imul(row, 2654435761);
    seed = rowSeed;
    const y = mid + row * step;
    const highlight = core[row + Math.floor(core.length / 2)];
    const origin = Math.round(peakX + (highlight?.shift ?? (random() - .5) * 6) * pitch);
    const middle = highlight?.text ?? wordAt(origin, y);
    if (highlight) {
      const w = Math.round((middle.length + 1.1) * pitch);
      active.push({ text: middle, x: origin, y, w, color: highlight.color });
    } else {
      word(middle, origin, y);
    }

    for (const dir of [-1, 1]) {
      seed = rowSeed ^ (dir * 0x85ebca6b);
      let offset = middle.length / 2 + (highlight ? 1.35 : 1);
      const limit = dir < 0 ? origin : width - origin;
      while (offset * pitch < limit + pitch) {
        const text = wordAt(origin + dir * offset * pitch, y);
        const x = Math.round(origin + dir * (offset + text.length / 2) * pitch);
        word(text, x, y);
        offset += text.length + 1;
      }
    }
  }
  // Pivot around the orange peak. Only the illumination moves across the type.
  function relight(horizontal: number, vertical: number) {
    const model = horizontal || vertical ? projectStar(yaw + horizontal * .22, tilt - vertical * .18) : star;
    for (const token of tokens) {
      if (!token.grain) continue;
      const u = (token.x - peakX) / radius + model.peak.x;
      const v = (token.y - mid) / radius + model.peak.y;
      token.light = clamp(token.base + model.sample(u, v) * token.grain);
    }
  }
  relight(0, 0);
  return { center, tokens, active, relight };
}

export function drawWordField(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) return;
  const ctx = context;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let field: ReturnType<typeof typeset> | undefined;
  let frame = 0, rowHeight = 0;
  let mouseX = -500, mouseY = -500;
  let turnX = 0, turnY = 0, targetX = 0, targetY = 0;

  function layout() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return;
    // A pointer position from the previous viewport would leave the star tilted.
    if (frame) cancelAnimationFrame(frame);
    frame = turnX = turnY = targetX = targetY = 0;
    mouseX = mouseY = -500;
    const scale = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.scale(scale, scale);
    const heading = canvas.parentElement?.querySelector("h1");
    const copyTop = heading ? heading.getBoundingClientRect().top - canvas.getBoundingClientRect().top : undefined;
    const { radius } = starFrame(width, height, copyTop);
    const size = Math.min(12, Math.max(7, Math.round(radius / 28)));
    const step = Math.round(size * 1.42);
    rowHeight = step;
    ctx.font = size + 'px "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace';
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    field = typeset(width, height, ctx.measureText("M").width, step, copyTop);
    paint();
  }

  function paint() {
    if (!field) return;
    ctx.fillStyle = "#1d1f20";
    ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    ctx.fillStyle = "#fbfaf5";
    for (const { text, x, y, light } of field.tokens) {
      const distance = (x - mouseX) ** 2 + (y - mouseY) ** 2;
      ctx.globalAlpha = clamp(light + clamp(1 - distance / 10500) ** 3 * .35);
      ctx.fillText(text, x, y);
    }
    ctx.globalAlpha = 1;
    for (const { text, x, y, w, color } of field.active) {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x - w / 2), Math.round(y - rowHeight / 2), w, rowHeight - 2);
      ctx.fillStyle = "#191a1b";
      ctx.fillText(text, x, y);
    }
  }

  // Ease in and stop requesting frames once the star has settled.
  function animate() {
    const settled = Math.abs(turnX - targetX) + Math.abs(turnY - targetY) < .006;
    turnX = settled ? targetX : turnX + (targetX - turnX) * .24;
    turnY = settled ? targetY : turnY + (targetY - turnY) * .24;
    field?.relight(turnX, turnY);
    paint();
    frame = settled ? 0 : requestAnimationFrame(animate);
  }

  function move(x: number, y: number) {
    mouseX = x;
    mouseY = y;
    targetX = x < 0 ? 0 : 2 * clamp(x / canvas.clientWidth) - 1;
    targetY = y < 0 ? 0 : 2 * clamp(y / (canvas.clientHeight * .76)) - 1;
    if (!frame) frame = requestAnimationFrame(animate);
  }

  canvas.addEventListener("pointermove", e => {
    if (e.pointerType === "mouse" && !still.matches) move(e.offsetX, e.offsetY);
  });
  canvas.addEventListener("pointerleave", () => {
    if (mouseX >= 0) move(-500, -500);
  });
  still.addEventListener("change", () => {
    if (still.matches) {
      turnX = turnY = 0;
      move(-500, -500);
    }
  });
  new ResizeObserver(layout).observe(canvas);
}
