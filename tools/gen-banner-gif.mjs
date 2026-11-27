import fs from "node:fs";
import { g } from "./font5x7.mjs";

const W = 640;
const H = 220;

const PAL = [
  [0x00, 0x00, 0x00],
  [0xff, 0xff, 0xff],
  [0xff, 0x8c, 0x00],
  [0x7f, 0xba, 0x00],
  [0x00, 0xa4, 0xef],
  [0xff, 0xb9, 0x00],
  [0x00, 0x54, 0xe3],
  [0x00, 0x30, 0x9c],
  [0xc0, 0xc0, 0xc0],
  [0x40, 0x40, 0x40],
  [0x0a, 0x2a, 0x6b],
  [0x8e, 0xa9, 0xdb],
  [0x1a, 0x1a, 0x1a],
  [0xf2, 0xf2, 0xf2],
  [0x2b, 0x2b, 0x2b],
  [0x00, 0x00, 0x00],
];

const BLACK = 0, WHITE = 1, ORANGE = 2, GREEN = 3, BLUE = 4, YELLOW = 5, LUNA = 6, TRACK = 10, PALE = 11;

function rect(buf, x, y, w, h, c) {
  for (let j = y; j < y + h; j++) {
    if (j < 0 || j >= H) continue;
    for (let i = x; i < x + w; i++) {
      if (i < 0 || i >= W) continue;
      buf[j * W + i] = c;
    }
  }
}

function text(buf, str, x, y, s, c) {
  let px = x;
  for (const ch of str) {
    const rows = g[ch];
    if (!rows) {
      px += 3 * s + s;
      continue;
    }
    for (let r = 0; r < 7; r++)
      for (let k = 0; k < rows[r].length; k++)
        if (rows[r][k] === "#") rect(buf, px + k * s, y + r * s, s, s, c);
    px += rows[0].length * s + s;
  }
}

function frame(i) {
  const buf = new Uint8Array(W * H).fill(BLACK);

  // XP flag — four panes, waving offset
  const bob = [0, 0, 0, 1, 1, 1, 0, 0, 0, -1, -1, -1, 0, 0, 1, 0][i];
  const fx = 231;
  const fy = 34 + bob;
  const pw = 84;
  const ph = 46;
  const gap = 10;
  const tilt = 6;

  rect(buf, fx, fy + tilt, pw, ph, ORANGE);
  rect(buf, fx + pw + gap, fy, pw, ph, GREEN);
  rect(buf, fx, fy + ph + gap + tilt, pw, ph, BLUE);
  rect(buf, fx + pw + gap, fy + ph + gap, pw, ph, YELLOW);


  text(buf, "Microsoft Windows XP", 194, 152, 2, WHITE);
  text(buf, "Professional", 248, 174, 2, PALE);

  // boot progress bar
  const tx = 200;
  const ty = 198;
  rect(buf, tx - 2, ty - 2, 244, 12, 9);
  rect(buf, tx, ty, 240, 8, TRACK);
  const lit = Math.min(3, Math.floor(i / 5) + 1);
  for (let b = 0; b < lit; b++) {
    const bx = tx + 6 + b * 78;
    rect(buf, bx, ty + 1, 68, 6, LUNA);
    rect(buf, bx, ty + 1, 68, 2, 11);
  }

  return buf;
}

function lzwEncode(indices, minCode) {
  const clear = 1 << minCode;
  const end = clear + 1;
  let codeSize = minCode + 1;
  let next = end + 1;
  let dict = new Map();

  const out = [];
  let cur = 0;
  let bits = 0;
  const emit = (code, size) => {
    cur |= code << bits;
    bits += size;
    while (bits >= 8) {
      out.push(cur & 0xff);
      cur >>>= 8;
      bits -= 8;
    }
  };

  emit(clear, codeSize);
  let prefix = indices[0];
  for (let i = 1; i < indices.length; i++) {
    const k = indices[i];
    const key = (prefix << 8) | k;
    const hit = dict.get(key);
    if (hit !== undefined) {
      prefix = hit;
      continue;
    }
    emit(prefix, codeSize);
    if (next < 4096) {
      dict.set(key, next++);
      if (next > 1 << codeSize && codeSize < 12) codeSize++;
    } else {
      emit(clear, codeSize);
      dict = new Map();
      codeSize = minCode + 1;
      next = end + 1;
    }
    prefix = k;
  }
  emit(prefix, codeSize);
  emit(end, codeSize);
  if (bits > 0) out.push(cur & 0xff);
  return out;
}

function block(bytes) {
  const parts = [];
  for (let i = 0; i < bytes.length; i += 255) {
    const chunk = bytes.slice(i, i + 255);
    parts.push(Buffer.from([chunk.length]), Buffer.from(chunk));
  }
  parts.push(Buffer.from([0]));
  return Buffer.concat(parts);
}

const frames = 16;
const delay = 8;
const chunks = [];

chunks.push(Buffer.from("GIF89a", "ascii"));
const lsd = Buffer.alloc(7);
lsd.writeUInt16LE(W, 0);
lsd.writeUInt16LE(H, 2);
lsd[4] = 0xf3;
lsd[5] = 0;
lsd[6] = 0;
chunks.push(lsd);
const pal = Buffer.alloc(48);
PAL.forEach((c, i) => {
  pal[i * 3] = c[0];
  pal[i * 3 + 1] = c[1];
  pal[i * 3 + 2] = c[2];
});
chunks.push(pal);
chunks.push(Buffer.from([0x21, 0xff, 0x0b]));
chunks.push(Buffer.from("NETSCAPE2.0", "ascii"));
chunks.push(Buffer.from([0x03, 0x01, 0x00, 0x00, 0x00]));

for (let f = 0; f < frames; f++) {
  const gce = Buffer.from([0x21, 0xf9, 0x04, 0x04, delay, 0x00, 0x00, 0x00]);
  chunks.push(gce);
  const id = Buffer.alloc(10);
  id[0] = 0x2c;
  id.writeUInt16LE(0, 1);
  id.writeUInt16LE(0, 3);
  id.writeUInt16LE(W, 5);
  id.writeUInt16LE(H, 7);
  id[9] = 0;
  chunks.push(id);
  chunks.push(Buffer.from([0x04]));
  chunks.push(block(lzwEncode(frame(f), 4)));
}

chunks.push(Buffer.from([0x3b]));

const gif = Buffer.concat(chunks);
fs.writeFileSync("assets/banner.gif", gif);
console.log("frames", frames, "bytes", gif.length, "dims", W + "x" + H);