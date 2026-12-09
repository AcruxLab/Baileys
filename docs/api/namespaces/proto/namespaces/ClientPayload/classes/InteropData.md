# Class: InteropData

Defined in: [WAProto/index.d.ts:2199](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2199)

## Implements

- [`IInteropData`](../interfaces/IInteropData.md)

## Constructors

### new InteropData()

> **new InteropData**(`p`?): [`InteropData`](InteropData.md)

Defined in: [WAProto/index.d.ts:2200](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2200)

#### Parameters

##### p?

[`IInteropData`](../interfaces/IInteropData.md)

#### Returns

[`InteropData`](InteropData.md)

## Properties

### accountId?

> `optional` **accountId**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:2201](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2201)

#### Implementation of

[`IInteropData`](../interfaces/IInteropData.md).[`accountId`](../interfaces/IInteropData.md#accountid)

***

### enableReadReceipts?

> `optional` **enableReadReceipts**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2203](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2203)

#### Implementation of

[`IInteropData`](../interfaces/IInteropData.md).[`enableReadReceipts`](../interfaces/IInteropData.md#enablereadreceipts)

***

### token?

> `optional` **token**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:2202](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2202)

#### Implementation of

[`IInteropData`](../interfaces/IInteropData.md).[`token`](../interfaces/IInteropData.md#token)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:2209](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2209)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`InteropData`](InteropData.md)

Defined in: [WAProto/index.d.ts:2204](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2204)

#### Parameters

##### properties?

[`IInteropData`](../interfaces/IInteropData.md)

#### Returns

[`InteropData`](InteropData.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`InteropData`](InteropData.md)

Defined in: [WAProto/index.d.ts:2206](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2206)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`InteropData`](InteropData.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:2205](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2205)

#### Parameters

##### m

[`IInteropData`](../interfaces/IInteropData.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`InteropData`](InteropData.md)

Defined in: [WAProto/index.d.ts:2207](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2207)

#### Parameters

##### d

#### Returns

[`InteropData`](InteropData.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:2210](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2210)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:2208](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2208)

#### Parameters

##### m

[`InteropData`](InteropData.md)

##### o?

`IConversionOptions`

#### Returns

`object`
