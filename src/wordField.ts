// Typeset a four-point star from the words used throughout the lab's projects.
const terms = ("CURU LABS COMMIT BUILD TASK RUN BRANCH SESSION SHELL RUST AGENT TEST REVIEW " +
  "LOG DIFF PR WORKTREE CI HEAD MERGE HOST PATCH PLAN REPO BOT SYNC PUSH CODE TREE GIT " +
  "DEPLOY DESKTOP IDE CLI VIRTUAL QUEUE API RUNNER WORKSPACE SCRIPT EDIT HUB INPUT CLOUD " +
  "APPROVAL MCP TOOL SSH PROCESS TRACE SKILL OUTPUT CHECK 01 VBOT VCODER GO 00").split(" ");
const shortTerms = terms.filter(t => t.length <= 3);

// Each strip steps along one of the two visible faces of the orange center.
const core = [
  { text: "AI TASK", shift: 1.1, color: "#ffab55" },
  { text: "WRITE CODE", shift: .4, color: "#ff9c43" },
  { text: "BUILD TEST", shift: -.6, color: "#ff9035" },
  { text: "CODE REVIEW", shift: -1, color: "#ff852f" },
  { text: "APPROVAL", shift: .3, color: "#fa7a26" },
  { text: "PUSH PR", shift: 1.05, color: "#ed7023" },
];
const clamp = (x: number) => Math.max(0, Math.min(1, x));

export function typeset(width: number, height: number, pitch: number, step: number, copyTop = height * .7) {
  const tokens: { text: string; x: number; y: number; light: number }[] = [];
  const active: { text: string; x: number; y: number; w: number; color: string }[] = [];
  const small = width <= 760;
  const center = Math.round(width / 2);
  // Keep both tips in the open space between the masthead and the headline.
  const top = small ? 78 : Math.max(84, height * .11);
  const bottom = Math.max(top + 2 * step, Math.min(copyTop, height * (small ? .65 : .71)));
  const mid = Math.round(top + (bottom - top) * .47);
  const ry = Math.min((bottom - top) * .45, width * .45);
  const rx = Math.min(width * .395, ry * (small ? 1.1 : 1.8));
  const tilt = .225, rise = .16;

  // Keep the scattered words still on redraw and pointer movement.
  let seed = 7329;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function pick(words: string[]) {
    return words[Math.floor(random() * words.length)];
  }

  // Map each word back onto a tilted star. The left and lower tips are
  // nearer the viewer, the right and upper tips recede into the page.
  function ink(x: number, y: number) {
    const dx = (x - center) / rx, dy = (y - mid) / ry;
    const a = dx + tilt * dy, b = dy + rise * dx;
    const z = Math.max(.4, 1 - tilt * rise - .1 * a + .065 * b);
    const u = Math.abs(a / z), v = Math.abs(b / z);
    const reach = Math.max(u, v);
    const base = .05 + random() * .08;
    if (reach > 1.32 || y < top || y >= bottom || x < width * .045 || x > width * .955) return base;

    // A concave profile around each arm, at least one row at the tips.
    const cross = Math.min(u, v);
    const halfRow = (u > v ? step / ry : pitch / rx) * .6 / z;
    const edge = cross - Math.max(halfRow, (1 - reach) / (1 + 4.3 * reach));
    if (edge <= 0 && reach <= 1) {
      // Angle the light across the ridge, keeping its crest continuous.
      const ridge = cross <= halfRow;
      const shadow = (u > v ? b : a) > 0;
      if (!ridge && random() < .16) return .14 + random() * .24;
      const light = ridge ? .94 : shadow ? .49 : .78;
      return clamp(light + random() * .24 + (z - .95) - .075 * reach);
    }
    const distance = Math.max(0, edge, reach - 1);
    const scatter = Math.exp(-5 * distance);
    return random() < .5 * scatter ? base + (.28 + .58 * random()) * scatter ** .36 : base;
  }

  for (let row = -Math.ceil(mid / step); mid + row * step < height + step; row++) {
    const y = mid + row * step;
    const dy = (y - mid) / ry;
    const highlight = core[row + Math.floor(core.length / 2)];
    // Center one word on the vertical ridge. Short words taper the ends.
    const shift = highlight ? highlight.shift * pitch : -tilt * dy * rx;
    const origin = Math.round(center + shift);
    const tip = Math.abs(dy) > .68 && Math.abs(dy) < 1.1;
    const middle = highlight?.text ?? pick(tip ? shortTerms : terms);
    if (highlight) {
      const w = Math.round((middle.length + 1.1) * pitch);
      active.push({ text: middle, x: origin, y, w, color: highlight.color });
    } else {
      tokens.push({ text: middle, x: origin, y, light: ink(origin, y) });
    }

    for (const dir of [-1, 1]) {
      let offset = middle.length / 2 + (highlight ? 1.35 : 1);
      const limit = dir < 0 ? origin : width - origin;
      while (offset * pitch < limit + pitch) {
        const nearTip = Math.abs(dy) < .3 && offset * pitch > rx * (small ? .55 : .7) && offset * pitch < rx * 1.12;
        const text = pick(nearTip ? shortTerms : terms);
        const x = Math.round(origin + dir * (offset + text.length / 2) * pitch);
        tokens.push({ text, x, y, light: ink(x, y) });
        offset += text.length + 1;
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
    const heading = canvas.parentElement?.querySelector("h1");
    const copyTop = heading ? heading.getBoundingClientRect().top - canvas.getBoundingClientRect().top : undefined;
    const field = typeset(width, height, ctx.measureText("M").width, step, copyTop);
    tokens = field.tokens;
    ctx.fillStyle = "#1d1f20";
    ctx.fillRect(0, 0, width, height);
    for (const { text, x, y, w, color } of field.active) {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x - w / 2), Math.round(y - step / 2), w, step - 2);
      ctx.fillStyle = "#191a1b";
      ctx.fillText(text, x, y);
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
      ctx.globalAlpha = clamp(light + clamp(1 - d / 13500) ** 3 * .54);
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
