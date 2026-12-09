# Class: Section

Defined in: [WAProto/index.d.ts:6266](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6266)

## Implements

- [`ISection`](../interfaces/ISection.md)

## Constructors

### new Section()

> **new Section**(`p`?): [`Section`](Section.md)

Defined in: [WAProto/index.d.ts:6267](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6267)

#### Parameters

##### p?

[`ISection`](../interfaces/ISection.md)

#### Returns

[`Section`](Section.md)

## Properties

### rows

> **rows**: [`IRow`](../interfaces/IRow.md)[]

Defined in: [WAProto/index.d.ts:6269](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6269)

#### Implementation of

[`ISection`](../interfaces/ISection.md).[`rows`](../interfaces/ISection.md#rows)

***

### title?

> `optional` **title**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6268](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6268)

#### Implementation of

[`ISection`](../interfaces/ISection.md).[`title`](../interfaces/ISection.md#title)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6275](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6275)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Section`](Section.md)

Defined in: [WAProto/index.d.ts:6270](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6270)

#### Parameters

##### properties?

[`ISection`](../interfaces/ISection.md)

#### Returns

[`Section`](Section.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Section`](Section.md)

Defined in: [WAProto/index.d.ts:6272](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6272)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Section`](Section.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6271](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6271)

#### Parameters

##### m

[`ISection`](../interfaces/ISection.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Section`](Section.md)

Defined in: [WAProto/index.d.ts:6273](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6273)

#### Parameters

##### d

#### Returns

[`Section`](Section.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6276](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6276)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6274](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6274)

#### Parameters

##### m

[`Section`](Section.md)

##### o?

`IConversionOptions`

#### Returns

`object`
