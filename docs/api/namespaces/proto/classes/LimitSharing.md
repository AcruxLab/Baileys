# Class: LimitSharing

Defined in: [WAProto/index.d.ts:4060](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4060)

## Implements

- [`ILimitSharing`](../interfaces/ILimitSharing.md)

## Constructors

### new LimitSharing()

> **new LimitSharing**(`p`?): [`LimitSharing`](LimitSharing.md)

Defined in: [WAProto/index.d.ts:4061](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4061)

#### Parameters

##### p?

[`ILimitSharing`](../interfaces/ILimitSharing.md)

#### Returns

[`LimitSharing`](LimitSharing.md)

## Properties

### initiatedByMe?

> `optional` **initiatedByMe**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:4065](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4065)

#### Implementation of

[`ILimitSharing`](../interfaces/ILimitSharing.md).[`initiatedByMe`](../interfaces/ILimitSharing.md#initiatedbyme)

***

### limitSharingSettingTimestamp?

> `optional` **limitSharingSettingTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:4064](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4064)

#### Implementation of

[`ILimitSharing`](../interfaces/ILimitSharing.md).[`limitSharingSettingTimestamp`](../interfaces/ILimitSharing.md#limitsharingsettingtimestamp)

***

### sharingLimited?

> `optional` **sharingLimited**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:4062](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4062)

#### Implementation of

[`ILimitSharing`](../interfaces/ILimitSharing.md).[`sharingLimited`](../interfaces/ILimitSharing.md#sharinglimited)

***

### trigger?

> `optional` **trigger**: `null` \| [`TriggerType`](../namespaces/LimitSharing/enumerations/TriggerType.md)

Defined in: [WAProto/index.d.ts:4063](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4063)

#### Implementation of

[`ILimitSharing`](../interfaces/ILimitSharing.md).[`trigger`](../interfaces/ILimitSharing.md#trigger)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4071](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4071)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LimitSharing`](LimitSharing.md)

Defined in: [WAProto/index.d.ts:4066](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4066)

#### Parameters

##### properties?

[`ILimitSharing`](../interfaces/ILimitSharing.md)

#### Returns

[`LimitSharing`](LimitSharing.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LimitSharing`](LimitSharing.md)

Defined in: [WAProto/index.d.ts:4068](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4068)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LimitSharing`](LimitSharing.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4067](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4067)

#### Parameters

##### m

[`ILimitSharing`](../interfaces/ILimitSharing.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LimitSharing`](LimitSharing.md)

Defined in: [WAProto/index.d.ts:4069](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4069)

#### Parameters

##### d

#### Returns

[`LimitSharing`](LimitSharing.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4072](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4072)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4070](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4070)

#### Parameters

##### m

[`LimitSharing`](LimitSharing.md)

##### o?

`IConversionOptions`

#### Returns

`object`
