# Type Alias: CacheStore

> **CacheStore**: `object`

Defined in: [src/Types/Socket.ts:13](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Socket.ts#L13)

## Type declaration

### del()

delete a key from the cache

#### Parameters

##### key

`string`

#### Returns

`number` \| `boolean` \| `void` \| `Promise`\<`void`\>

### flushAll()

flush all data

#### Returns

`void` \| `Promise`\<`void`\>

### get()

get a cached key and change the stats

#### Type Parameters

• **T**

#### Parameters

##### key

`string`

#### Returns

`undefined` \| `T` \| `Promise`\<`T`\>

### set()

set a key in the cache

#### Type Parameters

• **T**

#### Parameters

##### key

`string`

##### value

`T`

#### Returns

`number` \| `boolean` \| `void` \| `Promise`\<`void`\>
