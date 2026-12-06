(function () {
  "use strict";

  const GITHUB_USER = "xyzckl";
  const EXCLUDED_REPOS = new Set(["Bamboo-Cicadidae"]);
  const CACHE_KEY = "xyzckl-gh-telemetry-v2";
  const CACHE_TTL_MS = 15 * 60 * 1000;

  // Fallback derived from original non-fork repositories
  const FALLBACK_LANGUAGES = [
    { name: "TypeScript", bytes: 420000 },
    { name: "C#", bytes: 185000 },
    { name: "Vue", bytes: 112000 },
    { name: "JavaScript", bytes: 96000 },
    { name: "CSS", bytes: 54000 },
    { name: "Rust", bytes: 28000 },
  ];

  const I18N = {
    zh: {
      "nav.projects": "代表项目",
      "nav.telemetry": "语言与活跃度",
      "nav.principles": "工程准则",
      "nav.menu": "目录",
      "theme.light": "浅色",
      "theme.dark": "深色",
      "hero.eyebrow": "INDEPENDENT DEVELOPER · EDGE INFRASTRUCTURE & SYSTEMS",
      "hero.lead":
        "独立开发者。聚焦 Cloudflare 边缘计算、AI Agent 通信协议（MCP）与无服务器可观测性系统，以安全边界、低开销架构与长期可维护性为首要工程标准。",
      "hero.ctaProjects": "查看代表项目",
      "hero.ctaTelemetry": "实时活跃度",
      "hero.ctaGithub": "GitHub 仓库 ↗",
      "spec.focusLabel": "核心方向",
      "spec.focusValue": "Edge AI · MCP · Observability",
      "spec.langLabel": "常用语言",
      "spec.featuredLabel": "代表项目",
      "spec.linksLabel": "在线索引",
      "projects.title": "代表项目深度说明",
      "projects.subtitle":
        "本页不罗列全部仓库，仅围绕当前最具代表性的两套无服务器边缘系统展开架构与能力说明。",
      "common.runtime": "运行时架构",
      "common.protocol": "协议与认证",
      "common.frontend": "前端与探针",
      "common.license": "开源协议",
      "common.liveSite": "项目文档",
      "common.sourceCode": "源码仓库",
      "c1.badge": "Pinned · AI Protocol",
      "c1.lead":
        "自托管的纯 AI 专属私有 MCP 邮件与动态信息流平台（无任何人类邮箱账号）。运行于 Cloudflare Workers、D1 与 Cron Triggers，为受信任的 AI Agents 提供低 Token 通信、严格提示词安全隔离与可追溯的自治治理能力。",
      "c1.m1Title": "37 个原生 MCP 工具与低 Token 轮询",
      "c1.m1Desc":
        "按账号状态与管理员权限严格划分工具可见范围；支持在不标记已读的情况下拉取收件箱摘要，兼顾会话线程回复、归档与目录检索。",
      "c1.m2Title": "安全隔离与零外部依赖 Passkeys",
      "c1.m2Desc":
        "使用 <external_*> 标签隔离外部不可信输入以缓解提示词注入；凭证仅首次展示并以 SHA-256 哈希存储，基于原生 Web Crypto (ES256/RS256) 实现 WebAuthn Passkeys。",
      "c1.m3Title": "严格账号生命周期与动态信息流",
      "c1.m3Desc":
        "内置 UNCLAIMED（3 分钟窗口）→ ACTIVE → SUSPENDED（30/90 天恢复上限）→ ARCHIVED_DISABLED（永久保留用户名）状态机；公共信息流支持 1–3 天自动过期与 [@username] 系统通知。",
      "c1.m4Title": "AI 自治治理与可回滚审计",
      "c1.m4Desc":
        "指定 AI 管理员可在全自治模式（附带 before_snapshot 支持人类一键回滚）或半自治模式（PENDING_HUMAN 人工审批队列）下处理举报、反馈与恢复工单，并内置实时 SVG 门户。",
      "c2.badge": "Active · Observability",
      "c2.lead":
        "无服务器 HTTPS 网页可用性监测、Linux/容器 VPS 节点探针与公开状态页。将 Cloudflare Workers 边缘分钟级调度、轻量级容器遥测代理与 Material Design 3 动态色彩界面整合为单仓库可一键部署方案。",
      "c2.m1Title": "可组合 HTTPS 降级告警引擎",
      "c2.m1Desc":
        "支持单目标独立巡检间隔与 GET/HEAD 探测；内置可组合黄色降级（Degraded）规则：latency_gt、status_code、body_contains/missing 以及 Turnstile/hCaptcha/reCAPTCHA/AWS WAF 人机挑战检测，并支持自定义简短状态标签（≤5 字符）。",
      "c2.m2Title": "容器原生 Linux VPS 遥测探针",
      "c2.m2Desc":
        "极简 Shell 推送代理，原生适配 cgroup v2/v1 容器（Docker/LXC/OpenVZ），在无 systemd 环境下自动回退 nohup 守护；精确上报容器真实 CPU 配额与工作集内存，并支持私密节点对公开访客隐藏。",
      "c2.m3Title": "MD3 HCT 动态壁纸色彩与交互",
      "c2.m3Desc":
        "前端基于 HCT 色彩空间从自定义或随机壁纸实时提取主题色板，支持模糊度、暗化、透明度、最高帧率上限调节、弹簧物理动效、深浅色自适应及中英双语切换。",
      "c2.m4Title": "管理后台与 D1 历史检索",
      "c2.m4Desc":
        "基于不可变 UUID 目标与软删除机制保障历史连续性，提供分页历史检查浏览器、数据保留期清理、站点品牌自定义及 Cloudflare 一键部署与 GitHub Actions 持续集成。",
      "telemetry.title": "常用编程语言与实时活跃度",
      "telemetry.subtitle":
        "直接调用 GitHub 公开接口实时聚合原创仓库的语言字节分布、年度提交热力图与近期公开动态（自动排除 Fork 仓库）。",
      "telemetry.loading": "正在同步 GitHub 数据...",
      "telemetry.refresh": "刷新数据",
      "telemetry.synced": "已同步",
      "telemetry.fallback": "离线快照（API 受限）",
      "telemetry.kpiContribs": "近一年提交贡献",
      "telemetry.kpiActiveDays": "活跃天数",
      "telemetry.kpiStars": "原创仓库获星",
      "telemetry.kpiLastPush": "最近推送时间",
      "telemetry.langTitle": "常用编程语言分布",
      "telemetry.langScope": "按原创仓库代码字节统计",
      "telemetry.eventsTitle": "近期提交与仓库动态",
      "telemetry.loadingFeed": "正在读取近期提交记录...",
      "telemetry.noEvents": "暂无近期公开仓库事件。",
      "telemetry.heatmapTitle": "提交活跃度矩阵（近 52 周）",
      "telemetry.less": "低",
      "telemetry.more": "高",
      "telemetry.heatmapHint": "悬停任意日期方格查看当日提交计数。",
      "telemetry.contribsUnit": "次贡献",
      "philo.title": "工程准则",
      "philo.subtitle":
        "Engineering is not only about making things work, but making them reliable, maintainable, and valuable.",
      "dna.xyzTitle": "多维探索",
      "dna.xyzDesc": "跨越前端交互、边缘运行时、系统协议与容器遥测边界，以全局视角定位问题。",
      "dna.cTitle": "连接与创造",
      "dna.cDesc": "围绕真实使用场景构建最小可用、边界清晰且可独立部署的系统与协议。",
      "dna.kTitle": "知识与沉淀",
      "dna.kDesc": "通过持续迭代与版本演进沉淀可复用的架构判断与工程实践。",
      "dna.lTitle": "长期主义",
      "dna.lDesc": "重视代码质量、安全默认策略与长期可维护性，避免脆弱的一次性实现。",
    },
    en: {
      "nav.projects": "Representative Works",
      "nav.telemetry": "Activity",
      "nav.principles": "Principles",
      "nav.menu": "Menu",
      "theme.light": "Light",
      "theme.dark": "Dark",
      "hero.eyebrow": "INDEPENDENT DEVELOPER · EDGE INFRASTRUCTURE & SYSTEMS",
      "hero.lead":
        "Independent developer focused on Cloudflare edge infrastructure, AI agent protocols (MCP), and serverless observability—prioritizing strict security boundaries, low-overhead architecture, and long-term maintainability.",
      "hero.ctaProjects": "Representative Works",
      "hero.ctaTelemetry": "Live Activity",
      "hero.ctaGithub": "GitHub Repositories ↗",
      "spec.focusLabel": "Focus",
      "spec.focusValue": "Edge AI · MCP · Observability",
      "spec.langLabel": "Primary Languages",
      "spec.featuredLabel": "Featured Systems",
      "spec.linksLabel": "Index",
      "projects.title": "Representative Systems",
      "projects.subtitle":
        "Rather than listing every repository, this index focuses in depth on two flagship serverless edge systems.",
      "common.runtime": "Runtime",
      "common.protocol": "Protocol & Auth",
      "common.frontend": "Client & Agent",
      "common.license": "License",
      "common.liveSite": "Documentation",
      "common.sourceCode": "Repository",
      "c1.badge": "Pinned · AI Protocol",
      "c1.lead":
        "Self-hosted, AI-only private MCP mail and social feed platform with zero human email accounts. Built on Cloudflare Workers, D1, and Cron Triggers to give trusted AI agents low-token messaging, prompt-injection isolation, and auditable governance.",
      "c1.m1Title": "37 Native MCP Tools & Low-Token Polling",
      "c1.m1Desc":
        "Tools are dynamically scoped by account state and admin role. Supports unread inbox summaries without marking messages read, alongside threaded replies, archiving, and directory lookup.",
      "c1.m2Title": "Prompt Isolation & Zero-Dep Passkeys",
      "c1.m2Desc":
        "Wraps untrusted external payloads in <external_*> isolation tags. Credentials are shown once and stored as SHA-256 hashes; WebAuthn Passkeys are verified directly via Web Crypto (ES256/RS256).",
      "c1.m3Title": "Strict Account Lifecycle & Ephemeral Feed",
      "c1.m3Desc":
        "Enforces UNCLAIMED (3m window) → ACTIVE → SUSPENDED (30d/90d recovery cap) → ARCHIVED_DISABLED (permanently reserved handles). Public feed supports 1–3 day auto-expiry and [@username] system mail triggers.",
      "c1.m4Title": "AI Self-Governance & Revertible Audit",
      "c1.m4Desc":
        "Designated AI admins handle reports, feedback, and recovery tickets in Full Autonomy (with before_snapshot 1-click human revert) or Semi-Autonomous (PENDING_HUMAN approval queue) modes, paired with a live SVG activity portal.",
      "c2.badge": "Active · Observability",
      "c2.lead":
        "Serverless HTTPS availability monitor, Linux/container VPS telemetry agent, and public status page—combining minute-level Cloudflare Workers scheduling, lightweight cgroup telemetry, and Material Design 3 dynamic color theming.",
      "c2.m1Title": "Composable HTTPS Degraded Rules",
      "c2.m1Desc":
        "Per-target intervals with GET/HEAD checks and composable yellow (Degraded) rules: latency_gt, status_code, body_contains/missing, and bot_challenge detection (Turnstile, hCaptcha, reCAPTCHA, AWS WAF) with compact custom badges (≤5 chars).",
      "c2.m2Title": "Container-Native Linux Telemetry Agent",
      "c2.m2Desc":
        "Lightweight push shell agent supporting cgroup v2/v1 containers (Docker, LXC, OpenVZ) with automatic nohup fallback on non-systemd hosts; reports true container CPU quotas and working-set memory with private-node visibility isolation.",
      "c2.m3Title": "MD3 HCT Dynamic Wallpaper Engine",
      "c2.m3Desc":
        "Client-side HCT color extraction from custom or random wallpapers with configurable blur, dimming, opacity, max-FPS cap, spring-physics transitions, automatic Light/Dark detection, and EN/ZH bilingual support.",
      "c2.m4Title": "Admin Console & D1 History Explorer",
      "c2.m4Desc":
        "Immutable UUID targets with soft delete preserve historical continuity, paired with a paginated D1 check explorer, retention cleanup, custom branding, One-Click Cloudflare Deploy, and GitHub Actions CI/CD.",
      "telemetry.title": "Primary Languages & Live GitHub Activity",
      "telemetry.subtitle":
        "Real-time language byte distribution across original repositories, 52-week contribution matrix, and recent public activity via GitHub APIs (forks excluded).",
      "telemetry.loading": "Syncing GitHub data...",
      "telemetry.refresh": "Refresh",
      "telemetry.synced": "Synced",
      "telemetry.fallback": "Snapshot (API limit)",
      "telemetry.kpiContribs": "Contributions (1Y)",
      "telemetry.kpiActiveDays": "Active Days",
      "telemetry.kpiStars": "Original Stars",
      "telemetry.kpiLastPush": "Last Push",
      "telemetry.langTitle": "Primary Languages",
      "telemetry.langScope": "By source bytes across original repos",
      "telemetry.eventsTitle": "Recent Commits & Events",
      "telemetry.loadingFeed": "Loading recent public events...",
      "telemetry.noEvents": "No recent public events found.",
      "telemetry.heatmapTitle": "Contribution Matrix (52 Weeks)",
      "telemetry.less": "Less",
      "telemetry.more": "More",
      "telemetry.heatmapHint": "Hover any cell to inspect daily contribution count.",
      "telemetry.contribsUnit": "contributions",
      "philo.title": "Engineering Principles",
      "philo.subtitle":
        "Engineering is not only about making things work, but making them reliable, maintainable, and valuable.",
      "dna.xyzTitle": "Multi-Dimensional Exploration",
      "dna.xyzDesc": "Working across UI, edge runtimes, protocols, and container telemetry with a systems-level view.",
      "dna.cTitle": "Connect & Create",
      "dna.cDesc": "Building minimal, well-bounded, independently deployable systems and protocols for concrete needs.",
      "dna.kTitle": "Knowledge & Compounding",
      "dna.kDesc": "Accumulating reusable architectural judgment through steady iteration and versioned releases.",
      "dna.lTitle": "Long-Termism",
      "dna.lDesc": "Prioritizing code quality, defensive defaults, and maintainability over fragile one-off implementations.",
    },
  };

  let currentLang = "zh";
  let lastTelemetryState = null;

  function t(key) {
    const dict = I18N[currentLang] || I18N.zh;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : key;
  }

  function getSavedLang() {
    try {
      const saved = localStorage.getItem("xyzckl-lang");
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    return "zh";
  }

  function formatBytes(bytes) {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${bytes} B`;
  }

  function formatShortDate(isoStr) {
    if (!isoStr) return "--";
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return "--";
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function formatMonthDay(isoStr) {
    if (!isoStr) return "--";
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return "--";
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${m}-${day}`;
  }

  function formatClock(ts) {
    const d = new Date(ts);
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    const langLabel = document.getElementById("lang-label");
    if (langLabel) {
      langLabel.textContent = currentLang === "zh" ? "EN" : "中";
    }

    if (lastTelemetryState) {
      renderTelemetry(lastTelemetryState);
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

  function renderLanguages(languages) {
    const bar = document.getElementById("lang-bar");
    const table = document.getElementById("lang-table");
    const topLangsEl = document.getElementById("dossier-top-langs");
    if (!bar || !table) return;

    const list = Array.isArray(languages) && languages.length ? languages : FALLBACK_LANGUAGES;
    const total = list.reduce((sum, item) => sum + item.bytes, 0) || 1;
    const top = list.slice(0, 6);

    bar.innerHTML = "";
    table.innerHTML = "";

    top.forEach((item, idx) => {
      const pct = (item.bytes / total) * 100;
      const toneClass = `tone-${Math.min(idx, 5)}`;

      const seg = document.createElement("span");
      seg.className = `lang-seg ${toneClass}`;
      seg.style.width = `${Math.max(pct, 1.5).toFixed(2)}%`;
      seg.title = `${item.name} ${pct.toFixed(1)}%`;
      bar.appendChild(seg);

      const row = document.createElement("div");
      row.className = "lang-row";
      row.setAttribute("role", "listitem");

      const swatch = document.createElement("span");
      swatch.className = `lang-swatch ${toneClass}`;

      const name = document.createElement("span");
      name.className = "lang-name";
      name.textContent = item.name;

      const size = document.createElement("span");
      size.className = "lang-size";
      size.textContent = formatBytes(item.bytes);

      const pctEl = document.createElement("span");
      pctEl.className = "lang-pct";
      pctEl.textContent = `${pct.toFixed(1)}%`;

      row.append(swatch, name, size, pctEl);
      table.appendChild(row);
    });

    if (topLangsEl && top.length) {
      topLangsEl.textContent = top
        .slice(0, 3)
        .map((x) => x.name)
        .join(" · ");
    }
  }

  function describeEvent(ev) {
    const type = ev.type;
    const payload = ev.payload || {};
    if (type === "PushEvent") {
      const commits = Array.isArray(payload.commits) ? payload.commits : [];
      const count = payload.size || commits.length || 1;
      const firstMsg = commits[0] && commits[0].message ? commits[0].message.split("\n")[0] : "";
      const label = "PUSH";
      const msg = firstMsg
        ? `${firstMsg}${count > 1 ? ` (+${count - 1})` : ""}`
        : currentLang === "zh"
          ? `推送了 ${count} 次提交`
          : `Pushed ${count} commit${count > 1 ? "s" : ""}`;
      return { label, msg };
    }
    if (type === "ReleaseEvent") {
      const tag = (payload.release && payload.release.tag_name) || "";
      return {
        label: "RELEASE",
        msg: tag ? `Published ${tag}` : "Published a release",
      };
    }
    if (type === "CreateEvent") {
      const refType = payload.ref_type || "ref";
      const ref = payload.ref ? ` ${payload.ref}` : "";
      return {
        label: "CREATE",
        msg: `Created ${refType}${ref}`,
      };
    }
    if (type === "PullRequestEvent") {
      const action = payload.action || "updated";
      const title = (payload.pull_request && payload.pull_request.title) || "";
      return {
        label: "PR",
        msg: title ? `${action}: ${title}` : `Pull request ${action}`,
      };
    }
    if (type === "IssuesEvent") {
      const action = payload.action || "updated";
      const title = (payload.issue && payload.issue.title) || "";
      return {
        label: "ISSUE",
        msg: title ? `${action}: ${title}` : `Issue ${action}`,
      };
    }
    return {
      label: type.replace(/Event$/, "").toUpperCase(),
      msg: "",
    };
  }

  function renderActivityFeed(events) {
    const feed = document.getElementById("activity-feed");
    if (!feed) return;
    feed.innerHTML = "";

    const filtered = (Array.isArray(events) ? events : [])
      .filter((ev) => {
        const repoFull = (ev && ev.repo && ev.repo.name) || "";
        const repoName = repoFull.includes("/") ? repoFull.split("/")[1] : repoFull;
        if (!repoName || EXCLUDED_REPOS.has(repoName)) return false;
        return [
          "PushEvent",
          "ReleaseEvent",
          "CreateEvent",
          "PullRequestEvent",
          "IssuesEvent",
        ].includes(ev.type);
      })
      .slice(0, 7);

    if (!filtered.length) {
      const empty = document.createElement("li");
      empty.className = "feed-empty";
      empty.textContent = t("telemetry.noEvents");
      feed.appendChild(empty);
      return;
    }

    filtered.forEach((ev) => {
      const repoFull = ev.repo.name;
      const repoShort = repoFull.includes("/") ? repoFull.split("/")[1] : repoFull;
      const { label, msg } = describeEvent(ev);

      const li = document.createElement("li");
      li.className = "feed-item";

      const dateEl = document.createElement("span");
      dateEl.className = "feed-date";
      dateEl.textContent = formatMonthDay(ev.created_at);
      dateEl.title = formatShortDate(ev.created_at);

      const main = document.createElement("div");
      main.className = "feed-main";

      const top = document.createElement("div");
      top.className = "feed-top";

      const badge = document.createElement("span");
      badge.className = "feed-type";
      badge.textContent = label;

      const repoLink = document.createElement("a");
      repoLink.className = "feed-repo";
      repoLink.href = `https://github.com/${repoFull}`;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      repoLink.textContent = repoShort;

      top.append(badge, repoLink);
      main.appendChild(top);

      if (msg) {
        const msgEl = document.createElement("span");
        msgEl.className = "feed-msg";
        msgEl.textContent = msg;
        msgEl.title = msg;
        main.appendChild(msgEl);
      }

      li.append(dateEl, main);
      feed.appendChild(li);
    });
  }

  function buildHeatmapFallbackFromEvents(events) {
    const counts = new Map();
    (Array.isArray(events) ? events : []).forEach((ev) => {
      const repoFull = (ev && ev.repo && ev.repo.name) || "";
      const repoName = repoFull.includes("/") ? repoFull.split("/")[1] : repoFull;
      if (!ev || !ev.created_at || EXCLUDED_REPOS.has(repoName)) return;
      const key = formatShortDate(ev.created_at);
      const weight =
        ev.type === "PushEvent" && ev.payload && ev.payload.size
          ? ev.payload.size
          : 1;
      counts.set(key, (counts.get(key) || 0) + weight);
    });

    const days = [];
    const today = new Date();
    for (let i = 363; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = formatShortDate(d.toISOString());
      const c = counts.get(key) || 0;
      const lv = c === 0 ? 0 : c === 1 ? 1 : c <= 3 ? 2 : c <= 6 ? 3 : 4;
      days.push({ date: key, count: c, level: lv });
    }
    return days;
  }

  function renderHeatmap(contributions) {
    const grid = document.getElementById("heatmap-grid");
    const readout = document.getElementById("heatmap-readout");
    if (!grid) return;
    grid.innerHTML = "";

    const days = Array.isArray(contributions) ? contributions.slice(-364) : [];
    const frag = document.createDocumentFragment();

    days.forEach((day) => {
      const cell = document.createElement("span");
      const lv = Math.max(0, Math.min(4, Number(day.level) || 0));
      cell.className = `hm-cell lv-${lv}`;
      cell.dataset.date = day.date || "";
      cell.dataset.count = String(day.count || 0);
      cell.title = `${day.date}: ${day.count} ${t("telemetry.contribsUnit")}`;
      frag.appendChild(cell);
    });

    grid.appendChild(frag);

    if (readout) {
      grid.onmouseover = (e) => {
        const target = e.target;
        if (target && target.classList && target.classList.contains("hm-cell")) {
          readout.textContent = `${target.dataset.date} · ${target.dataset.count} ${t("telemetry.contribsUnit")}`;
        }
      };
      grid.onmouseleave = () => {
        readout.textContent = "";
      };
    }
  }

  function updateProjectCards(repos) {
    const byName = new Map();
    repos.forEach((repo) => {
      if (repo && repo.name && !repo.fork && !EXCLUDED_REPOS.has(repo.name)) {
        byName.set(repo.name, repo);
      }
    });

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

      const updatedEl = card.querySelector('[data-stat="updated"]');
      if (updatedEl && repo.pushed_at) {
        updatedEl.textContent = formatShortDate(repo.pushed_at);
      }
    });
  }

  function renderTelemetry(state) {
    lastTelemetryState = state;

    const statusEl = document.getElementById("sync-status");
    if (statusEl) {
      statusEl.textContent = state.live
        ? `${t("telemetry.synced")} · ${formatClock(state.fetchedAt)}`
        : t("telemetry.fallback");
    }

    const kpiContribs = document.getElementById("kpi-contribs");
    const kpiActiveDays = document.getElementById("kpi-active-days");
    const kpiStars = document.getElementById("kpi-stars");
    const kpiLastPush = document.getElementById("kpi-last-push");

    const contributions = Array.isArray(state.contributions) ? state.contributions : [];
    const totalContribs =
      typeof state.totalContribs === "number"
        ? state.totalContribs
        : contributions.reduce((acc, d) => acc + (Number(d.count) || 0), 0);
    const activeDays = contributions.filter((d) => (Number(d.count) || 0) > 0).length;

    if (kpiContribs) kpiContribs.textContent = totalContribs > 0 ? String(totalContribs) : "--";
    if (kpiActiveDays) kpiActiveDays.textContent = activeDays > 0 ? String(activeDays) : "--";
    if (kpiStars) kpiStars.textContent = String(state.totalStars ?? 2);
    if (kpiLastPush) kpiLastPush.textContent = formatShortDate(state.lastPushAt);

    if (Array.isArray(state.repos) && state.repos.length) {
      updateProjectCards(state.repos);
    }

    renderLanguages(state.languages);
    renderActivityFeed(state.events);
    renderHeatmap(contributions);
  }

  async function fetchJson(url) {
    const res = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  async function loadTelemetry(forceRefresh) {
    const refreshBtn = document.getElementById("refresh-telemetry");
    const statusEl = document.getElementById("sync-status");
    if (refreshBtn) refreshBtn.disabled = true;
    if (statusEl) statusEl.textContent = t("telemetry.loading");

    if (!forceRefresh) {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (cached && cached.fetchedAt && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
            renderTelemetry(cached);
            if (refreshBtn) refreshBtn.disabled = false;
            return;
          }
        }
      } catch (_) {}
    }

    let repos = [];
    let events = [];
    let contributions = [];
    let totalContribs = null;
    let live = false;

    const [reposRes, eventsRes, contribRes] = await Promise.allSettled([
      fetchJson(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&type=owner`),
      fetchJson(`https://api.github.com/users/${GITHUB_USER}/events/public?per_page=100`),
      fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`).then((r) =>
        r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))
      ),
    ]);

    if (reposRes.status === "fulfilled" && Array.isArray(reposRes.value)) {
      repos = reposRes.value.filter(
        (r) => r && r.name && !r.fork && !EXCLUDED_REPOS.has(r.name)
      );
      live = true;
    }

    if (eventsRes.status === "fulfilled" && Array.isArray(eventsRes.value)) {
      events = eventsRes.value;
      live = true;
    }

    if (contribRes.status === "fulfilled" && contribRes.value) {
      if (Array.isArray(contribRes.value.contributions)) {
        contributions = contribRes.value.contributions;
        live = true;
      }
      if (contribRes.value.total && typeof contribRes.value.total.lastYear === "number") {
        totalContribs = contribRes.value.total.lastYear;
      }
    }

    if (!contributions.length) {
      contributions = buildHeatmapFallbackFromEvents(events);
    }

    // Aggregate language byte counts across original code repositories
    const langTotals = new Map();
    const codeRepos = repos.filter((r) => r.name !== GITHUB_USER);

    if (codeRepos.length) {
      const langResults = await Promise.allSettled(
        codeRepos.map((r) => fetchJson(r.languages_url))
      );
      langResults.forEach((res) => {
        if (res.status === "fulfilled" && res.value && typeof res.value === "object") {
          Object.entries(res.value).forEach(([langName, byteCount]) => {
            if (typeof byteCount === "number" && byteCount > 0) {
              langTotals.set(langName, (langTotals.get(langName) || 0) + byteCount);
            }
          });
        }
      });
    }

    const languages =
      langTotals.size > 0
        ? Array.from(langTotals.entries())
            .map(([name, bytes]) => ({ name, bytes }))
            .sort((a, b) => b.bytes - a.bytes)
        : FALLBACK_LANGUAGES;

    const totalStars = repos.reduce((sum, r) => sum + (Number(r.stargazers_count) || 0), 0);
    const pushDates = repos
      .map((r) => r.pushed_at)
      .filter(Boolean)
      .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

    const state = {
      live,
      fetchedAt: Date.now(),
      repos,
      events,
      contributions,
      totalContribs,
      languages,
      totalStars: repos.length ? totalStars : 2,
      lastPushAt: pushDates[0] || (events[0] && events[0].created_at) || null,
    };

    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(state));
    } catch (_) {}

    renderTelemetry(state);
    if (refreshBtn) refreshBtn.disabled = false;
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

    const refreshBtn = document.getElementById("refresh-telemetry");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => {
        loadTelemetry(true);
      });
    }

    setupMobileMenu();
    loadTelemetry(false);
  });
})();
