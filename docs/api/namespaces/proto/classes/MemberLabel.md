# Class: MemberLabel

Defined in: [WAProto/index.d.ts:4204](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4204)

## Implements

- [`IMemberLabel`](../interfaces/IMemberLabel.md)

## Constructors

### new MemberLabel()

> **new MemberLabel**(`p`?): [`MemberLabel`](MemberLabel.md)

Defined in: [WAProto/index.d.ts:4205](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4205)

#### Parameters

##### p?

[`IMemberLabel`](../interfaces/IMemberLabel.md)

#### Returns

[`MemberLabel`](MemberLabel.md)

## Properties

### label?

> `optional` **label**: `null` \| `string`

Defined in: [WAProto/index.d.ts:4206](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4206)

#### Implementation of

[`IMemberLabel`](../interfaces/IMemberLabel.md).[`label`](../interfaces/IMemberLabel.md#label)

***

### labelTimestamp?

> `optional` **labelTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:4207](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4207)

#### Implementation of

[`IMemberLabel`](../interfaces/IMemberLabel.md).[`labelTimestamp`](../interfaces/IMemberLabel.md#labeltimestamp)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4213](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4213)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`MemberLabel`](MemberLabel.md)

Defined in: [WAProto/index.d.ts:4208](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4208)

#### Parameters

##### properties?

[`IMemberLabel`](../interfaces/IMemberLabel.md)

#### Returns

[`MemberLabel`](MemberLabel.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`MemberLabel`](MemberLabel.md)

Defined in: [WAProto/index.d.ts:4210](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4210)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`MemberLabel`](MemberLabel.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4209](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4209)

#### Parameters

##### m

[`IMemberLabel`](../interfaces/IMemberLabel.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`MemberLabel`](MemberLabel.md)

Defined in: [WAProto/index.d.ts:4211](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4211)

#### Parameters

##### d

#### Returns

[`MemberLabel`](MemberLabel.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4214](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4214)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4212](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4212)

#### Parameters

##### m

[`MemberLabel`](MemberLabel.md)

##### o?

`IConversionOptions`

#### Returns

`object`
