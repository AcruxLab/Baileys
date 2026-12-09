# Class: AIRichResponseCodeMetadata

Defined in: [WAProto/index.d.ts:167](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L167)

## Implements

- [`IAIRichResponseCodeMetadata`](../interfaces/IAIRichResponseCodeMetadata.md)

## Constructors

### new AIRichResponseCodeMetadata()

> **new AIRichResponseCodeMetadata**(`p`?): [`AIRichResponseCodeMetadata`](AIRichResponseCodeMetadata.md)

Defined in: [WAProto/index.d.ts:168](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L168)

#### Parameters

##### p?

[`IAIRichResponseCodeMetadata`](../interfaces/IAIRichResponseCodeMetadata.md)

#### Returns

[`AIRichResponseCodeMetadata`](AIRichResponseCodeMetadata.md)

## Properties

### codeBlocks

> **codeBlocks**: [`IAIRichResponseCodeBlock`](../namespaces/AIRichResponseCodeMetadata/interfaces/IAIRichResponseCodeBlock.md)[]

Defined in: [WAProto/index.d.ts:170](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L170)

#### Implementation of

[`IAIRichResponseCodeMetadata`](../interfaces/IAIRichResponseCodeMetadata.md).[`codeBlocks`](../interfaces/IAIRichResponseCodeMetadata.md#codeblocks)

***

### codeLanguage?

> `optional` **codeLanguage**: `null` \| `string`

Defined in: [WAProto/index.d.ts:169](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L169)

#### Implementation of

[`IAIRichResponseCodeMetadata`](../interfaces/IAIRichResponseCodeMetadata.md).[`codeLanguage`](../interfaces/IAIRichResponseCodeMetadata.md#codelanguage)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:176](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L176)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseCodeMetadata`](AIRichResponseCodeMetadata.md)

Defined in: [WAProto/index.d.ts:171](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L171)

#### Parameters

##### properties?

[`IAIRichResponseCodeMetadata`](../interfaces/IAIRichResponseCodeMetadata.md)

#### Returns

[`AIRichResponseCodeMetadata`](AIRichResponseCodeMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseCodeMetadata`](AIRichResponseCodeMetadata.md)

Defined in: [WAProto/index.d.ts:173](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L173)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseCodeMetadata`](AIRichResponseCodeMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:172](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L172)

#### Parameters

##### m

[`IAIRichResponseCodeMetadata`](../interfaces/IAIRichResponseCodeMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseCodeMetadata`](AIRichResponseCodeMetadata.md)

Defined in: [WAProto/index.d.ts:174](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L174)

#### Parameters

##### d

#### Returns

[`AIRichResponseCodeMetadata`](AIRichResponseCodeMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:177](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L177)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:175](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L175)

#### Parameters

##### m

[`AIRichResponseCodeMetadata`](AIRichResponseCodeMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
