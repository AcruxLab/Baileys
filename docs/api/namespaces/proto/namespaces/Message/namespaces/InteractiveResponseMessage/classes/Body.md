# Class: Body

Defined in: [WAProto/index.d.ts:6007](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6007)

## Implements

- [`IBody`](../interfaces/IBody.md)

## Constructors

### new Body()

> **new Body**(`p`?): [`Body`](Body.md)

Defined in: [WAProto/index.d.ts:6008](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6008)

#### Parameters

##### p?

[`IBody`](../interfaces/IBody.md)

#### Returns

[`Body`](Body.md)

## Properties

### format?

> `optional` **format**: `null` \| [`Format`](../namespaces/Body/enumerations/Format.md)

Defined in: [WAProto/index.d.ts:6010](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6010)

#### Implementation of

[`IBody`](../interfaces/IBody.md).[`format`](../interfaces/IBody.md#format)

***

### text?

> `optional` **text**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6009](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6009)

#### Implementation of

[`IBody`](../interfaces/IBody.md).[`text`](../interfaces/IBody.md#text)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6016](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6016)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Body`](Body.md)

Defined in: [WAProto/index.d.ts:6011](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6011)

#### Parameters

##### properties?

[`IBody`](../interfaces/IBody.md)

#### Returns

[`Body`](Body.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Body`](Body.md)

Defined in: [WAProto/index.d.ts:6013](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6013)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Body`](Body.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6012](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6012)

#### Parameters

##### m

[`IBody`](../interfaces/IBody.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Body`](Body.md)

Defined in: [WAProto/index.d.ts:6014](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6014)

#### Parameters

##### d

#### Returns

[`Body`](Body.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6017](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6017)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6015](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6015)

#### Parameters

##### m

[`Body`](Body.md)

##### o?

`IConversionOptions`

#### Returns

`object`
