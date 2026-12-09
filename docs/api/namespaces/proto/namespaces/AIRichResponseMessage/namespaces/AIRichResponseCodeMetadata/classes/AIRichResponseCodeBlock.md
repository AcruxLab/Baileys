# Class: AIRichResponseCodeBlock

Defined in: [WAProto/index.d.ts:187](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L187)

## Implements

- [`IAIRichResponseCodeBlock`](../interfaces/IAIRichResponseCodeBlock.md)

## Constructors

### new AIRichResponseCodeBlock()

> **new AIRichResponseCodeBlock**(`p`?): [`AIRichResponseCodeBlock`](AIRichResponseCodeBlock.md)

Defined in: [WAProto/index.d.ts:188](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L188)

#### Parameters

##### p?

[`IAIRichResponseCodeBlock`](../interfaces/IAIRichResponseCodeBlock.md)

#### Returns

[`AIRichResponseCodeBlock`](AIRichResponseCodeBlock.md)

## Properties

### codeContent?

> `optional` **codeContent**: `null` \| `string`

Defined in: [WAProto/index.d.ts:190](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L190)

#### Implementation of

[`IAIRichResponseCodeBlock`](../interfaces/IAIRichResponseCodeBlock.md).[`codeContent`](../interfaces/IAIRichResponseCodeBlock.md#codecontent)

***

### highlightType?

> `optional` **highlightType**: `null` \| [`AIRichResponseCodeHighlightType`](../enumerations/AIRichResponseCodeHighlightType.md)

Defined in: [WAProto/index.d.ts:189](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L189)

#### Implementation of

[`IAIRichResponseCodeBlock`](../interfaces/IAIRichResponseCodeBlock.md).[`highlightType`](../interfaces/IAIRichResponseCodeBlock.md#highlighttype)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:196](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L196)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseCodeBlock`](AIRichResponseCodeBlock.md)

Defined in: [WAProto/index.d.ts:191](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L191)

#### Parameters

##### properties?

[`IAIRichResponseCodeBlock`](../interfaces/IAIRichResponseCodeBlock.md)

#### Returns

[`AIRichResponseCodeBlock`](AIRichResponseCodeBlock.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseCodeBlock`](AIRichResponseCodeBlock.md)

Defined in: [WAProto/index.d.ts:193](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L193)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseCodeBlock`](AIRichResponseCodeBlock.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:192](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L192)

#### Parameters

##### m

[`IAIRichResponseCodeBlock`](../interfaces/IAIRichResponseCodeBlock.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseCodeBlock`](AIRichResponseCodeBlock.md)

Defined in: [WAProto/index.d.ts:194](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L194)

#### Parameters

##### d

#### Returns

[`AIRichResponseCodeBlock`](AIRichResponseCodeBlock.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:197](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L197)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:195](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L195)

#### Parameters

##### m

[`AIRichResponseCodeBlock`](AIRichResponseCodeBlock.md)

##### o?

`IConversionOptions`

#### Returns

`object`
