function pattern(str) {
  let string = str.replace(/([+{($^|.\\])/g, '\\$1')
  string = string.replace(/(^|[^\\])([*?])/g, '$1.$2')
  string = `^${string}$`

  const p = new RegExp(string)
  return p.test.bind(p)
}

function getCountAndMatch(args) {
  if (args.length > 4) {
    throw new Error('Too many arguments')
  }
  if (args.length % 2 !== 0) {
    throw new Error('Args should be provided by pair (name & value)')
  }

  let count = 10
  let matchPattern = null

  for (let i = 0; i < args.length; i += 2) {
    const option = String(args[i]).toUpperCase()
    const value = args[i + 1]
    if (option === 'MATCH') {
      matchPattern = pattern(String(value))
    } else if (option === 'COUNT') {
      count = parseInt(value, 10)
      if (Number.isNaN(count)) {
        throw new Error('count must be integer')
      }
    } else {
      throw new Error(`Unknown option ${option}`)
    }
  }
  return [count, matchPattern]
}

// allKeysOrEntries and keysOrEntries are either:
// - an array of keys: ['key1', 'key2']
// - an array of entries: [['key1', 'value1'], ['key2', 'value2']]
export function scanHelper(allKeysOrEntries, size, cursorStart, ...args) {
  const cursor = parseInt(cursorStart, 10)
  if (Number.isNaN(cursor)) {
    throw new Error('Cursor must be integer')
  }
  const [count, matchPattern] = getCountAndMatch(args)
  let nextCursor = cursor + count
  const keysOrEntries = allKeysOrEntries.slice(cursor, nextCursor)

  // Apply MATCH filtering _after_ getting number of keys
  if (matchPattern) {
    let i = 0
    while (i < keysOrEntries.length)
      if (!matchPattern(keysOrEntries[i])) {
        keysOrEntries.splice(i, size)
      } else {
        i += size
      }
  }

  // Return 0 when iteration is complete.
  if (nextCursor >= allKeysOrEntries.length) {
    nextCursor = 0
  }

  return [String(nextCursor), keysOrEntries]
}
