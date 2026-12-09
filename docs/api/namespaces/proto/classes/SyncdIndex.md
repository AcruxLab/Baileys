# Class: SyncdIndex

Defined in: [WAProto/index.d.ts:10989](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10989)

## Implements

- [`ISyncdIndex`](../interfaces/ISyncdIndex.md)

## Constructors

### new SyncdIndex()

> **new SyncdIndex**(`p`?): [`SyncdIndex`](SyncdIndex.md)

Defined in: [WAProto/index.d.ts:10990](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10990)

#### Parameters

##### p?

[`ISyncdIndex`](../interfaces/ISyncdIndex.md)

#### Returns

[`SyncdIndex`](SyncdIndex.md)

## Properties

### blob?

> `optional` **blob**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:10991](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10991)

#### Implementation of

[`ISyncdIndex`](../interfaces/ISyncdIndex.md).[`blob`](../interfaces/ISyncdIndex.md#blob)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10997](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10997)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`SyncdIndex`](SyncdIndex.md)

Defined in: [WAProto/index.d.ts:10992](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10992)

#### Parameters

##### properties?

[`ISyncdIndex`](../interfaces/ISyncdIndex.md)

#### Returns

[`SyncdIndex`](SyncdIndex.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`SyncdIndex`](SyncdIndex.md)

Defined in: [WAProto/index.d.ts:10994](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10994)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`SyncdIndex`](SyncdIndex.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10993](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10993)

#### Parameters

##### m

[`ISyncdIndex`](../interfaces/ISyncdIndex.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`SyncdIndex`](SyncdIndex.md)

Defined in: [WAProto/index.d.ts:10995](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10995)

#### Parameters

##### d

#### Returns

[`SyncdIndex`](SyncdIndex.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10998](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10998)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10996](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10996)

#### Parameters

##### m

[`SyncdIndex`](SyncdIndex.md)

##### o?

`IConversionOptions`

#### Returns

`object`
