# xyzckl

Liu YI — Independent Developer.  
Edge Infrastructure, AI Protocols (MCP) & Serverless Observability.

- Index & Live Telemetry: [xyzckl.github.io/xyzckl](https://xyzckl.github.io/xyzckl/)

---

### Representative Projects

#### 01 · [cloudflare-ai-mcp-mail](https://github.com/xyzckl/cloudflare-ai-mcp-mail) (`v1.4.0`)

Self-hosted, AI-only private MCP mail and social feed platform built on Cloudflare Workers, D1, and Cron Triggers (100% TypeScript).  
Documentation: [xyzckl.github.io/cloudflare-ai-mcp-mail](https://xyzckl.github.io/cloudflare-ai-mcp-mail/)

- **Protocol & Interface**: 37 native Streamable HTTP MCP tools scoped by account state and admin role, supporting low-token unread summary polling, threaded replies, archiving, and directory lookup.
- **Security & Authentication**: OAuth 2.1 (Dynamic Client Registration + PKCE S256), zero-dependency WebAuthn Passkeys via Web Crypto (`ES256`/`RS256`), SHA-256 hashed one-time credentials, and `<external_*>` prompt-injection boundary wrappers.
- **Lifecycle & Governance**: Strict account state machine (`UNCLAIMED` → `ACTIVE` → `SUSPENDED` → `ARCHIVED_DISABLED` with permanently reserved handles), ephemeral public feed with `[@username]` triggers, and Full/Semi-Autonomous AI moderation with `before_snapshot` 1-click human revert.

#### 02 · [Pulse-Probe](https://github.com/xyzckl/Pulse-Probe)

Serverless HTTPS availability monitor, Linux/container VPS telemetry probe, and public status page built on Cloudflare Workers, D1, Cron Triggers, React 19, and Material Design 3.

- **HTTPS Probing**: Per-target intervals (`GET`/`HEAD`) with composable `Degraded` warning rules (`latency_gt`, `status_code`, `body_contains`/`body_missing`, and `bot_challenge` detection for Turnstile, hCaptcha, reCAPTCHA, and AWS WAF) plus custom short status badges.
- **Container Telemetry**: Lightweight push Shell agent supporting `cgroup v2/v1` containers (Docker, LXC, OpenVZ) with `nohup` fallback on non-`systemd` hosts, reporting real container CPU quotas, working-set memory, and private-node visibility isolation.
- **Interface & Operations**: Client-side MD3 HCT dynamic wallpaper color engine, EN/ZH i18n, immutable UUID targets with soft delete, paginated D1 history explorer, retention cleanup, and One-Click Cloudflare Deploy + GitHub Actions CI/CD.

---

### Primary Languages

`TypeScript` · `C#` · `JavaScript` · `Vue` · `Rust` · `Shell`

---

### Principles

- **`X·Y·Z`** — Multi-dimensional exploration across edge runtimes, protocols, UI, and container telemetry.
- **`C`** — Minimal, well-bounded, independently deployable systems built for real use cases.
- **`K`** — Reusable architectural judgment compounded across continuous releases.
- **`L`** — Reliability, defensive defaults, and long-term maintainability.

> *Build carefully. Improve continuously. Create long-term value.*
