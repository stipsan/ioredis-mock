import { convertStringToBuffer } from '../commands-utils/convertStringToBuffer'
import { scanHelper } from '../commands-utils/scan-command.common'

export function scan(cursor, ...args) {
  const allKeys = this.data.keys()
  return scanHelper(allKeys, 1, cursor, ...args)
}
export function scanBuffer(...args) {
  const val = scan.apply(this, args)
  return convertStringToBuffer(val)
}
