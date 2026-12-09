# Class: AIRichResponseLatexMetadata

Defined in: [WAProto/index.d.ts:380](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L380)

## Implements

- [`IAIRichResponseLatexMetadata`](../interfaces/IAIRichResponseLatexMetadata.md)

## Constructors

### new AIRichResponseLatexMetadata()

> **new AIRichResponseLatexMetadata**(`p`?): [`AIRichResponseLatexMetadata`](AIRichResponseLatexMetadata.md)

Defined in: [WAProto/index.d.ts:381](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L381)

#### Parameters

##### p?

[`IAIRichResponseLatexMetadata`](../interfaces/IAIRichResponseLatexMetadata.md)

#### Returns

[`AIRichResponseLatexMetadata`](AIRichResponseLatexMetadata.md)

## Properties

### expressions

> **expressions**: [`IAIRichResponseLatexExpression`](../namespaces/AIRichResponseLatexMetadata/interfaces/IAIRichResponseLatexExpression.md)[]

Defined in: [WAProto/index.d.ts:383](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L383)

#### Implementation of

[`IAIRichResponseLatexMetadata`](../interfaces/IAIRichResponseLatexMetadata.md).[`expressions`](../interfaces/IAIRichResponseLatexMetadata.md#expressions)

***

### text?

> `optional` **text**: `null` \| `string`

Defined in: [WAProto/index.d.ts:382](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L382)

#### Implementation of

[`IAIRichResponseLatexMetadata`](../interfaces/IAIRichResponseLatexMetadata.md).[`text`](../interfaces/IAIRichResponseLatexMetadata.md#text)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:389](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L389)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseLatexMetadata`](AIRichResponseLatexMetadata.md)

Defined in: [WAProto/index.d.ts:384](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L384)

#### Parameters

##### properties?

[`IAIRichResponseLatexMetadata`](../interfaces/IAIRichResponseLatexMetadata.md)

#### Returns

[`AIRichResponseLatexMetadata`](AIRichResponseLatexMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseLatexMetadata`](AIRichResponseLatexMetadata.md)

Defined in: [WAProto/index.d.ts:386](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L386)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseLatexMetadata`](AIRichResponseLatexMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:385](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L385)

#### Parameters

##### m

[`IAIRichResponseLatexMetadata`](../interfaces/IAIRichResponseLatexMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseLatexMetadata`](AIRichResponseLatexMetadata.md)

Defined in: [WAProto/index.d.ts:387](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L387)

#### Parameters

##### d

#### Returns

[`AIRichResponseLatexMetadata`](AIRichResponseLatexMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:390](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L390)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:388](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L388)

#### Parameters

##### m

[`AIRichResponseLatexMetadata`](AIRichResponseLatexMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
