# Type Alias: PossiblyExtendedCacheStore

> **PossiblyExtendedCacheStore**: [`CacheStore`](CacheStore.md) & `object`

Defined in: [src/Types/Socket.ts:24](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Socket.ts#L24)

## Type declaration

### mdel()?

> `optional` **mdel**: (`keys`) => `void` \| `Promise`\<`void`\> \| `number` \| `boolean`

#### Parameters

##### keys

`string`[]

#### Returns

`void` \| `Promise`\<`void`\> \| `number` \| `boolean`

### mget()?

> `optional` **mget**: \<`T`\>(`keys`) => `Promise`\<`Record`\<`string`, `T` \| `undefined`\>\>

#### Type Parameters

• **T**

#### Parameters

##### keys

`string`[]

#### Returns

`Promise`\<`Record`\<`string`, `T` \| `undefined`\>\>

### mset()?

> `optional` **mset**: \<`T`\>(`entries`) => `Promise`\<`void`\> \| `void` \| `number` \| `boolean`

#### Type Parameters

• **T**

#### Parameters

##### entries

`object`[]

#### Returns

`Promise`\<`void`\> \| `void` \| `number` \| `boolean`
