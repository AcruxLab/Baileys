# Class: AIRichResponseContentItemMetadata

Defined in: [WAProto/index.d.ts:234](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L234)

## Implements

- [`IAIRichResponseContentItemMetadata`](../interfaces/IAIRichResponseContentItemMetadata.md)

## Constructors

### new AIRichResponseContentItemMetadata()

> **new AIRichResponseContentItemMetadata**(`p`?): [`AIRichResponseContentItemMetadata`](AIRichResponseContentItemMetadata.md)

Defined in: [WAProto/index.d.ts:235](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L235)

#### Parameters

##### p?

[`IAIRichResponseContentItemMetadata`](../interfaces/IAIRichResponseContentItemMetadata.md)

#### Returns

[`AIRichResponseContentItemMetadata`](AIRichResponseContentItemMetadata.md)

## Properties

### aIRichResponseContentItem?

> `optional` **aIRichResponseContentItem**: `"reelItem"`

Defined in: [WAProto/index.d.ts:237](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L237)

***

### reelItem?

> `optional` **reelItem**: `null` \| [`IAIRichResponseReelItem`](../interfaces/IAIRichResponseReelItem.md)

Defined in: [WAProto/index.d.ts:236](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L236)

#### Implementation of

[`IAIRichResponseContentItemMetadata`](../interfaces/IAIRichResponseContentItemMetadata.md).[`reelItem`](../interfaces/IAIRichResponseContentItemMetadata.md#reelitem)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:243](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L243)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseContentItemMetadata`](AIRichResponseContentItemMetadata.md)

Defined in: [WAProto/index.d.ts:238](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L238)

#### Parameters

##### properties?

[`IAIRichResponseContentItemMetadata`](../interfaces/IAIRichResponseContentItemMetadata.md)

#### Returns

[`AIRichResponseContentItemMetadata`](AIRichResponseContentItemMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseContentItemMetadata`](AIRichResponseContentItemMetadata.md)

Defined in: [WAProto/index.d.ts:240](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L240)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseContentItemMetadata`](AIRichResponseContentItemMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:239](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L239)

#### Parameters

##### m

[`IAIRichResponseContentItemMetadata`](../interfaces/IAIRichResponseContentItemMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseContentItemMetadata`](AIRichResponseContentItemMetadata.md)

Defined in: [WAProto/index.d.ts:241](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L241)

#### Parameters

##### d

#### Returns

[`AIRichResponseContentItemMetadata`](AIRichResponseContentItemMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:244](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L244)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:242](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L242)

#### Parameters

##### m

[`AIRichResponseContentItemMetadata`](AIRichResponseContentItemMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
