import fs from "node:fs";
import path from "node:path";

const OUT = "assets/icons";
fs.mkdirSync(OUT, { recursive: true });

const icons = [
  ["cplusplus", "C++"],
  ["python", "Py"],
  ["typescript", "TS"],
  ["javascript", "JS"],
  ["nextdotjs", "Next"],
  ["react", "React"],
  ["nodedotjs", "Node"],
  ["tailwindcss", "Tail"],
  ["docker", "Docker"],
  ["linux", "Linux"],
  ["cmake", "CMake"],
  ["git", "Git"],
  ["windowsterminal", "Win32"],
  ["lua", "Lua"],
  ["postgresql", "PgSQL"],
  ["redis", "Redis"],
  ["powershell", "PS"],
  ["gnubash", "Bash"],
];

const T = 96;
const L = 48;

function tile(slug, label, inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${T}" height="${T}" viewBox="0 0 ${T} ${T}" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="b" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4A9EFF"/>
      <stop offset="0.48" stop-color="#1F6FE0"/>
      <stop offset="0.52" stop-color="#0E5AC8"/>
      <stop offset="1" stop-color="#083F96"/>
    </linearGradient>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="1" stdDeviation="0.6" flood-color="#001A45" flood-opacity="0.55"/>
    </filter>
  </defs>
  <rect x="0.5" y="0.5" width="${T - 1}" height="${T - 1}" rx="7" fill="url(#b)" stroke="#052E6E"/>
  <rect x="1.5" y="1.5" width="${T - 3}" height="44" rx="6" fill="url(#g)"/>
  <rect x="1.5" y="1.5" width="${T - 3}" height="${T - 3}" rx="6" fill="none" stroke="#FFFFFF" stroke-opacity="0.35"/>
${inner}
</svg>`;
}

const failed = [];

const custom = {
  windowsterminal:
    "M0 3.449L9.75 2.1v9.451H0M10.949 1.949L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801",
  powershell:
    "M2.6 4.5h18.8c.8 0 1.4.6 1.4 1.4v12.2c0 .8-.6 1.4-1.4 1.4H2.6c-.8 0-1.4-.6-1.4-1.4V5.9c0-.8.6-1.4 1.4-1.4zm1.5 3.2l5.6 4.9-5.6 4.9h2.3l5.6-4.9-5.6-4.9H4.1zm7.3 10.6h6.1",
};

for (const [slug, label] of icons) {
  let inner = "";
  if (custom[slug]) {
    const fill = slug === "powershell" ? "#FFFFFF" : "#FFFFFF";
    inner = `  <g transform="translate(${(T - L) / 2} ${(T - L) / 2}) scale(${L / 24})" filter="url(#s)">
    <path d="${custom[slug]}" fill="${fill}" fill-opacity="0.18"/>
    <path d="${custom[slug]}" fill="none" stroke="#FFFFFF" stroke-width="1.6" stroke-linejoin="round"/>
  </g>`;
    fs.writeFileSync(path.join(OUT, `${slug}.svg`), tile(slug, label, inner));
    continue;
  }
  try {
    const res = await fetch(`https://cdn.simpleicons.org/${slug}/ffffff`);
    if (!res.ok) throw new Error(String(res.status));
    const svg = await res.text();
    const paths = [...svg.matchAll(/<path[^>]*d="([^"]+)"[^>]*\/?>/g)].map((m) => m[1]);
    if (!paths.length) throw new Error("no path");
    inner = `  <g transform="translate(${(T - L) / 2} ${(T - L) / 2}) scale(${L / 24})" filter="url(#s)">
${paths.map((d) => `    <path d="${d}" fill="#FFFFFF"/>`).join("\n")}
  </g>`;
  } catch (e) {
    failed.push(`${slug}: ${e.message}`);
    const size = label.length > 4 ? 15 : label.length > 3 ? 18 : 21;
    inner = `  <text x="${T / 2}" y="${T / 2 + size * 0.36}" text-anchor="middle" font-family="Tahoma, Verdana, sans-serif" font-size="${size}" font-weight="700" fill="#FFFFFF" filter="url(#s)">${label}</text>`;
  }
  fs.writeFileSync(path.join(OUT, `${slug}.svg`), tile(slug, label, inner));
}

// XP window title bar — one per section
function titlebar(w, label, file) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="34" viewBox="0 0 ${w} 34" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5AA6FF"/>
      <stop offset="0.45" stop-color="#2372E0"/>
      <stop offset="0.5" stop-color="#0B57C2"/>
      <stop offset="1" stop-color="#08439B"/>
    </linearGradient>
    <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="${w}" height="34" rx="6" fill="url(#tb)" stroke="#052E6E"/>
  <rect x="1" y="1" width="${w - 2}" height="15" rx="5" fill="url(#sh)"/>
  <text x="14" y="22" font-family="Tahoma, Verdana, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF">${label}</text>
  <g stroke="#FFFFFF" stroke-opacity="0.55" fill="none">
    <rect x="${w - 58}" y="13" width="9" height="9"/>
    <path d="M${w - 38} 22h9" stroke-width="2"/>
  </g>
  <g>
    <rect x="${w - 83}" y="8" width="19" height="19" rx="3" fill="#E85D4A" stroke="#F3B0A4"/>
    <path d="M${w - 78} 13l9 9M${w - 69} 13l-9 9" stroke="#FFFFFF" stroke-width="1.8"/>
  </g>
