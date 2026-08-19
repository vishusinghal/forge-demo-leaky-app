# forge-demo-leaky-app

A deliberately insecure demo SaaS — for testing [Forge](https://forge.app)'s
readiness scanner. Every problem here is planted on purpose (fake keys, no
auth, a SQLite database that dies on deploy). **Do not use as a template.**

Scan it at `localhost:3000/scan` or `pnpm scan <this-repo-url>`.
