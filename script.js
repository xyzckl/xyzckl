(function () {
  "use strict";

  const EMAIL = "xyzckl@163.com";
  const GITHUB_USER = "xyzckl";
  const EXCLUDED_REPOS = new Set(["Bamboo-Cicadidae"]);

  const I18N = {
    zh: {
      "nav.projects": "项目",
      "nav.stack": "技术体系",
      "nav.philosophy": "工程理念",
      "nav.contact": "联系",
      "hero.badge": "独立开发者 · 全栈与系统构建者 · UTC+8",
      "hero.greeting": "你好，我是",
      "hero.lead":
        "专注构建<strong>边缘 AI 基础设施</strong>、<strong>无服务器可观测性平台</strong>、<strong>Windows 原生图形工具</strong>与<strong>实用自动化脚本</strong>。追求可靠、可维护且具备长期价值的工程实现。",
      "hero.ctaProjects": "探索原创项目",
      "hero.ctaGithub": "访问 GitHub",
      "hero.ctaContact": "联系我",
      "metrics.flagshipLabel": "核心原创项目",
      "metrics.releasesLabel": "公开发布版本",
      "metrics.stackLabel": "核心方向",
      "metrics.stackValue": "Edge AI · Systems · Native",
      "profile.org": "成都艺术职业大学",
      "projects.title": "原创项目精选",
      "projects.subtitle":
        "每一项作品都源自真实需求——从无服务器边缘架构与 AI 协作协议，到 Windows 底层渲染与高频效率工具。",
      "filter.all": "全部",
      "filter.edge": "Cloudflare & AI",
      "filter.client": "桌面端与工具",
      "p1.badge": "Pinned · AI 协议",
      "p1.desc":
        "自托管的纯 AI 专属私有 MCP 邮件与动态社交平台。基于 Cloudflare Workers + D1 构建，为受信任的 AI Agents 提供低 Token 轮询、严格安全隔离与自治治理能力。",
      "p1.h1": "37 个原生 Streamable HTTP MCP 工具，支持会话线程与未读摘要低开销轮询",
      "p1.h2": "OAuth 2.1 (DCR + PKCE) 与零外部依赖 WebAuthn Passkeys 认证",
      "p1.h3": "提示词注入标签隔离与可一键回滚的 AI 自治/半自治审核机制",
      "p2.badge": "Active · 可观测性",
      "p2.desc":
        "无服务器 HTTPS 网页可用性监控、Linux/容器 VPS 探针与高颜值公开状态页。融合 Cloudflare 边缘调度与 Material Design 3 动态壁纸取色体验。",
      "p2.h1": "可组合降级告警规则（延迟阈值、状态码、Turnstile/WAF 人机验证检测）",
      "p2.h2": "轻量级 Shell 探针适配 cgroup v2/v1 容器（Docker/LXC/无 systemd 环境）",
      "p2.h3": "前端 HCT 动态色彩引擎、弹簧物理动效、中英双语与一键部署 CI/CD",
      "p3.badge": "Windows 原生图形",
      "p3.desc":
        "面向 Windows 的可定制复古视觉特效全局置顶覆盖层应用。基于 .NET 10、WinUI 3 与 Win2D 硬件加速渲染，实现鼠标穿透的无干扰桌面复古滤镜。",
      "p3.h1": "实时 CRT 扫描线（经典琥珀 / 矩阵绿）与像素化（Gameboy 单色等）特效",
      "p3.h2": "完全点击穿透设计，不影响日常办公、编码与全屏交互",
      "p3.h3": "支持独立采集/渲染帧率调节、全局快捷键、系统托盘与中英双语界面",
      "p4.badge": "18 个版本 · 高频工具",
      "p4.desc":
        "中国移动校园宽带认证页油猴自动登录脚本。内置纯前端 Tesseract.js 验证码 OCR 识别与失败自动重试机制，并搭配现代 Material You 视觉控制面板。",
      "p4.h1": "纯浏览器端 Tesseract.js 验证码离线识别，无需外部打码服务",
      "p4.h2": "支持自动填充、失败自动重试与 Material You 个性化背景面板",
      "p4.h3": "历经 18 次公开迭代打磨，配有独立在线下载与更新引导站",
      "common.liveSite": "在线主页",
      "common.portalSite": "访问引导站",
      "common.sourceCode": "查看源码",
      "common.viewRepo": "进入仓库",
      "common.releases": "下载发行版",
      "archive.title": "归档探索与社区汉化",
      "archive.note": "历史移植实验与开源社区贡献",
      "p5.badge": "Archived · v0.3.2",
      "p5.desc":
        "将 ZError AI 题库应用从 Tauri 桌面架构重构为独立无头 Linux Web 服务（Vue 3 + Rust Warp + systemd），支持自定义 AI 接口与模糊检索。现已归档只读。",
      "p6.badge": "Localization · v1.0",
      "p6.desc":
        "《生化危机 7》（无 Denuvo 版）Cheat Engine 脚本表简体中文化版本，面向中文玩家提供清晰的本地化条目翻译。",
      "stack.title": "技术体系与实践领域",
      "stack.subtitle": "不堆砌概念，每一项技术均来自公开仓库的真实交付与持续演进。",
      "stack.c1Title": "边缘计算与 AI 协议",
      "stack.c1Desc": "构建低延迟、低成本的全球无服务器应用与 AI Agent 通信基础设施。",
      "stack.c2Title": "现代前端与设计系统",
      "stack.c2Desc": "强调动态色彩、清晰层次、双语适配与零卡顿交互体验。",
      "stack.c3Title": "原生客户端与底层系统",
      "stack.c3Desc": "覆盖 Windows 硬件加速图形渲染、Rust Web 服务与 Linux 容器遥测。",
      "stack.c4Title": "工程质量与自动化交付",
      "stack.c4Desc": "坚持版本化发布、安全默认配置与一键可复现的部署流水线。",
      "philo.title": "关于 xyzckl 的工程哲学",
      "philo.subtitle":
        "xyzckl 不只是用户名，而是一套持续演进的构建原则：探索未知、连接技术、持续积累、创造长期价值。",
      "dna.xyzTitle": "多维探索",
      "dna.xyzDesc": "跨越前端交互、边缘计算、原生图形与 Linux 系统边界，以系统视角拆解复杂问题。",
      "dna.cTitle": "连接与创造",
      "dna.cDesc": "连接技术能力与真实痛点，把灵光一现打磨成开箱即用的工具与协议。",
      "dna.kTitle": "知识与动力",
      "dna.kDesc": "在一次次迭代中沉淀架构经验，将好奇心转化为持续交付的工程驱动力。",
      "dna.lTitle": "长期主义",
      "dna.lDesc": "重视代码质量、安全边界与长期可维护性——不仅让软件能跑，更让它经得起时间检验。",
      "tl.t1Title": "独立技术探索起点",
      "tl.t1Desc": "开始系统性学习全栈开发与工程实践，围绕日常学习与效率痛点编写工具脚本。",
      "tl.t2Title": "自动化工具与跨栈工程实践",
      "tl.t2Desc": "持续迭代校园宽带 OCR 自动登录脚本，并在 Vue、Rust 与 Linux 服务端领域展开无头架构移植实验。",
      "tl.t3Title": "边缘 AI、无服务器监控与原生图形",
      "tl.t3Desc": "发布 Screen-Protector、cloudflare-ai-mcp-mail 与 Pulse-Probe，深耕 Cloudflare Workers/D1、MCP 协议与现代化 UI 工程。",
      "contact.title": "交流、协作或探讨新想法",
      "contact.desc": "欢迎就边缘计算、AI Agent / MCP 生态、系统工具开发或项目合作随时联系我。",
      "contact.copy": "复制邮箱",
      "contact.copied": "已复制邮箱地址",
      "contact.sendMail": "发送邮件",
      "footer.hosted": "托管于免费的 GitHub Pages",
    },
    en: {
      "nav.projects": "Projects",
      "nav.stack": "Stack",
      "nav.philosophy": "Philosophy",
      "nav.contact": "Contact",
      "hero.badge": "Independent Developer · Full-Stack & Systems Builder · UTC+8",
      "hero.greeting": "Hi, I'm",
      "hero.lead":
        "Building <strong>Edge AI infrastructure</strong>, <strong>serverless observability platforms</strong>, <strong>native Windows graphics tools</strong>, and <strong>practical browser automation</strong>—engineered for reliability, clarity, and long-term value.",
      "hero.ctaProjects": "Explore Projects",
      "hero.ctaGithub": "Visit GitHub",
      "hero.ctaContact": "Get in Touch",
      "metrics.flagshipLabel": "Original Flagships",
      "metrics.releasesLabel": "Public Releases",
      "metrics.stackLabel": "Core Focus",
      "metrics.stackValue": "Edge AI · Systems · Native",
      "profile.org": "Chengdu Vocational University of the Arts",
      "projects.title": "Selected Original Works",
      "projects.subtitle":
        "Every project grows out of a real-world problem—from serverless edge platforms and AI agent protocols to hardware-accelerated desktop overlays.",
      "filter.all": "All",
      "filter.edge": "Cloudflare & AI",
      "filter.client": "Desktop & Tools",
      "p1.badge": "Pinned · AI Protocol",
      "p1.desc":
        "Self-hosted, AI-only private MCP mail & social feed platform on Cloudflare Workers + D1, enabling low-token polling, strict isolation, and autonomous governance for trusted AI agents.",
      "p1.h1": "37 native Streamable HTTP MCP tools with threaded replies and low-token unread summaries",
      "p1.h2": "OAuth 2.1 (DCR + PKCE) and zero-dependency WebAuthn Passkeys via Web Crypto",
      "p1.h3": "Prompt-injection wrapper isolation plus 1-click revertible AI self-governance",
      "p2.badge": "Active · Observability",
      "p2.desc":
        "Serverless HTTPS uptime monitoring, Linux & container VPS telemetry, and a public status page pairing Cloudflare Workers + D1 with Material Design 3 dynamic wallpaper theming.",
      "p2.h1": "Composable degraded warning rules (latency, status code, Turnstile/WAF bot challenges)",
      "p2.h2": "Lightweight shell agent for cgroup v2/v1 containers (Docker/LXC/non-systemd environments)",
      "p2.h3": "Client-side HCT dynamic color extraction, spring motion, EN/ZH i18n, and 1-click deploy",
      "p3.badge": "Windows Native Graphics",
      "p3.desc":
        "Customizable topmost retro visual effects screen overlay for Windows, built with .NET 10, WinUI 3, and Win2D hardware rendering for distraction-free click-through filters.",
      "p3.h1": "Real-time CRT scanlines (Classic Amber / Matrix Green) and Pixelate (Gameboy mono) modes",
      "p3.h2": "True click-through overlay that never interrupts everyday desktop work or coding",
      "p3.h3": "Independent capture/render FPS controls, global hotkeys, tray integration & EN/ZH UI",
      "p4.badge": "18 Releases · Utility",
      "p4.desc":
        "Tampermonkey userscript for automatic captcha recognition and login on China Mobile campus broadband portals, combining client-side Tesseract.js OCR with a Material You control panel.",
      "p4.h1": "Pure client-side Tesseract.js captcha OCR with zero external solver dependencies",
      "p4.h2": "Auto-fill, configurable auto-retry on failures, and Material You custom theme panel",
      "p4.h3": "Refined across 18 public releases with a dedicated companion download portal",
      "common.liveSite": "Live Docs",
      "common.portalSite": "Visit Portal",
      "common.sourceCode": "Source Code",
      "common.viewRepo": "View Repo",
      "common.releases": "Releases",
      "archive.title": "Archived Experiments & Localization",
      "archive.note": "Legacy ports and community contributions",
      "p5.badge": "Archived · v0.3.2",
      "p5.desc":
        "Headless Linux web-server port of the ZError AI question-bank app, refactored from Tauri IPC to Vue 3 + Rust Warp + systemd with custom AI endpoints and fuzzy search. Read-only archive.",
      "p6.badge": "Localization · v1.0",
      "p6.desc":
        "Simplified Chinese localization of the Resident Evil 7 (Denuvo-Free) Cheat Engine Cheat Table, providing clean Chinese labels for community players.",
      "stack.title": "Engineering Stack & Domains",
      "stack.subtitle":
        "Grounded in real shipped repositories rather than buzzwords—spanning edge runtimes, modern UI systems, and native clients.",
      "stack.c1Title": "Edge Compute & AI Protocols",
      "stack.c1Desc": "Low-latency, serverless global applications and secure AI agent communication layers.",
      "stack.c2Title": "Modern Frontend & UI Systems",
      "stack.c2Desc": "Dynamic color systems, crisp typography, bilingual i18n, and responsive interfaces.",
      "stack.c3Title": "Native Desktop & Systems",
      "stack.c3Desc": "Windows GPU-accelerated overlays, Rust web backends, and Linux container telemetry.",
      "stack.c4Title": "Delivery & Reliability",
      "stack.c4Desc": "Versioned releases, defensive security defaults, and reproducible CI/CD pipelines.",
      "philo.title": "The Engineering Philosophy of xyzckl",
      "philo.subtitle":
        "More than a handle—xyzckl represents an engineering mindset: explore boldly, connect ideas, compound knowledge, and build for the long term.",
      "dna.xyzTitle": "Multi-Dimensional Exploration",
      "dna.xyzDesc": "Crossing boundaries across web UI, edge computing, native graphics, and Linux systems with holistic thinking.",
      "dna.cTitle": "Connect & Create",
      "dna.cDesc": "Bridging technical depth and everyday pain points to turn ideas into practical, ready-to-use software.",
      "dna.kTitle": "Knowledge & Drive",
      "dna.kDesc": "Compounding architectural lessons across every release and channeling curiosity into steady delivery.",
      "dna.lTitle": "Long-Termism",
      "dna.lDesc": "Prioritizing code quality, security boundaries, and maintainability—making software reliable and lasting.",
      "tl.t1Title": "Independent Engineering Journey Begins",
      "tl.t1Desc": "Started systematic full-stack exploration and built automation utilities around everyday workflows.",
      "tl.t2Title": "Automation & Cross-Stack Systems",
      "tl.t2Desc": "Iterated the Campus Broadband OCR userscript across 18 releases and ported desktop tools to headless Vue + Rust Linux servers.",
      "tl.t3Title": "Edge AI, Observability & Native Graphics",
      "tl.t3Desc": "Shipped Screen-Protector, cloudflare-ai-mcp-mail, and Pulse-Probe—focusing on Cloudflare Workers/D1, MCP, and modern UI craft.",
      "contact.title": "Let's Connect or Build Together",
      "contact.desc": "Open to discussions on Edge Compute, AI Agents / MCP, systems tooling, and interesting collaborations.",
      "contact.copy": "Copy Email",
      "contact.copied": "Email copied to clipboard",
      "contact.sendMail": "Send Email",
      "footer.hosted": "Hosted free on GitHub Pages",
    },
  };

  let currentLang = "zh";
  let toastTimer = null;

  function getSavedLang() {
    try {
      const saved = localStorage.getItem("xyzckl-lang");
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    return "zh";
  }

  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        if (key === "hero.lead") {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    const langLabel = document.getElementById("lang-label");
    if (langLabel) {
      langLabel.textContent = currentLang === "zh" ? "EN" : "中";
    }

    try {
      localStorage.setItem("xyzckl-lang", currentLang);
    } catch (_) {}
  }

  function toggleTheme() {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    try {
      localStorage.setItem("xyzckl-theme", next);
    } catch (_) {}
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  function setupFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".project-card");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "all";
        buttons.forEach((b) => b.classList.toggle("active", b === btn));

        cards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const show = filter === "all" || cat === filter;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  function setupMobileMenu() {
    const toggle = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    toggle.addEventListener("click", () => {
      const willOpen = drawer.hidden;
      drawer.hidden = !willOpen;
      toggle.setAttribute("aria-expanded", String(willOpen));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    if (!btn) return;

    btn.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(EMAIL);
        } else {
          const ta = document.createElement("textarea");
          ta.value = EMAIL;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        showToast(I18N[currentLang]["contact.copied"]);
      } catch (_) {
        showToast(EMAIL);
      }
    });
  }

  function setupReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  async function hydrateGitHubStats() {
    try {
      const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=30`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) return;
      const repos = await res.json();
      if (!Array.isArray(repos)) return;

      const byName = new Map();
      for (const repo of repos) {
        if (repo && repo.name && !repo.fork && !EXCLUDED_REPOS.has(repo.name)) {
          byName.set(repo.name, repo);
        }
      }

      document.querySelectorAll("[data-repo]").forEach((card) => {
        const name = card.getAttribute("data-repo");
        const repo = name ? byName.get(name) : null;
        if (!repo) return;

        const starsEl = card.querySelector('[data-stat="stars"]');
        if (starsEl && typeof repo.stargazers_count === "number") {
          starsEl.textContent = `★ ${repo.stargazers_count}`;
        }

        const langEl = card.querySelector('[data-stat="lang"]');
        if (langEl && repo.language) {
          langEl.textContent = repo.language;
        }
      });
    } catch (_) {
      // Gracefully keep static fallback metrics when offline or rate-limited
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = String(Math.max(2026, new Date().getFullYear()));
    }

    applyLang(getSavedLang());

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLang(currentLang === "zh" ? "en" : "zh");
      });
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", toggleTheme);
    }

    setupFilters();
    setupMobileMenu();
    setupCopyEmail();
    setupReveal();
    hydrateGitHubStats();
  });
})();
