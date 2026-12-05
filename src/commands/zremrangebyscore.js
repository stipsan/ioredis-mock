import { zrevrangebyscore } from './index'

export function zremrangebyscore(key, inputMin, inputMax) {
  const vals = zrevrangebyscore.call(this, key, inputMax, inputMin)

  if (!this.data.has(key)) {
    return 0 // Short circuit.
  }

  const map = this.data.get(key)
  vals.forEach(val => {
    map.delete(val)
  })
  if (map.size === 0) {
    this.data.delete(key)
  } else {
    this.data.set(key, map)
  }

  return vals.length
}

export const zremrangebyscoreBuffer = zremrangebyscore
