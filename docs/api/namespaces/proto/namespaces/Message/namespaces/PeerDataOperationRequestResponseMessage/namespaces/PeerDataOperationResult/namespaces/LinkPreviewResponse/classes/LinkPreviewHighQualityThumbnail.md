# Class: LinkPreviewHighQualityThumbnail

Defined in: [WAProto/index.d.ts:6949](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6949)

## Implements

- [`ILinkPreviewHighQualityThumbnail`](../interfaces/ILinkPreviewHighQualityThumbnail.md)

## Constructors

### new LinkPreviewHighQualityThumbnail()

> **new LinkPreviewHighQualityThumbnail**(`p`?): [`LinkPreviewHighQualityThumbnail`](LinkPreviewHighQualityThumbnail.md)

Defined in: [WAProto/index.d.ts:6950](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6950)

#### Parameters

##### p?

[`ILinkPreviewHighQualityThumbnail`](../interfaces/ILinkPreviewHighQualityThumbnail.md)

#### Returns

[`LinkPreviewHighQualityThumbnail`](LinkPreviewHighQualityThumbnail.md)

## Properties

### directPath?

> `optional` **directPath**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6951](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6951)

#### Implementation of

[`ILinkPreviewHighQualityThumbnail`](../interfaces/ILinkPreviewHighQualityThumbnail.md).[`directPath`](../interfaces/ILinkPreviewHighQualityThumbnail.md#directpath)

***

### encThumbHash?

> `optional` **encThumbHash**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6953](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6953)

#### Implementation of

[`ILinkPreviewHighQualityThumbnail`](../interfaces/ILinkPreviewHighQualityThumbnail.md).[`encThumbHash`](../interfaces/ILinkPreviewHighQualityThumbnail.md#encthumbhash)

***

### mediaKey?

> `optional` **mediaKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:6954](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6954)

#### Implementation of

[`ILinkPreviewHighQualityThumbnail`](../interfaces/ILinkPreviewHighQualityThumbnail.md).[`mediaKey`](../interfaces/ILinkPreviewHighQualityThumbnail.md#mediakey)

***

### mediaKeyTimestampMs?

> `optional` **mediaKeyTimestampMs**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:6955](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6955)

#### Implementation of

[`ILinkPreviewHighQualityThumbnail`](../interfaces/ILinkPreviewHighQualityThumbnail.md).[`mediaKeyTimestampMs`](../interfaces/ILinkPreviewHighQualityThumbnail.md#mediakeytimestampms)

***

### thumbHash?

> `optional` **thumbHash**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6952](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6952)

#### Implementation of

[`ILinkPreviewHighQualityThumbnail`](../interfaces/ILinkPreviewHighQualityThumbnail.md).[`thumbHash`](../interfaces/ILinkPreviewHighQualityThumbnail.md#thumbhash)

***

### thumbHeight?

> `optional` **thumbHeight**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6957](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6957)

#### Implementation of

[`ILinkPreviewHighQualityThumbnail`](../interfaces/ILinkPreviewHighQualityThumbnail.md).[`thumbHeight`](../interfaces/ILinkPreviewHighQualityThumbnail.md#thumbheight)

***

### thumbWidth?

> `optional` **thumbWidth**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6956](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6956)

#### Implementation of

[`ILinkPreviewHighQualityThumbnail`](../interfaces/ILinkPreviewHighQualityThumbnail.md).[`thumbWidth`](../interfaces/ILinkPreviewHighQualityThumbnail.md#thumbwidth)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6963](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6963)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LinkPreviewHighQualityThumbnail`](LinkPreviewHighQualityThumbnail.md)

Defined in: [WAProto/index.d.ts:6958](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6958)

#### Parameters

##### properties?

[`ILinkPreviewHighQualityThumbnail`](../interfaces/ILinkPreviewHighQualityThumbnail.md)

#### Returns

[`LinkPreviewHighQualityThumbnail`](LinkPreviewHighQualityThumbnail.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LinkPreviewHighQualityThumbnail`](LinkPreviewHighQualityThumbnail.md)

Defined in: [WAProto/index.d.ts:6960](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6960)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LinkPreviewHighQualityThumbnail`](LinkPreviewHighQualityThumbnail.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6959](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6959)

#### Parameters

##### m

[`ILinkPreviewHighQualityThumbnail`](../interfaces/ILinkPreviewHighQualityThumbnail.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LinkPreviewHighQualityThumbnail`](LinkPreviewHighQualityThumbnail.md)

Defined in: [WAProto/index.d.ts:6961](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6961)

#### Parameters

##### d

#### Returns

[`LinkPreviewHighQualityThumbnail`](LinkPreviewHighQualityThumbnail.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6964](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6964)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6962](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6962)

#### Parameters

##### m

[`LinkPreviewHighQualityThumbnail`](LinkPreviewHighQualityThumbnail.md)

##### o?

`IConversionOptions`

#### Returns

`object`
