# Class: AIRichResponseDynamicMetadata

Defined in: [WAProto/index.d.ts:282](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L282)

## Implements

- [`IAIRichResponseDynamicMetadata`](../interfaces/IAIRichResponseDynamicMetadata.md)

## Constructors

### new AIRichResponseDynamicMetadata()

> **new AIRichResponseDynamicMetadata**(`p`?): [`AIRichResponseDynamicMetadata`](AIRichResponseDynamicMetadata.md)

Defined in: [WAProto/index.d.ts:283](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L283)

#### Parameters

##### p?

[`IAIRichResponseDynamicMetadata`](../interfaces/IAIRichResponseDynamicMetadata.md)

#### Returns

[`AIRichResponseDynamicMetadata`](AIRichResponseDynamicMetadata.md)

## Properties

### loopCount?

> `optional` **loopCount**: `null` \| `number`

Defined in: [WAProto/index.d.ts:287](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L287)

#### Implementation of

[`IAIRichResponseDynamicMetadata`](../interfaces/IAIRichResponseDynamicMetadata.md).[`loopCount`](../interfaces/IAIRichResponseDynamicMetadata.md#loopcount)

***

### type?

> `optional` **type**: `null` \| [`AIRichResponseDynamicMetadataType`](../namespaces/AIRichResponseDynamicMetadata/enumerations/AIRichResponseDynamicMetadataType.md)

Defined in: [WAProto/index.d.ts:284](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L284)

#### Implementation of

[`IAIRichResponseDynamicMetadata`](../interfaces/IAIRichResponseDynamicMetadata.md).[`type`](../interfaces/IAIRichResponseDynamicMetadata.md#type)

***

### url?

> `optional` **url**: `null` \| `string`

Defined in: [WAProto/index.d.ts:286](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L286)

#### Implementation of

[`IAIRichResponseDynamicMetadata`](../interfaces/IAIRichResponseDynamicMetadata.md).[`url`](../interfaces/IAIRichResponseDynamicMetadata.md#url)

***

### version?

> `optional` **version**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:285](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L285)

#### Implementation of

[`IAIRichResponseDynamicMetadata`](../interfaces/IAIRichResponseDynamicMetadata.md).[`version`](../interfaces/IAIRichResponseDynamicMetadata.md#version)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:293](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L293)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseDynamicMetadata`](AIRichResponseDynamicMetadata.md)

Defined in: [WAProto/index.d.ts:288](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L288)

#### Parameters

##### properties?

[`IAIRichResponseDynamicMetadata`](../interfaces/IAIRichResponseDynamicMetadata.md)

#### Returns

[`AIRichResponseDynamicMetadata`](AIRichResponseDynamicMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseDynamicMetadata`](AIRichResponseDynamicMetadata.md)

Defined in: [WAProto/index.d.ts:290](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L290)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseDynamicMetadata`](AIRichResponseDynamicMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:289](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L289)

#### Parameters

##### m

[`IAIRichResponseDynamicMetadata`](../interfaces/IAIRichResponseDynamicMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseDynamicMetadata`](AIRichResponseDynamicMetadata.md)

Defined in: [WAProto/index.d.ts:291](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L291)

#### Parameters

##### d

#### Returns

[`AIRichResponseDynamicMetadata`](AIRichResponseDynamicMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:294](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L294)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:292](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L292)

#### Parameters

##### m

[`AIRichResponseDynamicMetadata`](AIRichResponseDynamicMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
