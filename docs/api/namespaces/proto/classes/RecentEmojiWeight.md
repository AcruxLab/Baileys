# Class: RecentEmojiWeight

Defined in: [WAProto/index.d.ts:9189](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9189)

## Implements

- [`IRecentEmojiWeight`](../interfaces/IRecentEmojiWeight.md)

## Constructors

### new RecentEmojiWeight()

> **new RecentEmojiWeight**(`p`?): [`RecentEmojiWeight`](RecentEmojiWeight.md)

Defined in: [WAProto/index.d.ts:9190](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9190)

#### Parameters

##### p?

[`IRecentEmojiWeight`](../interfaces/IRecentEmojiWeight.md)

#### Returns

[`RecentEmojiWeight`](RecentEmojiWeight.md)

## Properties

### emoji?

> `optional` **emoji**: `null` \| `string`

Defined in: [WAProto/index.d.ts:9191](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9191)

#### Implementation of

[`IRecentEmojiWeight`](../interfaces/IRecentEmojiWeight.md).[`emoji`](../interfaces/IRecentEmojiWeight.md#emoji)

***

### weight?

> `optional` **weight**: `null` \| `number`

Defined in: [WAProto/index.d.ts:9192](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9192)

#### Implementation of

[`IRecentEmojiWeight`](../interfaces/IRecentEmojiWeight.md).[`weight`](../interfaces/IRecentEmojiWeight.md#weight)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:9198](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9198)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`RecentEmojiWeight`](RecentEmojiWeight.md)

Defined in: [WAProto/index.d.ts:9193](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9193)

#### Parameters

##### properties?

[`IRecentEmojiWeight`](../interfaces/IRecentEmojiWeight.md)

#### Returns

[`RecentEmojiWeight`](RecentEmojiWeight.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`RecentEmojiWeight`](RecentEmojiWeight.md)

Defined in: [WAProto/index.d.ts:9195](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9195)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`RecentEmojiWeight`](RecentEmojiWeight.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:9194](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9194)

#### Parameters

##### m

[`IRecentEmojiWeight`](../interfaces/IRecentEmojiWeight.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`RecentEmojiWeight`](RecentEmojiWeight.md)

Defined in: [WAProto/index.d.ts:9196](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9196)

#### Parameters

##### d

#### Returns

[`RecentEmojiWeight`](RecentEmojiWeight.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:9199](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9199)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:9197](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9197)

#### Parameters

##### m

[`RecentEmojiWeight`](RecentEmojiWeight.md)

##### o?

`IConversionOptions`

#### Returns

`object`
