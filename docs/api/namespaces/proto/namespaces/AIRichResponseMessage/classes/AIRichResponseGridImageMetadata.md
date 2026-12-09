# Class: AIRichResponseGridImageMetadata

Defined in: [WAProto/index.d.ts:311](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L311)

## Implements

- [`IAIRichResponseGridImageMetadata`](../interfaces/IAIRichResponseGridImageMetadata.md)

## Constructors

### new AIRichResponseGridImageMetadata()

> **new AIRichResponseGridImageMetadata**(`p`?): [`AIRichResponseGridImageMetadata`](AIRichResponseGridImageMetadata.md)

Defined in: [WAProto/index.d.ts:312](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L312)

#### Parameters

##### p?

[`IAIRichResponseGridImageMetadata`](../interfaces/IAIRichResponseGridImageMetadata.md)

#### Returns

[`AIRichResponseGridImageMetadata`](AIRichResponseGridImageMetadata.md)

## Properties

### gridImageUrl?

> `optional` **gridImageUrl**: `null` \| [`IAIRichResponseImageURL`](../interfaces/IAIRichResponseImageURL.md)

Defined in: [WAProto/index.d.ts:313](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L313)

#### Implementation of

[`IAIRichResponseGridImageMetadata`](../interfaces/IAIRichResponseGridImageMetadata.md).[`gridImageUrl`](../interfaces/IAIRichResponseGridImageMetadata.md#gridimageurl)

***

### imageUrls

> **imageUrls**: [`IAIRichResponseImageURL`](../interfaces/IAIRichResponseImageURL.md)[]

Defined in: [WAProto/index.d.ts:314](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L314)

#### Implementation of

[`IAIRichResponseGridImageMetadata`](../interfaces/IAIRichResponseGridImageMetadata.md).[`imageUrls`](../interfaces/IAIRichResponseGridImageMetadata.md#imageurls)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:320](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L320)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseGridImageMetadata`](AIRichResponseGridImageMetadata.md)

Defined in: [WAProto/index.d.ts:315](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L315)

#### Parameters

##### properties?

[`IAIRichResponseGridImageMetadata`](../interfaces/IAIRichResponseGridImageMetadata.md)

#### Returns

[`AIRichResponseGridImageMetadata`](AIRichResponseGridImageMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseGridImageMetadata`](AIRichResponseGridImageMetadata.md)

Defined in: [WAProto/index.d.ts:317](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L317)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseGridImageMetadata`](AIRichResponseGridImageMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:316](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L316)

#### Parameters

##### m

[`IAIRichResponseGridImageMetadata`](../interfaces/IAIRichResponseGridImageMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseGridImageMetadata`](AIRichResponseGridImageMetadata.md)

Defined in: [WAProto/index.d.ts:318](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L318)

#### Parameters

##### d

#### Returns

[`AIRichResponseGridImageMetadata`](AIRichResponseGridImageMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:321](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L321)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:319](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L319)

#### Parameters

##### m

[`AIRichResponseGridImageMetadata`](AIRichResponseGridImageMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
