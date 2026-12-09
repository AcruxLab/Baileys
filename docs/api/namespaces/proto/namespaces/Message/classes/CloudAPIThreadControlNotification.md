# Class: CloudAPIThreadControlNotification

Defined in: [WAProto/index.d.ts:4967](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4967)

## Implements

- [`ICloudAPIThreadControlNotification`](../interfaces/ICloudAPIThreadControlNotification.md)

## Constructors

### new CloudAPIThreadControlNotification()

> **new CloudAPIThreadControlNotification**(`p`?): [`CloudAPIThreadControlNotification`](CloudAPIThreadControlNotification.md)

Defined in: [WAProto/index.d.ts:4968](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4968)

#### Parameters

##### p?

[`ICloudAPIThreadControlNotification`](../interfaces/ICloudAPIThreadControlNotification.md)

#### Returns

[`CloudAPIThreadControlNotification`](CloudAPIThreadControlNotification.md)

## Properties

### consumerLid?

> `optional` **consumerLid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:4971](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4971)

#### Implementation of

[`ICloudAPIThreadControlNotification`](../interfaces/ICloudAPIThreadControlNotification.md).[`consumerLid`](../interfaces/ICloudAPIThreadControlNotification.md#consumerlid)

***

### consumerPhoneNumber?

> `optional` **consumerPhoneNumber**: `null` \| `string`

Defined in: [WAProto/index.d.ts:4972](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4972)

#### Implementation of

[`ICloudAPIThreadControlNotification`](../interfaces/ICloudAPIThreadControlNotification.md).[`consumerPhoneNumber`](../interfaces/ICloudAPIThreadControlNotification.md#consumerphonenumber)

***

### notificationContent?

> `optional` **notificationContent**: `null` \| [`ICloudAPIThreadControlNotificationContent`](../namespaces/CloudAPIThreadControlNotification/interfaces/ICloudAPIThreadControlNotificationContent.md)

Defined in: [WAProto/index.d.ts:4973](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4973)

#### Implementation of

[`ICloudAPIThreadControlNotification`](../interfaces/ICloudAPIThreadControlNotification.md).[`notificationContent`](../interfaces/ICloudAPIThreadControlNotification.md#notificationcontent)

***

### senderNotificationTimestampMs?

> `optional` **senderNotificationTimestampMs**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:4970](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4970)

#### Implementation of

[`ICloudAPIThreadControlNotification`](../interfaces/ICloudAPIThreadControlNotification.md).[`senderNotificationTimestampMs`](../interfaces/ICloudAPIThreadControlNotification.md#sendernotificationtimestampms)

***

### status?

> `optional` **status**: `null` \| [`CloudAPIThreadControl`](../namespaces/CloudAPIThreadControlNotification/enumerations/CloudAPIThreadControl.md)

Defined in: [WAProto/index.d.ts:4969](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4969)

#### Implementation of

[`ICloudAPIThreadControlNotification`](../interfaces/ICloudAPIThreadControlNotification.md).[`status`](../interfaces/ICloudAPIThreadControlNotification.md#status)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4979](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4979)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`CloudAPIThreadControlNotification`](CloudAPIThreadControlNotification.md)

Defined in: [WAProto/index.d.ts:4974](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4974)

#### Parameters

##### properties?

[`ICloudAPIThreadControlNotification`](../interfaces/ICloudAPIThreadControlNotification.md)

#### Returns

[`CloudAPIThreadControlNotification`](CloudAPIThreadControlNotification.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`CloudAPIThreadControlNotification`](CloudAPIThreadControlNotification.md)

Defined in: [WAProto/index.d.ts:4976](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4976)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`CloudAPIThreadControlNotification`](CloudAPIThreadControlNotification.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4975](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4975)

#### Parameters

##### m

[`ICloudAPIThreadControlNotification`](../interfaces/ICloudAPIThreadControlNotification.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`CloudAPIThreadControlNotification`](CloudAPIThreadControlNotification.md)

Defined in: [WAProto/index.d.ts:4977](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4977)

#### Parameters

##### d

#### Returns

[`CloudAPIThreadControlNotification`](CloudAPIThreadControlNotification.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4980](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4980)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4978](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4978)

#### Parameters

##### m

[`CloudAPIThreadControlNotification`](CloudAPIThreadControlNotification.md)

##### o?

`IConversionOptions`

#### Returns

`object`
