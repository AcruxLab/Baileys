# Class: AIRichResponseTableRow

Defined in: [WAProto/index.d.ts:556](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L556)

## Implements

- [`IAIRichResponseTableRow`](../interfaces/IAIRichResponseTableRow.md)

## Constructors

### new AIRichResponseTableRow()

> **new AIRichResponseTableRow**(`p`?): [`AIRichResponseTableRow`](AIRichResponseTableRow.md)

Defined in: [WAProto/index.d.ts:557](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L557)

#### Parameters

##### p?

[`IAIRichResponseTableRow`](../interfaces/IAIRichResponseTableRow.md)

#### Returns

[`AIRichResponseTableRow`](AIRichResponseTableRow.md)

## Properties

### isHeading?

> `optional` **isHeading**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:559](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L559)

#### Implementation of

[`IAIRichResponseTableRow`](../interfaces/IAIRichResponseTableRow.md).[`isHeading`](../interfaces/IAIRichResponseTableRow.md#isheading)

***

### items

> **items**: `string`[]

Defined in: [WAProto/index.d.ts:558](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L558)

#### Implementation of

[`IAIRichResponseTableRow`](../interfaces/IAIRichResponseTableRow.md).[`items`](../interfaces/IAIRichResponseTableRow.md#items)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:565](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L565)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseTableRow`](AIRichResponseTableRow.md)

Defined in: [WAProto/index.d.ts:560](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L560)

#### Parameters

##### properties?

[`IAIRichResponseTableRow`](../interfaces/IAIRichResponseTableRow.md)

#### Returns

[`AIRichResponseTableRow`](AIRichResponseTableRow.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseTableRow`](AIRichResponseTableRow.md)

Defined in: [WAProto/index.d.ts:562](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L562)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseTableRow`](AIRichResponseTableRow.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:561](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L561)

#### Parameters

##### m

[`IAIRichResponseTableRow`](../interfaces/IAIRichResponseTableRow.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseTableRow`](AIRichResponseTableRow.md)

Defined in: [WAProto/index.d.ts:563](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L563)

#### Parameters

##### d

#### Returns

[`AIRichResponseTableRow`](AIRichResponseTableRow.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:566](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L566)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:564](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L564)

#### Parameters

##### m

[`AIRichResponseTableRow`](AIRichResponseTableRow.md)

##### o?

`IConversionOptions`

#### Returns

`object`
