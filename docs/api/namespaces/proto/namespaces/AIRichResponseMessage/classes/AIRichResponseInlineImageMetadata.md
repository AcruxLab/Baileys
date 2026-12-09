# Class: AIRichResponseInlineImageMetadata

Defined in: [WAProto/index.d.ts:351](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L351)

## Implements

- [`IAIRichResponseInlineImageMetadata`](../interfaces/IAIRichResponseInlineImageMetadata.md)

## Constructors

### new AIRichResponseInlineImageMetadata()

> **new AIRichResponseInlineImageMetadata**(`p`?): [`AIRichResponseInlineImageMetadata`](AIRichResponseInlineImageMetadata.md)

Defined in: [WAProto/index.d.ts:352](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L352)

#### Parameters

##### p?

[`IAIRichResponseInlineImageMetadata`](../interfaces/IAIRichResponseInlineImageMetadata.md)

#### Returns

[`AIRichResponseInlineImageMetadata`](AIRichResponseInlineImageMetadata.md)

## Properties

### alignment?

> `optional` **alignment**: `null` \| [`AIRichResponseImageAlignment`](../namespaces/AIRichResponseInlineImageMetadata/enumerations/AIRichResponseImageAlignment.md)

Defined in: [WAProto/index.d.ts:355](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L355)

#### Implementation of

[`IAIRichResponseInlineImageMetadata`](../interfaces/IAIRichResponseInlineImageMetadata.md).[`alignment`](../interfaces/IAIRichResponseInlineImageMetadata.md#alignment)

***

### imageText?

> `optional` **imageText**: `null` \| `string`

Defined in: [WAProto/index.d.ts:354](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L354)

#### Implementation of

[`IAIRichResponseInlineImageMetadata`](../interfaces/IAIRichResponseInlineImageMetadata.md).[`imageText`](../interfaces/IAIRichResponseInlineImageMetadata.md#imagetext)

***

### imageUrl?

> `optional` **imageUrl**: `null` \| [`IAIRichResponseImageURL`](../interfaces/IAIRichResponseImageURL.md)

Defined in: [WAProto/index.d.ts:353](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L353)

#### Implementation of

[`IAIRichResponseInlineImageMetadata`](../interfaces/IAIRichResponseInlineImageMetadata.md).[`imageUrl`](../interfaces/IAIRichResponseInlineImageMetadata.md#imageurl)

***

### tapLinkUrl?

> `optional` **tapLinkUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:356](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L356)

#### Implementation of

[`IAIRichResponseInlineImageMetadata`](../interfaces/IAIRichResponseInlineImageMetadata.md).[`tapLinkUrl`](../interfaces/IAIRichResponseInlineImageMetadata.md#taplinkurl)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:362](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L362)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseInlineImageMetadata`](AIRichResponseInlineImageMetadata.md)

Defined in: [WAProto/index.d.ts:357](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L357)

#### Parameters

##### properties?

[`IAIRichResponseInlineImageMetadata`](../interfaces/IAIRichResponseInlineImageMetadata.md)

#### Returns

[`AIRichResponseInlineImageMetadata`](AIRichResponseInlineImageMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseInlineImageMetadata`](AIRichResponseInlineImageMetadata.md)

Defined in: [WAProto/index.d.ts:359](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L359)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseInlineImageMetadata`](AIRichResponseInlineImageMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:358](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L358)

#### Parameters

##### m

[`IAIRichResponseInlineImageMetadata`](../interfaces/IAIRichResponseInlineImageMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseInlineImageMetadata`](AIRichResponseInlineImageMetadata.md)

Defined in: [WAProto/index.d.ts:360](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L360)

#### Parameters

##### d

#### Returns

[`AIRichResponseInlineImageMetadata`](AIRichResponseInlineImageMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:363](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L363)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:361](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L361)

#### Parameters

##### m

[`AIRichResponseInlineImageMetadata`](AIRichResponseInlineImageMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
