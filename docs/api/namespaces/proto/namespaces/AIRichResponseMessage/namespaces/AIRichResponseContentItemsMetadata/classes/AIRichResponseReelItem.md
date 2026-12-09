# Class: AIRichResponseReelItem

Defined in: [WAProto/index.d.ts:254](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L254)

## Implements

- [`IAIRichResponseReelItem`](../interfaces/IAIRichResponseReelItem.md)

## Constructors

### new AIRichResponseReelItem()

> **new AIRichResponseReelItem**(`p`?): [`AIRichResponseReelItem`](AIRichResponseReelItem.md)

Defined in: [WAProto/index.d.ts:255](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L255)

#### Parameters

##### p?

[`IAIRichResponseReelItem`](../interfaces/IAIRichResponseReelItem.md)

#### Returns

[`AIRichResponseReelItem`](AIRichResponseReelItem.md)

## Properties

### profileIconUrl?

> `optional` **profileIconUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:257](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L257)

#### Implementation of

[`IAIRichResponseReelItem`](../interfaces/IAIRichResponseReelItem.md).[`profileIconUrl`](../interfaces/IAIRichResponseReelItem.md#profileiconurl)

***

### thumbnailUrl?

> `optional` **thumbnailUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:258](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L258)

#### Implementation of

[`IAIRichResponseReelItem`](../interfaces/IAIRichResponseReelItem.md).[`thumbnailUrl`](../interfaces/IAIRichResponseReelItem.md#thumbnailurl)

***

### title?

> `optional` **title**: `null` \| `string`

Defined in: [WAProto/index.d.ts:256](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L256)

#### Implementation of

[`IAIRichResponseReelItem`](../interfaces/IAIRichResponseReelItem.md).[`title`](../interfaces/IAIRichResponseReelItem.md#title)

***

### videoUrl?

> `optional` **videoUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:259](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L259)

#### Implementation of

[`IAIRichResponseReelItem`](../interfaces/IAIRichResponseReelItem.md).[`videoUrl`](../interfaces/IAIRichResponseReelItem.md#videourl)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:265](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L265)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseReelItem`](AIRichResponseReelItem.md)

Defined in: [WAProto/index.d.ts:260](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L260)

#### Parameters

##### properties?

[`IAIRichResponseReelItem`](../interfaces/IAIRichResponseReelItem.md)

#### Returns

[`AIRichResponseReelItem`](AIRichResponseReelItem.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseReelItem`](AIRichResponseReelItem.md)

Defined in: [WAProto/index.d.ts:262](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L262)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseReelItem`](AIRichResponseReelItem.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:261](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L261)

#### Parameters

##### m

[`IAIRichResponseReelItem`](../interfaces/IAIRichResponseReelItem.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseReelItem`](AIRichResponseReelItem.md)

Defined in: [WAProto/index.d.ts:263](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L263)

#### Parameters

##### d

#### Returns

[`AIRichResponseReelItem`](AIRichResponseReelItem.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:266](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L266)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:264](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L264)

#### Parameters

##### m

[`AIRichResponseReelItem`](AIRichResponseReelItem.md)

##### o?

`IConversionOptions`

#### Returns

`object`
