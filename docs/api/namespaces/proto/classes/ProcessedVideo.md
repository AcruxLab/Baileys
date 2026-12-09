# Class: ProcessedVideo

Defined in: [WAProto/index.d.ts:9095](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9095)

## Implements

- [`IProcessedVideo`](../interfaces/IProcessedVideo.md)

## Constructors

### new ProcessedVideo()

> **new ProcessedVideo**(`p`?): [`ProcessedVideo`](ProcessedVideo.md)

Defined in: [WAProto/index.d.ts:9096](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9096)

#### Parameters

##### p?

[`IProcessedVideo`](../interfaces/IProcessedVideo.md)

#### Returns

[`ProcessedVideo`](ProcessedVideo.md)

## Properties

### bitrate?

> `optional` **bitrate**: `null` \| `number`

Defined in: [WAProto/index.d.ts:9102](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9102)

#### Implementation of

[`IProcessedVideo`](../interfaces/IProcessedVideo.md).[`bitrate`](../interfaces/IProcessedVideo.md#bitrate)

***

### capabilities

> **capabilities**: `string`[]

Defined in: [WAProto/index.d.ts:9104](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9104)

#### Implementation of

[`IProcessedVideo`](../interfaces/IProcessedVideo.md).[`capabilities`](../interfaces/IProcessedVideo.md#capabilities)

***

### directPath?

> `optional` **directPath**: `null` \| `string`

Defined in: [WAProto/index.d.ts:9097](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9097)

#### Implementation of

[`IProcessedVideo`](../interfaces/IProcessedVideo.md).[`directPath`](../interfaces/IProcessedVideo.md#directpath)

***

### fileLength?

> `optional` **fileLength**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:9101](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9101)

#### Implementation of

[`IProcessedVideo`](../interfaces/IProcessedVideo.md).[`fileLength`](../interfaces/IProcessedVideo.md#filelength)

***

### fileSha256?

> `optional` **fileSha256**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:9098](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9098)

#### Implementation of

[`IProcessedVideo`](../interfaces/IProcessedVideo.md).[`fileSha256`](../interfaces/IProcessedVideo.md#filesha256)

***

### height?

> `optional` **height**: `null` \| `number`

Defined in: [WAProto/index.d.ts:9099](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9099)

#### Implementation of

[`IProcessedVideo`](../interfaces/IProcessedVideo.md).[`height`](../interfaces/IProcessedVideo.md#height)

***

### quality?

> `optional` **quality**: `null` \| [`VideoQuality`](../namespaces/ProcessedVideo/enumerations/VideoQuality.md)

Defined in: [WAProto/index.d.ts:9103](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9103)

#### Implementation of

[`IProcessedVideo`](../interfaces/IProcessedVideo.md).[`quality`](../interfaces/IProcessedVideo.md#quality)

***

### width?

> `optional` **width**: `null` \| `number`

Defined in: [WAProto/index.d.ts:9100](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9100)

#### Implementation of

[`IProcessedVideo`](../interfaces/IProcessedVideo.md).[`width`](../interfaces/IProcessedVideo.md#width)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:9110](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9110)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`ProcessedVideo`](ProcessedVideo.md)

Defined in: [WAProto/index.d.ts:9105](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9105)

#### Parameters

##### properties?

[`IProcessedVideo`](../interfaces/IProcessedVideo.md)

#### Returns

[`ProcessedVideo`](ProcessedVideo.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`ProcessedVideo`](ProcessedVideo.md)

Defined in: [WAProto/index.d.ts:9107](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9107)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`ProcessedVideo`](ProcessedVideo.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:9106](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9106)

#### Parameters

##### m

[`IProcessedVideo`](../interfaces/IProcessedVideo.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`ProcessedVideo`](ProcessedVideo.md)

Defined in: [WAProto/index.d.ts:9108](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9108)

#### Parameters

##### d

#### Returns

[`ProcessedVideo`](ProcessedVideo.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:9111](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9111)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:9109](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9109)

#### Parameters

##### m

[`ProcessedVideo`](ProcessedVideo.md)

##### o?

`IConversionOptions`

#### Returns

`object`
