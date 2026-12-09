# Class: CompanionEphemeralIdentity

Defined in: [WAProto/index.d.ts:2464](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2464)

## Implements

- [`ICompanionEphemeralIdentity`](../interfaces/ICompanionEphemeralIdentity.md)

## Constructors

### new CompanionEphemeralIdentity()

> **new CompanionEphemeralIdentity**(`p`?): [`CompanionEphemeralIdentity`](CompanionEphemeralIdentity.md)

Defined in: [WAProto/index.d.ts:2465](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2465)

#### Parameters

##### p?

[`ICompanionEphemeralIdentity`](../interfaces/ICompanionEphemeralIdentity.md)

#### Returns

[`CompanionEphemeralIdentity`](CompanionEphemeralIdentity.md)

## Properties

### deviceType?

> `optional` **deviceType**: `null` \| [`PlatformType`](../namespaces/DeviceProps/enumerations/PlatformType.md)

Defined in: [WAProto/index.d.ts:2467](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2467)

#### Implementation of

[`ICompanionEphemeralIdentity`](../interfaces/ICompanionEphemeralIdentity.md).[`deviceType`](../interfaces/ICompanionEphemeralIdentity.md#devicetype)

***

### publicKey?

> `optional` **publicKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:2466](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2466)

#### Implementation of

[`ICompanionEphemeralIdentity`](../interfaces/ICompanionEphemeralIdentity.md).[`publicKey`](../interfaces/ICompanionEphemeralIdentity.md#publickey)

***

### ref?

> `optional` **ref**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2468](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2468)

#### Implementation of

[`ICompanionEphemeralIdentity`](../interfaces/ICompanionEphemeralIdentity.md).[`ref`](../interfaces/ICompanionEphemeralIdentity.md#ref)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:2474](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2474)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`CompanionEphemeralIdentity`](CompanionEphemeralIdentity.md)

Defined in: [WAProto/index.d.ts:2469](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2469)

#### Parameters

##### properties?

[`ICompanionEphemeralIdentity`](../interfaces/ICompanionEphemeralIdentity.md)

#### Returns

[`CompanionEphemeralIdentity`](CompanionEphemeralIdentity.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`CompanionEphemeralIdentity`](CompanionEphemeralIdentity.md)

Defined in: [WAProto/index.d.ts:2471](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2471)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`CompanionEphemeralIdentity`](CompanionEphemeralIdentity.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:2470](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2470)

#### Parameters

##### m

[`ICompanionEphemeralIdentity`](../interfaces/ICompanionEphemeralIdentity.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`CompanionEphemeralIdentity`](CompanionEphemeralIdentity.md)

Defined in: [WAProto/index.d.ts:2472](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2472)

#### Parameters

##### d

#### Returns

[`CompanionEphemeralIdentity`](CompanionEphemeralIdentity.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:2475](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2475)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:2473](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2473)

#### Parameters

##### m

[`CompanionEphemeralIdentity`](CompanionEphemeralIdentity.md)

##### o?

`IConversionOptions`

#### Returns

`object`
