# Class: AIRichResponseMapAnnotation

Defined in: [WAProto/index.d.ts:464](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L464)

## Implements

- [`IAIRichResponseMapAnnotation`](../interfaces/IAIRichResponseMapAnnotation.md)

## Constructors

### new AIRichResponseMapAnnotation()

> **new AIRichResponseMapAnnotation**(`p`?): [`AIRichResponseMapAnnotation`](AIRichResponseMapAnnotation.md)

Defined in: [WAProto/index.d.ts:465](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L465)

#### Parameters

##### p?

[`IAIRichResponseMapAnnotation`](../interfaces/IAIRichResponseMapAnnotation.md)

#### Returns

[`AIRichResponseMapAnnotation`](AIRichResponseMapAnnotation.md)

## Properties

### annotationNumber?

> `optional` **annotationNumber**: `null` \| `number`

Defined in: [WAProto/index.d.ts:466](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L466)

#### Implementation of

[`IAIRichResponseMapAnnotation`](../interfaces/IAIRichResponseMapAnnotation.md).[`annotationNumber`](../interfaces/IAIRichResponseMapAnnotation.md#annotationnumber)

***

### body?

> `optional` **body**: `null` \| `string`

Defined in: [WAProto/index.d.ts:470](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L470)

#### Implementation of

[`IAIRichResponseMapAnnotation`](../interfaces/IAIRichResponseMapAnnotation.md).[`body`](../interfaces/IAIRichResponseMapAnnotation.md#body)

***

### latitude?

> `optional` **latitude**: `null` \| `number`

Defined in: [WAProto/index.d.ts:467](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L467)

#### Implementation of

[`IAIRichResponseMapAnnotation`](../interfaces/IAIRichResponseMapAnnotation.md).[`latitude`](../interfaces/IAIRichResponseMapAnnotation.md#latitude)

***

### longitude?

> `optional` **longitude**: `null` \| `number`

Defined in: [WAProto/index.d.ts:468](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L468)

#### Implementation of

[`IAIRichResponseMapAnnotation`](../interfaces/IAIRichResponseMapAnnotation.md).[`longitude`](../interfaces/IAIRichResponseMapAnnotation.md#longitude)

***

### title?

> `optional` **title**: `null` \| `string`

Defined in: [WAProto/index.d.ts:469](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L469)

#### Implementation of

[`IAIRichResponseMapAnnotation`](../interfaces/IAIRichResponseMapAnnotation.md).[`title`](../interfaces/IAIRichResponseMapAnnotation.md#title)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:476](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L476)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseMapAnnotation`](AIRichResponseMapAnnotation.md)

Defined in: [WAProto/index.d.ts:471](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L471)

#### Parameters

##### properties?

[`IAIRichResponseMapAnnotation`](../interfaces/IAIRichResponseMapAnnotation.md)

#### Returns

[`AIRichResponseMapAnnotation`](AIRichResponseMapAnnotation.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseMapAnnotation`](AIRichResponseMapAnnotation.md)

Defined in: [WAProto/index.d.ts:473](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L473)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseMapAnnotation`](AIRichResponseMapAnnotation.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:472](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L472)

#### Parameters

##### m

[`IAIRichResponseMapAnnotation`](../interfaces/IAIRichResponseMapAnnotation.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseMapAnnotation`](AIRichResponseMapAnnotation.md)

Defined in: [WAProto/index.d.ts:474](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L474)

#### Parameters

##### d

#### Returns

[`AIRichResponseMapAnnotation`](AIRichResponseMapAnnotation.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:477](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L477)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:475](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L475)

#### Parameters

##### m

[`AIRichResponseMapAnnotation`](AIRichResponseMapAnnotation.md)

##### o?

`IConversionOptions`

#### Returns

`object`
