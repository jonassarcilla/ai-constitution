# Twelve-Factor App

This document adapts the **[Twelve-Factor App](https://12factor.net/)** methodology to TypeScript monorepos with deployable apps and publishable libraries. Twelve-Factor describes **how deployable applications** should be built and operated. Host repositories may add product-specific architecture docs under `docs/overrides/`.

---

## Scope: where Twelve-Factor applies

| Surface | Typical Twelve-Factor relevance |
|---------|----------------------------------|
| **`apps/*`** | **Primary.** Deployables (web apps, APIs, workers) should follow these practices unless documented exceptions exist. |
| **`infra/*`** | **Primary.** Pipelines, containers, and infrastructure-as-code should align with build/release/run and parity. |
| **`packages/*`** | **Partial.** Published libraries remain **environment-agnostic**: no secrets, no fixed deployment URLs, no “only works on my laptop” globals. **Hosts** supply config, backing-service URLs, and telemetry keys via injection. |

If behavior must diverge (e.g. a deliberate demo shortcut), record a **time-bounded exception** in the PR or next to the code, then revert or promote to documented policy.

---

## Factor summary

| # | Factor | In a typical monorepo |
|---|--------|------------------------|
| **I** | **Codebase** | One repo; **many deploys** via distinct **`apps/*`**. Libraries live under **`packages/*`** and ship as versioned packages. |
| **II** | **Dependencies** | Declare dependencies explicitly in each workspace **`package.json`**; use the workspace lockfile for reproducible installs. See [`dependency-governance.mdc`](../02-standards/security/dependency-governance.mdc) (`SECURITY-DEPS-001`). |
| **III** | **Config** | **Config in environment** for deployables. **Never** commit secrets into published **`packages/*`** source. |
| **IV** | **Backing services** | Treat databases, queues, object storage, and vendor APIs as **attached resources** addressed by config. |
| **V** | **Build, release, run** | Distinct CI stages; avoid editing built artifacts on running servers. |
| **VI** | **Processes** | **Stateless** app processes; authoritative state in backing services. |
| **VII** | **Port binding** | Services expose HTTP/TLS by binding to a port (or platform equivalent). |
| **VIII** | **Concurrency** | Scale horizontally by adding processes/instances. |
| **IX** | **Disposability** | Fast startup and graceful shutdown. |
| **X** | **Dev/prod parity** | Keep language, dependency, and backing-service topology close across environments. |
| **XI** | **Logs** | Treat logs as stderr/stdout streams; prefer structured logs correlated with traces — see [`observability.mdc`](../02-standards/observability.mdc). |
| **XII** | **Admin processes** | One-off jobs run as ephemeral processes in the same release and config as the app. |

---

## Libraries vs host applications

- Published libraries should remain **embeddable**: no required secret env vars inside published APIs; optional injection at boundaries.
- Apps under **`apps/*`** own which env vars exist, which backing services are wired, and how logs and metrics ship.

---

## How this ties to other docs

- **Telemetry and logs (factor XI)** — [`docs/defaults/core/02-standards/observability.mdc`](../02-standards/observability.mdc)
- **TypeScript and tooling** — [`docs/defaults/core/02-standards/typescript.mdc`](../02-standards/typescript.mdc)
- **Host product architecture** — live under `docs/overrides/01-architecture/` when present

---

## Document status

| Field | Value |
|--------|--------|
| **Status** | Draft |
| **Owner** | Maintainers of the defaults pack |
| **Last reviewed** | — |

**Reference:** [The Twelve-Factor App — twelve-factor.net](https://12factor.net/)
