import fs from "node:fs";

const G = (rows) => rows.split(" ");

const g = {
  A: G(".###. #...# #...# ##### #...# #...# #...#"),
  B: G("####. #...# #...# ####. #...# #...# ####."),
  C: G(".#### #.... #.... #.... #.... #.... .####"),
  D: G("####. #...# #...# #...# #...# #...# ####."),
  E: G("##### #.... #.... ####. #.... #.... #####"),
  F: G("##### #.... #.... ####. #.... #.... #...."),
  G: G(".#### #.... #.... #.### #...# #...# .####"),
  H: G("#...# #...# #...# ##### #...# #...# #...#"),
  I: G(".###. ..#.. ..#.. ..#.. ..#.. ..#.. .###."),
  J: G("..### ...#. ...#. ...#. ...#. #..#. .##.."),
  K: G("#...# #..#. #.#.. ##... #.#.. #..#. #...#"),
  L: G("#.... #.... #.... #.... #.... #.... #####"),
  M: G("#...# ##.## #.#.# #.#.# #...# #...# #...#"),
  N: G("#...# ##..# #.#.# #..## #...# #...# #...#"),
  O: G(".###. #...# #...# #...# #...# #...# .###."),
  P: G("####. #...# #...# ####. #.... #.... #...."),
  Q: G(".###. #...# #...# #...# #.#.# #..#. .##.#"),
  R: G("####. #...# #...# ####. #.#.. #..#. #...#"),
  S: G(".#### #.... #.... .###. ....# ....# ####."),
  T: G("##### ..#.. ..#.. ..#.. ..#.. ..#.. ..#.."),
  U: G("#...# #...# #...# #...# #...# #...# .###."),
  V: G("#...# #...# #...# #...# #...# .#.#. ..#.."),
  W: G("#...# #...# #...# #.#.# #.#.# ##.## #...#"),
  X: G("#...# #...# .#.#. ..#.. .#.#. #...# #...#"),
  Y: G("#...# #...# .#.#. ..#.. ..#.. ..#.. ..#.."),
  Z: G("##### ....# ...#. ..#.. .#... #.... #####"),
  a: G("..... ..... .###. ....# .#### #...# .####"),
  b: G("#.... #.... ####. #...# #...# #...# ####."),
  c: G("..... ..... .###. #.... #.... #.... .###."),
  d: G("....# ....# .#### #...# #...# #...# .####"),
  e: G("..... ..... .###. #...# ##### #.... .###."),
  f: G("..##. .#... ####. .#... .#... .#... .#..."),
  g: G("..... ..... .#### #...# .#### ....# .###."),
  h: G("#.... #.... ####. #...# #...# #...# #...#"),
  i: G("..#.. ..... .##.. ..#.. ..#.. ..#.. .###."),
  j: G("...#. ..... ..##. ...#. ...#. #..#. .##.."),
  k: G("#.... #.... #..#. #.#.. ##... #.#.. #..#."),
  l: G(".##.. ..#.. ..#.. ..#.. ..#.. ..#.. .###."),
  m: G("..... ..... ##.#. #.#.# #.#.# #.#.# #...#"),
  n: G("..... ..... ####. #...# #...# #...# #...#"),
  o: G("..... ..... .###. #...# #...# #...# .###."),
  p: G("..... ..... ####. #...# ####. #.... #...."),
  q: G("..... ..... .#### #...# .#### ....# ....#"),
  r: G("..... ..... #.##. ##... #.... #.... #...."),
  s: G("..... ..... .#### #.... .###. ....# ####."),
  t: G(".#... .#... ####. .#... .#... .#... ..##."),
  u: G("..... ..... #...# #...# #...# #...# .####"),
  v: G("..... ..... #...# #...# #...# .#.#. ..#.."),
  w: G("..... ..... #...# #...# #.#.# #.#.# .#.#."),
  x: G("..... ..... #...# .#.#. ..#.. .#.#. #...#"),
  y: G("..... ..... #...# #...# .#### ....# .###."),
  z: G("..... ..... ##### ...#. ..#.. .#... #####"),
  "0": G(".###. #...# #..## #.#.# ##..# #...# .###."),
  "1": G("..#.. .##.. ..#.. ..#.. ..#.. ..#.. .###."),
  "2": G(".###. #...# ....# ...#. ..#.. .#... #####"),
  "3": G("####. ....# ....# .###. ....# ....# ####."),
  "4": G("...#. ..##. .#.#. #..#. ##### ...#. ...#."),
  "5": G("##### #.... ####. ....# ....# #...# .###."),
  "6": G("..##. .#... #.... ####. #...# #...# .###."),
  "7": G("##### ....# ...#. ..#.. .#... .#... .#..."),
  "8": G(".###. #...# #...# .###. #...# #...# .###."),
  "9": G(".###. #...# #...# .#### ....# ...#. .##.."),
  ",": G("..... ..... ..... ..... ..... ..##. .##.."),
  ".": G("..... ..... ..... ..... ..... ..... ..##."),
  "-": G("..... ..... ..... .###. ..... ..... ....."),
  "/": G("....# ....# ...#. ..#.. .#... #.... #...."),
  "'": G("..#.. ..#.. ..... ..... ..... ..... ....."),
  "(": G("...#. ..#.. .#... .#... .#... ..#.. ...#."),
  ")": G(".#... ..#.. ...#. ...#. ...#. ..#.. .#..."),
  ":": G("..... ..##. ..##. ..... ..##. ..##. ....."),
  "!": G("..#.. ..#.. ..#.. ..#.. ..#.. ..... ..#.."),
  "·": G("..... ..... ..... ..#.. ..... ..... ....."),
  "—": G("..... ..... ..... ##### ..... ..... ....."),
  "+": G("..... ..#.. ..#.. ##### ..#.. ..#.. ....."),
  " ": G("... ... ... ... ... ... ..."),
};

