# Class: BotMemoryFact

Defined in: [WAProto/index.d.ts:982](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L982)

## Implements

- [`IBotMemoryFact`](../interfaces/IBotMemoryFact.md)

## Constructors

### new BotMemoryFact()

> **new BotMemoryFact**(`p`?): [`BotMemoryFact`](BotMemoryFact.md)

Defined in: [WAProto/index.d.ts:983](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L983)

#### Parameters

##### p?

[`IBotMemoryFact`](../interfaces/IBotMemoryFact.md)

#### Returns

[`BotMemoryFact`](BotMemoryFact.md)

## Properties

### fact?

> `optional` **fact**: `null` \| `string`

Defined in: [WAProto/index.d.ts:984](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L984)

#### Implementation of

[`IBotMemoryFact`](../interfaces/IBotMemoryFact.md).[`fact`](../interfaces/IBotMemoryFact.md#fact)

***

### factId?

> `optional` **factId**: `null` \| `string`

Defined in: [WAProto/index.d.ts:985](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L985)

#### Implementation of

[`IBotMemoryFact`](../interfaces/IBotMemoryFact.md).[`factId`](../interfaces/IBotMemoryFact.md#factid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:991](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L991)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotMemoryFact`](BotMemoryFact.md)

Defined in: [WAProto/index.d.ts:986](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L986)

#### Parameters

##### properties?

[`IBotMemoryFact`](../interfaces/IBotMemoryFact.md)

#### Returns

[`BotMemoryFact`](BotMemoryFact.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotMemoryFact`](BotMemoryFact.md)

Defined in: [WAProto/index.d.ts:988](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L988)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotMemoryFact`](BotMemoryFact.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:987](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L987)

#### Parameters

##### m

[`IBotMemoryFact`](../interfaces/IBotMemoryFact.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotMemoryFact`](BotMemoryFact.md)

Defined in: [WAProto/index.d.ts:989](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L989)

#### Parameters

##### d

#### Returns

[`BotMemoryFact`](BotMemoryFact.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:992](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L992)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:990](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L990)

#### Parameters

##### m

[`BotMemoryFact`](BotMemoryFact.md)

##### o?

`IConversionOptions`

#### Returns

`object`
