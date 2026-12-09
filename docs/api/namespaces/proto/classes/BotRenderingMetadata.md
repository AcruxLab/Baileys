# Class: BotRenderingMetadata

Defined in: [WAProto/index.d.ts:1549](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1549)

## Implements

- [`IBotRenderingMetadata`](../interfaces/IBotRenderingMetadata.md)

## Constructors

### new BotRenderingMetadata()

> **new BotRenderingMetadata**(`p`?): [`BotRenderingMetadata`](BotRenderingMetadata.md)

Defined in: [WAProto/index.d.ts:1550](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1550)

#### Parameters

##### p?

[`IBotRenderingMetadata`](../interfaces/IBotRenderingMetadata.md)

#### Returns

[`BotRenderingMetadata`](BotRenderingMetadata.md)

## Properties

### keywords

> **keywords**: [`IKeyword`](../namespaces/BotRenderingMetadata/interfaces/IKeyword.md)[]

Defined in: [WAProto/index.d.ts:1551](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1551)

#### Implementation of

[`IBotRenderingMetadata`](../interfaces/IBotRenderingMetadata.md).[`keywords`](../interfaces/IBotRenderingMetadata.md#keywords)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1557](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1557)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotRenderingMetadata`](BotRenderingMetadata.md)

Defined in: [WAProto/index.d.ts:1552](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1552)

#### Parameters

##### properties?

[`IBotRenderingMetadata`](../interfaces/IBotRenderingMetadata.md)

#### Returns

[`BotRenderingMetadata`](BotRenderingMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotRenderingMetadata`](BotRenderingMetadata.md)

Defined in: [WAProto/index.d.ts:1554](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1554)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotRenderingMetadata`](BotRenderingMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1553](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1553)

#### Parameters

##### m

[`IBotRenderingMetadata`](../interfaces/IBotRenderingMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotRenderingMetadata`](BotRenderingMetadata.md)

Defined in: [WAProto/index.d.ts:1555](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1555)

#### Parameters

##### d

#### Returns

[`BotRenderingMetadata`](BotRenderingMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1558](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1558)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1556](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1556)

#### Parameters

##### m

[`BotRenderingMetadata`](BotRenderingMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
