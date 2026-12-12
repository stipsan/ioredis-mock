---
"ioredis-mock": patch
---

Fix Lua scripts that return `nil` or `false` resolving to `null` instead of `undefined`/`false` (#1043)
