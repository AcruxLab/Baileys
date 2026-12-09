# Class: BotMemoryMetadata

Defined in: [WAProto/index.d.ts:1001](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1001)

## Implements

- [`IBotMemoryMetadata`](../interfaces/IBotMemoryMetadata.md)

## Constructors

### new BotMemoryMetadata()

> **new BotMemoryMetadata**(`p`?): [`BotMemoryMetadata`](BotMemoryMetadata.md)

Defined in: [WAProto/index.d.ts:1002](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1002)

#### Parameters

##### p?

[`IBotMemoryMetadata`](../interfaces/IBotMemoryMetadata.md)

#### Returns

[`BotMemoryMetadata`](BotMemoryMetadata.md)

## Properties

### addedFacts

> **addedFacts**: [`IBotMemoryFact`](../interfaces/IBotMemoryFact.md)[]

Defined in: [WAProto/index.d.ts:1003](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1003)

#### Implementation of

[`IBotMemoryMetadata`](../interfaces/IBotMemoryMetadata.md).[`addedFacts`](../interfaces/IBotMemoryMetadata.md#addedfacts)

***

### disclaimer?

> `optional` **disclaimer**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1005](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1005)

#### Implementation of

[`IBotMemoryMetadata`](../interfaces/IBotMemoryMetadata.md).[`disclaimer`](../interfaces/IBotMemoryMetadata.md#disclaimer)

***

### removedFacts

> **removedFacts**: [`IBotMemoryFact`](../interfaces/IBotMemoryFact.md)[]

Defined in: [WAProto/index.d.ts:1004](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1004)

#### Implementation of

[`IBotMemoryMetadata`](../interfaces/IBotMemoryMetadata.md).[`removedFacts`](../interfaces/IBotMemoryMetadata.md#removedfacts)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1011](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1011)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotMemoryMetadata`](BotMemoryMetadata.md)

Defined in: [WAProto/index.d.ts:1006](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1006)

#### Parameters

##### properties?

[`IBotMemoryMetadata`](../interfaces/IBotMemoryMetadata.md)

#### Returns

[`BotMemoryMetadata`](BotMemoryMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotMemoryMetadata`](BotMemoryMetadata.md)

Defined in: [WAProto/index.d.ts:1008](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1008)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotMemoryMetadata`](BotMemoryMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1007](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1007)

#### Parameters

##### m

[`IBotMemoryMetadata`](../interfaces/IBotMemoryMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotMemoryMetadata`](BotMemoryMetadata.md)

Defined in: [WAProto/index.d.ts:1009](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1009)

#### Parameters

##### d

#### Returns

[`BotMemoryMetadata`](BotMemoryMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1012](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1012)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1010](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1010)

#### Parameters

##### m

[`BotMemoryMetadata`](BotMemoryMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
