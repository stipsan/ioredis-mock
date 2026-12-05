import { zrange } from './index'

export function zremrangebyrank(key, s, e) {
  const vals = zrange.call(this, key, s, e)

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

export const zremrangebyrankBuffer = zremrangebyrank