const W = 720;
const PAD = 32;
const sx = (v) => Math.round(v * 100) / 100;

function glyphRects(str, x, y, s) {
  const out = [];
  let px = x;
  for (const ch of str) {
    const rows = g[ch];
    const cw = rows ? rows[0].length : 3;
    if (!rows) {
      px += cw * s + s;
      continue;
    }
    for (let r = 0; r < 7; r++) {
      let start = -1;
      for (let c = 0; c <= cw; c++) {
        const on = c < cw && rows[r][c] === "#";
        if (on && start < 0) start = c;
        if (!on && start >= 0) {
          out.push(
            `<rect x="${sx(px + start * s)}" y="${sx(y + r * s)}" width="${(c - start) * s}" height="${s}"/>`
          );
          start = -1;
        }
      }
    }
    px += cw * s + s;
  }
  return out;
}

function draw(parts, str, x, y, s, color, shadow) {
  if (shadow) parts.push(`<g fill="${shadow}">${glyphRects(str, x + s, y + s, s).join("")}</g>`);
  parts.push(`<g fill="${color}">${glyphRects(str, x, y, s).join("")}</g>`);
}

function wrap(str, maxChars) {
  const out = [];
  let line = "";
  for (const word of str.split(" ")) {
    if ((line + " " + word).trim().length > maxChars && line) {
      out.push(line);
      line = word;
    } else line = (line ? line + " " : "") + word;
  }
  if (line) out.push(line);
  return out;
}

function ground(parts, y) {
  const bw = 32;
  const bh = 18;
  for (let row = 0; row < 2; row++) {
    const ry = y + row * bh;
    const off = row % 2 ? -bw / 2 : 0;
    for (let i = 0; i * bw + off < W; i++) {
      const x = i * bw + off;
      parts.push(
        `<g><rect x="${x}" y="${ry}" width="${bw}" height="${bh}" fill="${row ? "#A8430A" : "#C84C0C"}"/><rect x="${x}" y="${ry}" width="${bw}" height="2" fill="#E8743A"/><rect x="${x}" y="${ry + bh - 2}" width="${bw}" height="2" fill="#6E2A08"/><path d="M${x + bw / 2} ${ry}v${bh}M${x} ${ry + bh}h${bw}" stroke="#5C1E04" stroke-width="1.5"/></g>`
      );
    }
  }
}

