#!/usr/bin/env node
/**
 * Workers Builds runs: npm run build && npx wrangler deploy
 * OpenNext needs a full `opennextjs-cloudflare build`, which itself calls
 * `npm run build` after setting NEXT_PRIVATE_STANDALONE.
 *
 * This wrapper breaks the recursion:
 * - Outer call  → opennextjs-cloudflare build
 * - Inner call  → next build (standalone mode already set by OpenNext)
 */
import { spawnSync } from "node:child_process"

const isInnerOpenNextCall = process.env.NEXT_PRIVATE_STANDALONE === "true"

const result = isInnerOpenNextCall
  ? spawnSync("npx", ["next", "build"], {
      stdio: "inherit",
      env: process.env,
      shell: process.platform === "win32",
    })
  : spawnSync("npx", ["opennextjs-cloudflare", "build"], {
      stdio: "inherit",
      env: process.env,
      shell: process.platform === "win32",
    })

process.exit(result.status ?? 1)
