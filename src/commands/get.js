import { convertStringToBuffer } from '../commands-utils/convertStringToBuffer'
import { type } from './index'

const nonStringTypes = ['hash', 'list', 'set', 'zset']

export function get(key) {
  if (!this.data.has(key)) {
    return null
  }

  if (nonStringTypes.includes(type.call(this, key))) {
    throw new Error(
      'WRONGTYPE Operation against a key holding the wrong kind of value'
    )
  }

  const value = this.data.get(key)

  if (Buffer.isBuffer(value)) {
    return value.toString()
  }

  return value
}

export function getBuffer(key) {
  const value = get.call(this, key)
  return value === null ? null : convertStringToBuffer(this.data.get(key))
}
