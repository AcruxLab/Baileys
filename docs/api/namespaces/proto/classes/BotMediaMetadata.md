# Class: BotMediaMetadata

Defined in: [WAProto/index.d.ts:950](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L950)

## Implements

- [`IBotMediaMetadata`](../interfaces/IBotMediaMetadata.md)

## Constructors

### new BotMediaMetadata()

> **new BotMediaMetadata**(`p`?): [`BotMediaMetadata`](BotMediaMetadata.md)

Defined in: [WAProto/index.d.ts:951](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L951)

#### Parameters

##### p?

[`IBotMediaMetadata`](../interfaces/IBotMediaMetadata.md)

#### Returns

[`BotMediaMetadata`](BotMediaMetadata.md)

## Properties

### directPath?

> `optional` **directPath**: `null` \| `string`

Defined in: [WAProto/index.d.ts:955](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L955)

#### Implementation of

[`IBotMediaMetadata`](../interfaces/IBotMediaMetadata.md).[`directPath`](../interfaces/IBotMediaMetadata.md#directpath)

***

### fileEncSha256?

> `optional` **fileEncSha256**: `null` \| `string`

Defined in: [WAProto/index.d.ts:954](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L954)

#### Implementation of

[`IBotMediaMetadata`](../interfaces/IBotMediaMetadata.md).[`fileEncSha256`](../interfaces/IBotMediaMetadata.md#fileencsha256)

***

### fileSha256?

> `optional` **fileSha256**: `null` \| `string`

Defined in: [WAProto/index.d.ts:952](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L952)

#### Implementation of

[`IBotMediaMetadata`](../interfaces/IBotMediaMetadata.md).[`fileSha256`](../interfaces/IBotMediaMetadata.md#filesha256)

***

### mediaKey?

> `optional` **mediaKey**: `null` \| `string`

Defined in: [WAProto/index.d.ts:953](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L953)

#### Implementation of

[`IBotMediaMetadata`](../interfaces/IBotMediaMetadata.md).[`mediaKey`](../interfaces/IBotMediaMetadata.md#mediakey)

***

### mediaKeyTimestamp?

> `optional` **mediaKeyTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:956](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L956)

#### Implementation of

[`IBotMediaMetadata`](../interfaces/IBotMediaMetadata.md).[`mediaKeyTimestamp`](../interfaces/IBotMediaMetadata.md#mediakeytimestamp)

***

### mimetype?

> `optional` **mimetype**: `null` \| `string`

Defined in: [WAProto/index.d.ts:957](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L957)

#### Implementation of

[`IBotMediaMetadata`](../interfaces/IBotMediaMetadata.md).[`mimetype`](../interfaces/IBotMediaMetadata.md#mimetype)

***

### orientationType?

> `optional` **orientationType**: `null` \| [`OrientationType`](../namespaces/BotMediaMetadata/enumerations/OrientationType.md)

Defined in: [WAProto/index.d.ts:958](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L958)

#### Implementation of

[`IBotMediaMetadata`](../interfaces/IBotMediaMetadata.md).[`orientationType`](../interfaces/IBotMediaMetadata.md#orientationtype)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:964](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L964)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotMediaMetadata`](BotMediaMetadata.md)

Defined in: [WAProto/index.d.ts:959](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L959)

#### Parameters

##### properties?

[`IBotMediaMetadata`](../interfaces/IBotMediaMetadata.md)

#### Returns

[`BotMediaMetadata`](BotMediaMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotMediaMetadata`](BotMediaMetadata.md)

Defined in: [WAProto/index.d.ts:961](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L961)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotMediaMetadata`](BotMediaMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:960](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L960)

#### Parameters

##### m

[`IBotMediaMetadata`](../interfaces/IBotMediaMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotMediaMetadata`](BotMediaMetadata.md)

Defined in: [WAProto/index.d.ts:962](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L962)

#### Parameters

##### d

#### Returns

[`BotMediaMetadata`](BotMediaMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:965](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L965)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:963](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L963)

#### Parameters

##### m

[`BotMediaMetadata`](BotMediaMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
