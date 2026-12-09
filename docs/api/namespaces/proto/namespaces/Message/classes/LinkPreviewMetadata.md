# Class: LinkPreviewMetadata

Defined in: [WAProto/index.d.ts:6117](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6117)

## Implements

- [`ILinkPreviewMetadata`](../interfaces/ILinkPreviewMetadata.md)

## Constructors

### new LinkPreviewMetadata()

> **new LinkPreviewMetadata**(`p`?): [`LinkPreviewMetadata`](LinkPreviewMetadata.md)

Defined in: [WAProto/index.d.ts:6118](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6118)

#### Parameters

##### p?

[`ILinkPreviewMetadata`](../interfaces/ILinkPreviewMetadata.md)

#### Returns

[`LinkPreviewMetadata`](LinkPreviewMetadata.md)

## Properties

### fbExperimentId?

> `optional` **fbExperimentId**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6121](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6121)

#### Implementation of

[`ILinkPreviewMetadata`](../interfaces/ILinkPreviewMetadata.md).[`fbExperimentId`](../interfaces/ILinkPreviewMetadata.md#fbexperimentid)

***

### paymentLinkMetadata?

> `optional` **paymentLinkMetadata**: `null` \| [`IPaymentLinkMetadata`](../interfaces/IPaymentLinkMetadata.md)

Defined in: [WAProto/index.d.ts:6119](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6119)

#### Implementation of

[`ILinkPreviewMetadata`](../interfaces/ILinkPreviewMetadata.md).[`paymentLinkMetadata`](../interfaces/ILinkPreviewMetadata.md#paymentlinkmetadata)

***

### urlMetadata?

> `optional` **urlMetadata**: `null` \| [`IURLMetadata`](../interfaces/IURLMetadata.md)

Defined in: [WAProto/index.d.ts:6120](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6120)

#### Implementation of

[`ILinkPreviewMetadata`](../interfaces/ILinkPreviewMetadata.md).[`urlMetadata`](../interfaces/ILinkPreviewMetadata.md#urlmetadata)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6127](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6127)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LinkPreviewMetadata`](LinkPreviewMetadata.md)

Defined in: [WAProto/index.d.ts:6122](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6122)

#### Parameters

##### properties?

[`ILinkPreviewMetadata`](../interfaces/ILinkPreviewMetadata.md)

#### Returns

[`LinkPreviewMetadata`](LinkPreviewMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LinkPreviewMetadata`](LinkPreviewMetadata.md)

Defined in: [WAProto/index.d.ts:6124](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6124)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LinkPreviewMetadata`](LinkPreviewMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6123](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6123)

#### Parameters

##### m

[`ILinkPreviewMetadata`](../interfaces/ILinkPreviewMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LinkPreviewMetadata`](LinkPreviewMetadata.md)

Defined in: [WAProto/index.d.ts:6125](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6125)

#### Parameters

##### d

#### Returns

[`LinkPreviewMetadata`](LinkPreviewMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6128](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6128)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6126](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6126)

#### Parameters

##### m

[`LinkPreviewMetadata`](LinkPreviewMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
