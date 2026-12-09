# Class: AIRichResponseImageURL

Defined in: [WAProto/index.d.ts:330](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L330)

## Implements

- [`IAIRichResponseImageURL`](../interfaces/IAIRichResponseImageURL.md)

## Constructors

### new AIRichResponseImageURL()

> **new AIRichResponseImageURL**(`p`?): [`AIRichResponseImageURL`](AIRichResponseImageURL.md)

Defined in: [WAProto/index.d.ts:331](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L331)

#### Parameters

##### p?

[`IAIRichResponseImageURL`](../interfaces/IAIRichResponseImageURL.md)

#### Returns

[`AIRichResponseImageURL`](AIRichResponseImageURL.md)

## Properties

### imageHighResUrl?

> `optional` **imageHighResUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:333](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L333)

#### Implementation of

[`IAIRichResponseImageURL`](../interfaces/IAIRichResponseImageURL.md).[`imageHighResUrl`](../interfaces/IAIRichResponseImageURL.md#imagehighresurl)

***

### imagePreviewUrl?

> `optional` **imagePreviewUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:332](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L332)

#### Implementation of

[`IAIRichResponseImageURL`](../interfaces/IAIRichResponseImageURL.md).[`imagePreviewUrl`](../interfaces/IAIRichResponseImageURL.md#imagepreviewurl)

***

### sourceUrl?

> `optional` **sourceUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:334](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L334)

#### Implementation of

[`IAIRichResponseImageURL`](../interfaces/IAIRichResponseImageURL.md).[`sourceUrl`](../interfaces/IAIRichResponseImageURL.md#sourceurl)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:340](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L340)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseImageURL`](AIRichResponseImageURL.md)

Defined in: [WAProto/index.d.ts:335](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L335)

#### Parameters

##### properties?

[`IAIRichResponseImageURL`](../interfaces/IAIRichResponseImageURL.md)

#### Returns

[`AIRichResponseImageURL`](AIRichResponseImageURL.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseImageURL`](AIRichResponseImageURL.md)

Defined in: [WAProto/index.d.ts:337](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L337)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseImageURL`](AIRichResponseImageURL.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:336](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L336)

#### Parameters

##### m

[`IAIRichResponseImageURL`](../interfaces/IAIRichResponseImageURL.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseImageURL`](AIRichResponseImageURL.md)

Defined in: [WAProto/index.d.ts:338](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L338)

#### Parameters

##### d

#### Returns

[`AIRichResponseImageURL`](AIRichResponseImageURL.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:341](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L341)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:339](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L339)

#### Parameters

##### m

[`AIRichResponseImageURL`](AIRichResponseImageURL.md)

##### o?

`IConversionOptions`

#### Returns

`object`
