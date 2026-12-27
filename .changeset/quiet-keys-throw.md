---
"ioredis-mock": patch
---

`get` and `getBuffer` throw a `WRONGTYPE` error when the key holds a hash, list, set or sorted set, like Redis does (#387)
