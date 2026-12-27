import Redis from 'ioredis'

// eslint-disable-next-line import/no-relative-parent-imports
import { runTwinSuite } from '../../../test-utils'

runTwinSuite('get', (command, equals) => {
  describe(command, () => {
    it('should return null on keys that do not exist', async () => {
      const redis = new Redis()

      expect(await redis[command]('foo')).toBe(null)
      redis.disconnect()
    })

    it('should return value of key', async () => {
      const redis = new Redis()
      await redis.set('foo', 'bar')

      expect(equals(await redis[command]('foo'), 'bar')).toBe(true)
      redis.disconnect()
    })

    it('should throw on keys that do not hold a string', async () => {
      const redis = new Redis()
      await redis.hset('myhash', 'field', 'value')
      await redis.sadd('myset', 'member')
      await redis.rpush('mylist', 'item')
      await redis.zadd('myzset', 1, 'member')

      const error =
        'WRONGTYPE Operation against a key holding the wrong kind of value'
      await expect(redis[command]('myhash')).rejects.toThrow(error)
      await expect(redis[command]('myset')).rejects.toThrow(error)
      await expect(redis[command]('mylist')).rejects.toThrow(error)
      await expect(redis[command]('myzset')).rejects.toThrow(error)
      redis.disconnect()
    })

    if (command.endsWith('Buffer')) {
      it('should return value of a binary key unchanged', async () => {
        const redis = new Redis()
        const value = Buffer.from('1T+HJWDNyTa4jJXwoBbV6Q==', 'base64')
        await redis.set('foo', value)

        expect(equals(await redis[command]('foo'), value)).toBe(true)
        redis.disconnect()
      })
    }
  })
})
