# Class: BotSessionMetadata

Defined in: [WAProto/index.d.ts:1587](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1587)

## Implements

- [`IBotSessionMetadata`](../interfaces/IBotSessionMetadata.md)

## Constructors

### new BotSessionMetadata()

> **new BotSessionMetadata**(`p`?): [`BotSessionMetadata`](BotSessionMetadata.md)

Defined in: [WAProto/index.d.ts:1588](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1588)

#### Parameters

##### p?

[`IBotSessionMetadata`](../interfaces/IBotSessionMetadata.md)

#### Returns

[`BotSessionMetadata`](BotSessionMetadata.md)

## Properties

### sessionId?

> `optional` **sessionId**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1589](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1589)

#### Implementation of

[`IBotSessionMetadata`](../interfaces/IBotSessionMetadata.md).[`sessionId`](../interfaces/IBotSessionMetadata.md#sessionid)

***

### sessionSource?

> `optional` **sessionSource**: `null` \| [`BotSessionSource`](../enumerations/BotSessionSource.md)

Defined in: [WAProto/index.d.ts:1590](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1590)

#### Implementation of

[`IBotSessionMetadata`](../interfaces/IBotSessionMetadata.md).[`sessionSource`](../interfaces/IBotSessionMetadata.md#sessionsource)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1596](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1596)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotSessionMetadata`](BotSessionMetadata.md)

Defined in: [WAProto/index.d.ts:1591](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1591)

#### Parameters

##### properties?

[`IBotSessionMetadata`](../interfaces/IBotSessionMetadata.md)

#### Returns

[`BotSessionMetadata`](BotSessionMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotSessionMetadata`](BotSessionMetadata.md)

Defined in: [WAProto/index.d.ts:1593](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1593)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotSessionMetadata`](BotSessionMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1592](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1592)

#### Parameters

##### m

[`IBotSessionMetadata`](../interfaces/IBotSessionMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotSessionMetadata`](BotSessionMetadata.md)

Defined in: [WAProto/index.d.ts:1594](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1594)

#### Parameters

##### d

#### Returns

[`BotSessionMetadata`](BotSessionMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1597](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1597)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1595](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1595)

#### Parameters

##### m

[`BotSessionMetadata`](BotSessionMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
