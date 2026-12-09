# Class: DeviceCapabilities

Defined in: [WAProto/index.d.ts:3031](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3031)

## Implements

- [`IDeviceCapabilities`](../interfaces/IDeviceCapabilities.md)

## Constructors

### new DeviceCapabilities()

> **new DeviceCapabilities**(`p`?): [`DeviceCapabilities`](DeviceCapabilities.md)

Defined in: [WAProto/index.d.ts:3032](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3032)

#### Parameters

##### p?

[`IDeviceCapabilities`](../interfaces/IDeviceCapabilities.md)

#### Returns

[`DeviceCapabilities`](DeviceCapabilities.md)

## Properties

### chatLockSupportLevel?

> `optional` **chatLockSupportLevel**: `null` \| [`ChatLockSupportLevel`](../namespaces/DeviceCapabilities/enumerations/ChatLockSupportLevel.md)

Defined in: [WAProto/index.d.ts:3033](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3033)

#### Implementation of

[`IDeviceCapabilities`](../interfaces/IDeviceCapabilities.md).[`chatLockSupportLevel`](../interfaces/IDeviceCapabilities.md#chatlocksupportlevel)

***

### lidMigration?

> `optional` **lidMigration**: `null` \| [`ILIDMigration`](../namespaces/DeviceCapabilities/interfaces/ILIDMigration.md)

Defined in: [WAProto/index.d.ts:3034](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3034)

#### Implementation of

[`IDeviceCapabilities`](../interfaces/IDeviceCapabilities.md).[`lidMigration`](../interfaces/IDeviceCapabilities.md#lidmigration)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3040](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3040)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`DeviceCapabilities`](DeviceCapabilities.md)

Defined in: [WAProto/index.d.ts:3035](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3035)

#### Parameters

##### properties?

[`IDeviceCapabilities`](../interfaces/IDeviceCapabilities.md)

#### Returns

[`DeviceCapabilities`](DeviceCapabilities.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`DeviceCapabilities`](DeviceCapabilities.md)

Defined in: [WAProto/index.d.ts:3037](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3037)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`DeviceCapabilities`](DeviceCapabilities.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3036](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3036)

#### Parameters

##### m

[`IDeviceCapabilities`](../interfaces/IDeviceCapabilities.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`DeviceCapabilities`](DeviceCapabilities.md)

Defined in: [WAProto/index.d.ts:3038](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3038)

#### Parameters

##### d

#### Returns

[`DeviceCapabilities`](DeviceCapabilities.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3041](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3041)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3039](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3039)

#### Parameters

##### m

[`DeviceCapabilities`](DeviceCapabilities.md)

##### o?

`IConversionOptions`

#### Returns

`object`
