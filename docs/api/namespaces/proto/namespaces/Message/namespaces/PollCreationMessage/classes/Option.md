# Class: Option

Defined in: [WAProto/index.d.ts:7129](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7129)

## Implements

- [`IOption`](../interfaces/IOption.md)

## Constructors

### new Option()

> **new Option**(`p`?): [`Option`](Option.md)

Defined in: [WAProto/index.d.ts:7130](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7130)

#### Parameters

##### p?

[`IOption`](../interfaces/IOption.md)

#### Returns

[`Option`](Option.md)

## Properties

### optionHash?

> `optional` **optionHash**: `null` \| `string`

Defined in: [WAProto/index.d.ts:7132](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7132)

#### Implementation of

[`IOption`](../interfaces/IOption.md).[`optionHash`](../interfaces/IOption.md#optionhash)

***

### optionName?

> `optional` **optionName**: `null` \| `string`

Defined in: [WAProto/index.d.ts:7131](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7131)

#### Implementation of

[`IOption`](../interfaces/IOption.md).[`optionName`](../interfaces/IOption.md#optionname)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:7138](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7138)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Option`](Option.md)

Defined in: [WAProto/index.d.ts:7133](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7133)

#### Parameters

##### properties?

[`IOption`](../interfaces/IOption.md)

#### Returns

[`Option`](Option.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Option`](Option.md)

Defined in: [WAProto/index.d.ts:7135](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7135)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Option`](Option.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:7134](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7134)

#### Parameters

##### m

[`IOption`](../interfaces/IOption.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Option`](Option.md)

Defined in: [WAProto/index.d.ts:7136](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7136)

#### Parameters

##### d

#### Returns

[`Option`](Option.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:7139](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7139)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:7137](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7137)

#### Parameters

##### m

[`Option`](Option.md)

##### o?

`IConversionOptions`

#### Returns

`object`
