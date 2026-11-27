### Lain

C++ and Python. Systems tooling, native Windows GUIs, game development, and the occasional full-stack service when the job needs a face.

```cpp
struct Engineer {
    std::string languages  = "C++20 / Python / TypeScript";
    std::string surfaces   = "Win32 + Direct3D 11 / IMGUI / Next.js";
    std::string discipline = "measure twice, ship once";
};
```

---

**What I build**

- Native Windows tooling — IMGUI/D3D11 interfaces, process and driver introspection, admin-level utilities with signed build pipelines
- Game development — engine-side work, modding, and the tooling around it
- Web services — Next.js + TypeScript, OAuth2, payment integration, deploy pipelines that survive free tiers
- Automation — Python and Node scripts that replace a folder of manual steps

**Currently**

Building **RIGGUARD** — an identity verification service for FiveM communities. A Next.js staff console backed by Discord OAuth2, paired with a signed C++ Windows checker. Private repo; the public footprint is the product, not the source.

**How I work**

- Read the binary before rewriting the source
- Numbers over adjectives — a measured 5/72 beats a claimed "clean"
- Builds must compile on the first pass, run on the target, and fail closed at the boundary

---

[rigguard.com](https://rigguard.onrender.com)