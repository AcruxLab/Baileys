# Class: MMSThumbnailMetadata

Defined in: [WAProto/index.d.ts:6410](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6410)

## Implements

- [`IMMSThumbnailMetadata`](../interfaces/IMMSThumbnailMetadata.md)

## Constructors

### new MMSThumbnailMetadata()

> **new MMSThumbnailMetadata**(`p`?): [`MMSThumbnailMetadata`](MMSThumbnailMetadata.md)

Defined in: [WAProto/index.d.ts:6411](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6411)

#### Parameters

##### p?

[`IMMSThumbnailMetadata`](../interfaces/IMMSThumbnailMetadata.md)

#### Returns

[`MMSThumbnailMetadata`](MMSThumbnailMetadata.md)

## Properties

### mediaKey?

> `optional` **mediaKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:6415](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6415)

#### Implementation of

[`IMMSThumbnailMetadata`](../interfaces/IMMSThumbnailMetadata.md).[`mediaKey`](../interfaces/IMMSThumbnailMetadata.md#mediakey)

***

### mediaKeyTimestamp?

> `optional` **mediaKeyTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:6416](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6416)

#### Implementation of

[`IMMSThumbnailMetadata`](../interfaces/IMMSThumbnailMetadata.md).[`mediaKeyTimestamp`](../interfaces/IMMSThumbnailMetadata.md#mediakeytimestamp)

***

### thumbnailDirectPath?

> `optional` **thumbnailDirectPath**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6412](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6412)

#### Implementation of

[`IMMSThumbnailMetadata`](../interfaces/IMMSThumbnailMetadata.md).[`thumbnailDirectPath`](../interfaces/IMMSThumbnailMetadata.md#thumbnaildirectpath)

***

### thumbnailEncSha256?

> `optional` **thumbnailEncSha256**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:6414](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6414)

#### Implementation of

[`IMMSThumbnailMetadata`](../interfaces/IMMSThumbnailMetadata.md).[`thumbnailEncSha256`](../interfaces/IMMSThumbnailMetadata.md#thumbnailencsha256)

***

### thumbnailHeight?

> `optional` **thumbnailHeight**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6417](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6417)

#### Implementation of

[`IMMSThumbnailMetadata`](../interfaces/IMMSThumbnailMetadata.md).[`thumbnailHeight`](../interfaces/IMMSThumbnailMetadata.md#thumbnailheight)

***

### thumbnailSha256?

> `optional` **thumbnailSha256**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:6413](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6413)

#### Implementation of

[`IMMSThumbnailMetadata`](../interfaces/IMMSThumbnailMetadata.md).[`thumbnailSha256`](../interfaces/IMMSThumbnailMetadata.md#thumbnailsha256)

***

### thumbnailWidth?

> `optional` **thumbnailWidth**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6418](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6418)

#### Implementation of

[`IMMSThumbnailMetadata`](../interfaces/IMMSThumbnailMetadata.md).[`thumbnailWidth`](../interfaces/IMMSThumbnailMetadata.md#thumbnailwidth)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6424](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6424)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`MMSThumbnailMetadata`](MMSThumbnailMetadata.md)

Defined in: [WAProto/index.d.ts:6419](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6419)

#### Parameters

##### properties?

[`IMMSThumbnailMetadata`](../interfaces/IMMSThumbnailMetadata.md)

#### Returns

[`MMSThumbnailMetadata`](MMSThumbnailMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`MMSThumbnailMetadata`](MMSThumbnailMetadata.md)

Defined in: [WAProto/index.d.ts:6421](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6421)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`MMSThumbnailMetadata`](MMSThumbnailMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6420](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6420)

#### Parameters

##### m

[`IMMSThumbnailMetadata`](../interfaces/IMMSThumbnailMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`MMSThumbnailMetadata`](MMSThumbnailMetadata.md)

Defined in: [WAProto/index.d.ts:6422](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6422)

#### Parameters

##### d

#### Returns

[`MMSThumbnailMetadata`](MMSThumbnailMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6425](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6425)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6423](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6423)

#### Parameters

##### m

[`MMSThumbnailMetadata`](MMSThumbnailMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
