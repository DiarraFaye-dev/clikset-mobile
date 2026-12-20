# ClikSet — monorepo root

This repository contains a single application: the Expo/React Native app in [`mobile/`](mobile/). There is no code, build, or config at the repository root beyond this file, `.gitignore`, and `README.md`.

Always work inside `mobile/` — read [`mobile/AGENTS.md`](mobile/AGENTS.md) for the project's conventions (Expo Router, EAS builds, commands) before making changes.

Do not add Next.js, a root `package.json`, or any other root-level app — the Next.js project that used to live here has been retired in favor of `mobile/`'s Expo web export (PWA).
