<div align="center">
  <img src="./assets/banner.gif" alt="Lain — C++20, Python, Win32/D3D11, Next.js" width="100%" />
</div>

<br/>

<div align="center">
  <img src="./assets/pixel-intro.svg" alt="Native tooling, game systems, and the services around them." width="100%" />
</div>

<br/>

<div align="center">
  <img src="./assets/stack-titlebar.svg" alt="Tech Stack" width="720" />
</div>

<div align="center">
  <img src="./assets/icons/cplusplus.svg" width="64" alt="C++" />&nbsp;&nbsp;<img src="./assets/icons/python.svg" width="64" alt="Python" />&nbsp;&nbsp;<img src="./assets/icons/typescript.svg" width="64" alt="TypeScript" />&nbsp;&nbsp;<img src="./assets/icons/javascript.svg" width="64" alt="JavaScript" />&nbsp;&nbsp;<img src="./assets/icons/nextdotjs.svg" width="64" alt="Next.js" />&nbsp;&nbsp;<img src="./assets/icons/react.svg" width="64" alt="React" />

  <img src="./assets/icons/nodedotjs.svg" width="64" alt="Node.js" />&nbsp;&nbsp;<img src="./assets/icons/tailwindcss.svg" width="64" alt="Tailwind CSS" />&nbsp;&nbsp;<img src="./assets/icons/docker.svg" width="64" alt="Docker" />&nbsp;&nbsp;<img src="./assets/icons/linux.svg" width="64" alt="Linux" />&nbsp;&nbsp;<img src="./assets/icons/cmake.svg" width="64" alt="CMake" />&nbsp;&nbsp;<img src="./assets/icons/git.svg" width="64" alt="Git" />

  <img src="./assets/icons/windowsterminal.svg" width="64" alt="Win32" />&nbsp;&nbsp;<img src="./assets/icons/powershell.svg" width="64" alt="PowerShell" />&nbsp;&nbsp;<img src="./assets/icons/lua.svg" width="64" alt="Lua" />&nbsp;&nbsp;<img src="./assets/icons/postgresql.svg" width="64" alt="PostgreSQL" />&nbsp;&nbsp;<img src="./assets/icons/redis.svg" width="64" alt="Redis" />&nbsp;&nbsp;<img src="./assets/icons/gnubash.svg" width="64" alt="Bash" />
</div>

<br/>

<div align="center">
  <img src="./assets/system-window.svg" alt="System properties" width="720" />
</div>

<br/>

<div align="center">
  <img src="./assets/building-titlebar.svg" alt="Currently Building" width="720" />
</div>

**RIGGUARD** — native Win32 checker for FiveM identity verification. Statically linked,
admin manifest, `.text` SHA-256 self-pin. It reads the machine, assembles evidence, and
returns a signed report.

| Stage | Reads | Flags |
|---|---|---|
| PE structure | DOS/NT headers, section table, entry point, import directory, overlay, PDB path | packer sections (UPX, Themida, VMProtect), entropy > 7.4, entry-point anomalies, appended payloads |
| Import surface | resolved import names per module | `WriteProcessMemory`, `CreateRemoteThread`, `VirtualAllocEx`, `QueueUserAPC`, `NtMapViewOfSection`, `SetWindowsHookEx` |
| Process table | image path, signer, parent, staging directories | binaries running from `%TEMP%` / `%APPDATA%`, unsigned overlays, FiveM plugin sideloads |
| In-memory | `VirtualQueryEx` + `ReadProcessMemory` across the game's committed regions | injected regions, manual maps, foreign modules |
| Execution history | Prefetch, UserAssist, Shimcache, Amcache, BAM, SRUM, USN journal, MFT index, LNK, USB, recycle bin | what ran, when, from where — survives file deletion |
| Filesystem | drive roots, staging dirs, FiveM data / plugins / logs / dumps, ZIP archives, alternate data streams, file tails | loader drops, archived cheats, hidden streams |
| Runtime | TCP table, DNS cache, Defender posture, cleared event logs | beaconing, AV disabled, log tampering |
| Consensus | SHA-256 only, resolved server-side | multi-engine verdict on the hash — the file never leaves the machine |

Signed Microsoft and vendor binaries short-circuit the static heuristics. Indicators are
stored XOR-`0x5A`, hot rules arrive server-signed, and the report goes out HMAC-signed.

<div align="center">

[rigguard.onrender.com](https://rigguard.onrender.com)

</div>

<br/>

<div align="center">
  <img src="./assets/principles-titlebar.svg" alt="Operating Principles" width="720" />
</div>

<div align="center">

| | |
|:--|:--|
| **Read the binary** | before rewriting the source |
| **Measure, don't claim** | a measured `5/72` outranks a claimed "clean" |
| **Fail closed** | at the boundary, log the reason |
| **Ship once** | a build that compiles second try was designed wrong |

</div>

<br/>

<div align="center">
  <sub><code>$ whoami</code> → C++ / Python / TypeScript · systems, tooling, game development</sub>
</div>