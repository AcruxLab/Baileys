# Class: BotMemuMetadata

Defined in: [WAProto/index.d.ts:1019](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1019)

## Implements

- [`IBotMemuMetadata`](../interfaces/IBotMemuMetadata.md)

## Constructors

### new BotMemuMetadata()

> **new BotMemuMetadata**(`p`?): [`BotMemuMetadata`](BotMemuMetadata.md)

Defined in: [WAProto/index.d.ts:1020](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1020)

#### Parameters

##### p?

[`IBotMemuMetadata`](../interfaces/IBotMemuMetadata.md)

#### Returns

[`BotMemuMetadata`](BotMemuMetadata.md)

## Properties

### faceImages

> **faceImages**: [`IBotMediaMetadata`](../interfaces/IBotMediaMetadata.md)[]

Defined in: [WAProto/index.d.ts:1021](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1021)

#### Implementation of

[`IBotMemuMetadata`](../interfaces/IBotMemuMetadata.md).[`faceImages`](../interfaces/IBotMemuMetadata.md#faceimages)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1027](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1027)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotMemuMetadata`](BotMemuMetadata.md)

Defined in: [WAProto/index.d.ts:1022](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1022)

#### Parameters

##### properties?

[`IBotMemuMetadata`](../interfaces/IBotMemuMetadata.md)

#### Returns

[`BotMemuMetadata`](BotMemuMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotMemuMetadata`](BotMemuMetadata.md)

Defined in: [WAProto/index.d.ts:1024](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1024)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotMemuMetadata`](BotMemuMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1023](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1023)

#### Parameters

##### m

[`IBotMemuMetadata`](../interfaces/IBotMemuMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotMemuMetadata`](BotMemuMetadata.md)

Defined in: [WAProto/index.d.ts:1025](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1025)

#### Parameters

##### d

#### Returns

[`BotMemuMetadata`](BotMemuMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1028](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1028)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1026](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1026)

#### Parameters

##### m

[`BotMemuMetadata`](BotMemuMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