</svg>`;
  fs.writeFileSync(`assets/${file}.svg`, svg);
}

titlebar(720, "Tech Stack", "stack-titlebar");
titlebar(720, "Currently Building", "building-titlebar");
titlebar(720, "Operating Principles", "principles-titlebar");

// XP dialog — vague system panel instead of public counters
function blocks(x, y, groups = 3, n = 4) {
  let s = "";
  for (let g = 0; g < groups; g++) {
    for (let i = 0; i < n; i++) {
      s += `<rect x="${x + g * (n * 18 + 14) + i * 18}" y="${y}" width="13" height="9" fill="#8A8A7E"/>`;
    }
  }
  return s;
}

const dialog = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="212" viewBox="0 0 720 212" role="img" aria-label="System properties">
  <defs>
    <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5AA6FF"/>
      <stop offset="0.45" stop-color="#2372E0"/>
      <stop offset="0.5" stop-color="#0B57C2"/>
      <stop offset="1" stop-color="#08439B"/>
    </linearGradient>
    <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="btn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FDFDFB"/>
      <stop offset="0.5" stop-color="#F2F0E7"/>
      <stop offset="0.51" stop-color="#E4E0D2"/>
      <stop offset="1" stop-color="#D5D0BE"/>
    </linearGradient>
  </defs>

  <rect x="1" y="1" width="718" height="210" rx="6" fill="#ECE9D8" stroke="#0A246A" stroke-width="1.5"/>
  <path d="M1 31h718" stroke="#0A246A"/>

  <rect x="2" y="2" width="716" height="29" rx="5" fill="url(#tb)"/>
  <rect x="3" y="3" width="714" height="13" rx="4" fill="url(#sh)"/>
  <text x="14" y="22" font-family="Tahoma, Verdana, sans-serif" font-size="12.5" font-weight="700" fill="#FFFFFF">System Properties</text>
  <g stroke="#FFFFFF" stroke-opacity="0.6" fill="none">
    <rect x="662" y="12" width="9" height="9"/>
    <path d="M682 21h9" stroke-width="2"/>
  </g>
  <g>
    <rect x="637" y="7" width="19" height="19" rx="3" fill="#E85D4A" stroke="#F3B0A4"/>
    <path d="M642 12l9 9M651 12l-9 9" stroke="#FFFFFF" stroke-width="1.8"/>
  </g>

  <path d="M14 40h692M14 40v22M706 40v22" stroke="#C8C4B4"/>
  <text x="22" y="56" font-family="Tahoma, Verdana, sans-serif" font-size="11" fill="#1F1F1F">General</text>
  <path d="M15 62h694" stroke="#C8C4B4"/>

  <g font-family="Tahoma, Verdana, sans-serif" font-size="11" fill="#3A3A36">
    <text x="26" y="88">Operator</text>
    <text x="26" y="116">Build status</text>
    <text x="26" y="144">Signature</text>
    <text x="26" y="172">Uptime</text>
  </g>
  <g font-family="Tahoma, Verdana, sans-serif" font-size="11" font-weight="700" fill="#1F1F1F">
    <text x="250" y="88">LAIN</text>
    <text x="266" y="116">OPERATIONAL</text>
    <text x="250" y="172">CONTINUOUS</text>
  </g>
  <circle cx="257" cy="112" r="3.6" fill="#3FA33F" stroke="#2C7A2C"/>
  ${blocks(250, 137)}
  <path d="M15 184h694" stroke="#D6D2C2"/>

  <g>
    <rect x="521" y="188" width="82" height="21" rx="3" fill="url(#btn)" stroke="#7A8CA6"/>
    <rect x="522" y="189" width="80" height="19" rx="2" fill="none" stroke="#FFFFFF" stroke-opacity="0.8"/>
    <text x="562" y="203" text-anchor="middle" font-family="Tahoma, Verdana, sans-serif" font-size="11" fill="#1F1F1F">OK</text>
    <rect x="612" y="188" width="86" height="21" rx="3" fill="url(#btn)" stroke="#7A8CA6"/>
    <rect x="613" y="189" width="84" height="19" rx="2" fill="none" stroke="#FFFFFF" stroke-opacity="0.8"/>
    <text x="655" y="203" text-anchor="middle" font-family="Tahoma, Verdana, sans-serif" font-size="11" fill="#1F1F1F">Cancel</text>
  </g>
</svg>`;
fs.writeFileSync("assets/system-window.svg", dialog);

console.log("icons:", fs.readdirSync(OUT).length, "| fallback:", failed.join(", ") || "none");