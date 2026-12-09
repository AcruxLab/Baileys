# Class: AIRichResponseContentItemsMetadata

Defined in: [WAProto/index.d.ts:215](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L215)

## Implements

- [`IAIRichResponseContentItemsMetadata`](../interfaces/IAIRichResponseContentItemsMetadata.md)

## Constructors

### new AIRichResponseContentItemsMetadata()

> **new AIRichResponseContentItemsMetadata**(`p`?): [`AIRichResponseContentItemsMetadata`](AIRichResponseContentItemsMetadata.md)

Defined in: [WAProto/index.d.ts:216](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L216)

#### Parameters

##### p?

[`IAIRichResponseContentItemsMetadata`](../interfaces/IAIRichResponseContentItemsMetadata.md)

#### Returns

[`AIRichResponseContentItemsMetadata`](AIRichResponseContentItemsMetadata.md)

## Properties

### contentType?

> `optional` **contentType**: `null` \| [`ContentType`](../namespaces/AIRichResponseContentItemsMetadata/enumerations/ContentType.md)

Defined in: [WAProto/index.d.ts:218](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L218)

#### Implementation of

[`IAIRichResponseContentItemsMetadata`](../interfaces/IAIRichResponseContentItemsMetadata.md).[`contentType`](../interfaces/IAIRichResponseContentItemsMetadata.md#contenttype)

***

### itemsMetadata

> **itemsMetadata**: [`IAIRichResponseContentItemMetadata`](../namespaces/AIRichResponseContentItemsMetadata/interfaces/IAIRichResponseContentItemMetadata.md)[]

Defined in: [WAProto/index.d.ts:217](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L217)

#### Implementation of

[`IAIRichResponseContentItemsMetadata`](../interfaces/IAIRichResponseContentItemsMetadata.md).[`itemsMetadata`](../interfaces/IAIRichResponseContentItemsMetadata.md#itemsmetadata)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:224](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L224)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseContentItemsMetadata`](AIRichResponseContentItemsMetadata.md)

Defined in: [WAProto/index.d.ts:219](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L219)

#### Parameters

##### properties?

[`IAIRichResponseContentItemsMetadata`](../interfaces/IAIRichResponseContentItemsMetadata.md)

#### Returns

[`AIRichResponseContentItemsMetadata`](AIRichResponseContentItemsMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseContentItemsMetadata`](AIRichResponseContentItemsMetadata.md)

Defined in: [WAProto/index.d.ts:221](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L221)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseContentItemsMetadata`](AIRichResponseContentItemsMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:220](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L220)

#### Parameters

##### m

[`IAIRichResponseContentItemsMetadata`](../interfaces/IAIRichResponseContentItemsMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseContentItemsMetadata`](AIRichResponseContentItemsMetadata.md)

Defined in: [WAProto/index.d.ts:222](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L222)

#### Parameters

##### d

#### Returns

[`AIRichResponseContentItemsMetadata`](AIRichResponseContentItemsMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:225](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L225)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:223](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L223)

#### Parameters

##### m

[`AIRichResponseContentItemsMetadata`](AIRichResponseContentItemsMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