function blockIcon(parts, x, y, size, glyph, label) {
  parts.push(
    `<g><rect x="${x}" y="${y}" width="${size}" height="${size}" fill="#E39B1C" stroke="#8A5306" stroke-width="2"/><rect x="${x + 2}" y="${y + 2}" width="${size - 4}" height="3" fill="#F7C45A"/><rect x="${x + 2}" y="${y + size - 5}" width="${size - 4}" height="3" fill="#B36F0E"/>${[[5, 5], [size - 5, 5], [5, size - 5], [size - 5, size - 5]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="1.4" fill="#8A5306"/>`).join("")}<text x="${x + size / 2}" y="${y + size / 2 + 6}" text-anchor="middle" font-family="Tahoma, Verdana, sans-serif" font-size="${Math.round(size * 0.58)}" font-weight="700" fill="#FFFFFF">${label ?? glyph}</text></g>`
  );
}

function coin(parts, cx, cy, r) {
  parts.push(
    `<g><ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 1.32}" fill="#FBD000" stroke="#9A6A00" stroke-width="2"/><rect x="${cx - r * 0.22}" y="${cy - r * 0.72}" width="${r * 0.44}" height="${r * 1.44}" fill="#E0A800"/></g>`
  );
}

function pipe(parts, x, y, h, w = 56) {
  const bodyW = w - 12;
  const bx = x + 6;
  const rim = 18;
  parts.push(
    `<g>
    <rect x="${bx}" y="${y + rim - 2}" width="${bodyW}" height="${h - rim + 2}" fill="#2E9E1E" stroke="#0B3D05" stroke-width="1.5"/>
    <rect x="${bx + 3}" y="${y + rim + 1}" width="7" height="${h - rim - 4}" fill="#86E86A"/>
    <rect x="${bx + bodyW - 10}" y="${y + rim + 1}" width="7" height="${h - rim - 4}" fill="#14640B"/>
    <rect x="${x}" y="${y}" width="${w}" height="${rim}" fill="#39B629" stroke="#0B3D05" stroke-width="1.5"/>
    <rect x="${x + 4}" y="${y + 3}" width="8" height="${rim - 6}" fill="#86E86A"/>
    <rect x="${x + w - 12}" y="${y + 3}" width="8" height="${rim - 6}" fill="#14640B"/>
  </g>`
  );
}

// ---------- hero block ----------
{
  const parts = [];
  const heading = ["NATIVE TOOLING ·", "GAME SYSTEMS"];
  const HS = 4;
  const HLH = 7 * HS + 12;

  const body =
    "I write C++ that has to survive contact with a real machine — IMGUI/D3D11 interfaces, process and driver introspection, signed Windows builds — and TypeScript services that have to survive contact with real users.";
  const BS = 2;
  const BLH = 7 * BS + 8;
  const lines = wrap(body, 51);

  const top = PAD + 8;
  const bodyTop = top + heading.length * HLH + 14;
  const gy = bodyTop + lines.length * BLH + 22;
  const H = gy + 36 + 6;

  heading.forEach((t, i) => draw(parts, t, PAD, top + i * HLH, HS, "#FFFFFF", "#0A0A0A"));
  lines.forEach((t, i) => draw(parts, t, PAD, bodyTop + i * BLH, BS, "#EDEAE0", "#000000"));
  blockIcon(parts, W - PAD - 34, top + 6, 32, "?");
  coin(parts, W - PAD - 72, top + HLH - 4, 9);
  ground(parts, gy);

  fs.writeFileSync(
    "assets/pixel-intro.svg",
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Native tooling, game systems, and the services around them.">\n${parts.join("\n")}\n</svg>`
  );
  console.log("intro", H, lines.length);
}

// ---------- project block ----------
{
  const parts = [];
  const body =
    "RIGGUARD — identity verification for FiveM communities. A Next.js staff console over Discord OAuth2, paired with a signed C++ Windows checker. Risk-scored profiles, single-use PINs, and engine consensus on every submitted binary.";
  const BS = 2;
  const BLH = 7 * BS + 8;
  const lines = wrap(body, 51);
  const top = PAD - 14;
  const H = top + lines.length * BLH + 20;

  lines.forEach((t, i) => draw(parts, t, PAD, top + i * BLH, BS, "#EDEAE0", "#000000"));
  coin(parts, W - PAD - 30, top + 6, 7);
  pipe(parts, W - PAD - 52, top + BLH - 26, 74, 50);

  fs.writeFileSync(
    "assets/pixel-project.svg",
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="RIGGUARD — identity verification for FiveM communities.">\n${parts.join("\n")}\n</svg>`
  );
  console.log("project", H, lines.length);
}