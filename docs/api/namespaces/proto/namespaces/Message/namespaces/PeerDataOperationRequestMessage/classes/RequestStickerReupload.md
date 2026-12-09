# Class: RequestStickerReupload

Defined in: [WAProto/index.d.ts:6762](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6762)

## Implements

- [`IRequestStickerReupload`](../interfaces/IRequestStickerReupload.md)

## Constructors

### new RequestStickerReupload()

> **new RequestStickerReupload**(`p`?): [`RequestStickerReupload`](RequestStickerReupload.md)

Defined in: [WAProto/index.d.ts:6763](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6763)

#### Parameters

##### p?

[`IRequestStickerReupload`](../interfaces/IRequestStickerReupload.md)

#### Returns

[`RequestStickerReupload`](RequestStickerReupload.md)

## Properties

### fileSha256?

> `optional` **fileSha256**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6764](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6764)

#### Implementation of

[`IRequestStickerReupload`](../interfaces/IRequestStickerReupload.md).[`fileSha256`](../interfaces/IRequestStickerReupload.md#filesha256)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6770](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6770)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`RequestStickerReupload`](RequestStickerReupload.md)

Defined in: [WAProto/index.d.ts:6765](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6765)

#### Parameters

##### properties?

[`IRequestStickerReupload`](../interfaces/IRequestStickerReupload.md)

#### Returns

[`RequestStickerReupload`](RequestStickerReupload.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`RequestStickerReupload`](RequestStickerReupload.md)

Defined in: [WAProto/index.d.ts:6767](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6767)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`RequestStickerReupload`](RequestStickerReupload.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6766](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6766)

#### Parameters

##### m

[`IRequestStickerReupload`](../interfaces/IRequestStickerReupload.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`RequestStickerReupload`](RequestStickerReupload.md)

Defined in: [WAProto/index.d.ts:6768](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6768)

#### Parameters

##### d

#### Returns

[`RequestStickerReupload`](RequestStickerReupload.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6771](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6771)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6769](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6769)

#### Parameters

##### m

[`RequestStickerReupload`](RequestStickerReupload.md)

##### o?

`IConversionOptions`

#### Returns

`object`
