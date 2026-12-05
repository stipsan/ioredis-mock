---
'ioredis-mock': patch
---

Remove the key when `zrem`, `zremrangebyrank`, `zremrangebyscore`, `zpopmin` or `zpopmax` empties a sorted set, so `exists` returns `0` like it does on a real Redis server.
