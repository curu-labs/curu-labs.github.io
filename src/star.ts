// The four cusps and curved rim come from the Curu mark. Each quadrant
// folds up to a single raised peak and down to a shallower back.
type Vertex = { x: number; y: number; z: number; scale: number };

// Keep the projection in model coordinates, independent of the viewport.
export function projectStar(yaw: number, tilt: number) {
  const sy = Math.sin(yaw), cy = Math.cos(yaw);
  const sx = Math.sin(tilt), cx = Math.cos(tilt);
  const roll = -.22, sr = Math.sin(roll), cr = Math.cos(roll);

  function project(x: number, y: number, z: number): Vertex {
    const v = y * cx - z * sx, depth = y * sx + z * cx;
    const u = x * cy + depth * sy;
    const w = depth * cy - x * sy;
    const scale = 1 / (1 - w / 3.5);
    return { x: (u * cr - v * sr) * scale, y: (u * sr + v * cr) * scale, z: w, scale };
  }

  const peak = project(0, 0, .4), back = project(0, 0, -.22);
  const faces: ReturnType<typeof triangle>[] = [];
  const lines: ReturnType<typeof segment>[] = [];
  for (let quadrant = 0; quadrant < 4; quadrant++) {
    const angle = quadrant * Math.PI / 2;
    const c = Math.cos(angle), s = Math.sin(angle);
    const segmentCount = 8;
    let previous = project(c, s, 0);
    lines.push(segment(peak, previous, 1));
    for (let k = 1; k <= segmentCount; k++) {
      const t = k / segmentCount, q = 1 - t;
      const x = q ** 3 + 3 * q * t * (.275 * q + .125 * t);
      const y = t ** 3 + 3 * q * t * (.275 * t + .125 * q);
      const point = project(c * x - s * y, s * x + c * y, 0);
      faces.push(triangle(peak, previous, point), triangle(back, point, previous));
      lines.push(segment(previous, point, .96));
      previous = point;
    }
  }

  function triangle(a: Vertex, b: Vertex, c: Vertex) {
    const ux = b.x - a.x, uy = b.y - a.y;
    const vx = c.x - a.x, vy = c.y - a.y;
    const area = ux * vy - uy * vx;
    // Surface normal in camera space, before perspective division.
    const ex = b.x / b.scale - a.x / a.scale, ey = b.y / b.scale - a.y / a.scale, ez = b.z - a.z;
    const fx = c.x / c.scale - a.x / a.scale, fy = c.y / c.scale - a.y / a.scale, fz = c.z - a.z;
    const nx = ey * fz - ez * fy, ny = ez * fx - ex * fz, nz = ex * fy - ey * fx;
    const diffuse = Math.max(0, (-.38 * nx - .75 * ny + .54 * nz) / Math.hypot(nx, ny, nz));
    const light = .13 + .64 * diffuse ** 2;
    return { a, b, c, ux, uy, vx, vy, area, light };
  }

  function segment(a: Vertex, b: Vertex, power: number) {
    const dx = b.x - a.x, dy = b.y - a.y;
    return { a, b, dx, dy, length: dx * dx + dy * dy, power };
  }

  function sample(x: number, y: number) {
    if (Math.abs(x) + Math.abs(y) > 1.55) return 0;
    let z = 0, light = 0;
    for (const f of faces) {
      if (f.area <= 0) continue;
      const dx = x - f.a.x, dy = y - f.a.y;
      const u = (dx * f.vy - dy * f.vx) / f.area;
      const v = (dy * f.ux - dx * f.uy) / f.area;
      if (u < 0 || v < 0 || u + v > 1) continue;
      const depth = f.a.scale * (1 - u - v) + f.b.scale * u + f.c.scale * v;
      if (depth > z) { z = depth; light = f.light; }
    }
    for (const line of lines) {
      const dx = x - line.a.x, dy = y - line.a.y;
      const t = Math.min(1, Math.max(0, (dx * line.dx + dy * line.dy) / line.length));
      const depth = line.a.scale * (1 - t) + line.b.scale * t;
      if (depth < z - .02) continue;
      const d2 = (dx - t * line.dx) ** 2 + (dy - t * line.dy) ** 2;
      if (d2 > .02) continue;
      const glow = 1.18 * line.power * Math.exp(-d2 / .00275);
      light = Math.max(light, glow);
    }
    return light;
  }
  return { peak, sample };
}
