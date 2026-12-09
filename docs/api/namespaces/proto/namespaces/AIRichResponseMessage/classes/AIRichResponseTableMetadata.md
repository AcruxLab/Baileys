# Class: AIRichResponseTableMetadata

Defined in: [WAProto/index.d.ts:537](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L537)

## Implements

- [`IAIRichResponseTableMetadata`](../interfaces/IAIRichResponseTableMetadata.md)

## Constructors

### new AIRichResponseTableMetadata()

> **new AIRichResponseTableMetadata**(`p`?): [`AIRichResponseTableMetadata`](AIRichResponseTableMetadata.md)

Defined in: [WAProto/index.d.ts:538](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L538)

#### Parameters

##### p?

[`IAIRichResponseTableMetadata`](../interfaces/IAIRichResponseTableMetadata.md)

#### Returns

[`AIRichResponseTableMetadata`](AIRichResponseTableMetadata.md)

## Properties

### rows

> **rows**: [`IAIRichResponseTableRow`](../namespaces/AIRichResponseTableMetadata/interfaces/IAIRichResponseTableRow.md)[]

Defined in: [WAProto/index.d.ts:539](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L539)

#### Implementation of

[`IAIRichResponseTableMetadata`](../interfaces/IAIRichResponseTableMetadata.md).[`rows`](../interfaces/IAIRichResponseTableMetadata.md#rows)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:545](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L545)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseTableMetadata`](AIRichResponseTableMetadata.md)

Defined in: [WAProto/index.d.ts:540](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L540)

#### Parameters

##### properties?

[`IAIRichResponseTableMetadata`](../interfaces/IAIRichResponseTableMetadata.md)

#### Returns

[`AIRichResponseTableMetadata`](AIRichResponseTableMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseTableMetadata`](AIRichResponseTableMetadata.md)

Defined in: [WAProto/index.d.ts:542](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L542)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseTableMetadata`](AIRichResponseTableMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:541](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L541)

#### Parameters

##### m

[`IAIRichResponseTableMetadata`](../interfaces/IAIRichResponseTableMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseTableMetadata`](AIRichResponseTableMetadata.md)

Defined in: [WAProto/index.d.ts:543](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L543)

#### Parameters

##### d

#### Returns

[`AIRichResponseTableMetadata`](AIRichResponseTableMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:546](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L546)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:544](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L544)

#### Parameters

##### m

[`AIRichResponseTableMetadata`](AIRichResponseTableMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
