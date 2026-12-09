# Class: CompanionCommitment

Defined in: [WAProto/index.d.ts:2446](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2446)

## Implements

- [`ICompanionCommitment`](../interfaces/ICompanionCommitment.md)

## Constructors

### new CompanionCommitment()

> **new CompanionCommitment**(`p`?): [`CompanionCommitment`](CompanionCommitment.md)

Defined in: [WAProto/index.d.ts:2447](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2447)

#### Parameters

##### p?

[`ICompanionCommitment`](../interfaces/ICompanionCommitment.md)

#### Returns

[`CompanionCommitment`](CompanionCommitment.md)

## Properties

### hash?

> `optional` **hash**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:2448](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2448)

#### Implementation of

[`ICompanionCommitment`](../interfaces/ICompanionCommitment.md).[`hash`](../interfaces/ICompanionCommitment.md#hash)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:2454](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2454)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`CompanionCommitment`](CompanionCommitment.md)

Defined in: [WAProto/index.d.ts:2449](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2449)

#### Parameters

##### properties?

[`ICompanionCommitment`](../interfaces/ICompanionCommitment.md)

#### Returns

[`CompanionCommitment`](CompanionCommitment.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`CompanionCommitment`](CompanionCommitment.md)

Defined in: [WAProto/index.d.ts:2451](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2451)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`CompanionCommitment`](CompanionCommitment.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:2450](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2450)

#### Parameters

##### m

[`ICompanionCommitment`](../interfaces/ICompanionCommitment.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`CompanionCommitment`](CompanionCommitment.md)

Defined in: [WAProto/index.d.ts:2452](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2452)

#### Parameters

##### d

#### Returns

[`CompanionCommitment`](CompanionCommitment.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:2455](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2455)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:2453](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2453)

#### Parameters

##### m

[`CompanionCommitment`](CompanionCommitment.md)

##### o?

`IConversionOptions`

#### Returns

`object`
