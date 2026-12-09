# Class: NotificationSettings

Defined in: [WAProto/index.d.ts:8549](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8549)

## Implements

- [`INotificationSettings`](../interfaces/INotificationSettings.md)

## Constructors

### new NotificationSettings()

> **new NotificationSettings**(`p`?): [`NotificationSettings`](NotificationSettings.md)

Defined in: [WAProto/index.d.ts:8550](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8550)

#### Parameters

##### p?

[`INotificationSettings`](../interfaces/INotificationSettings.md)

#### Returns

[`NotificationSettings`](NotificationSettings.md)

## Properties

### callVibrate?

> `optional` **callVibrate**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8556](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8556)

#### Implementation of

[`INotificationSettings`](../interfaces/INotificationSettings.md).[`callVibrate`](../interfaces/INotificationSettings.md#callvibrate)

***

### lowPriorityNotifications?

> `optional` **lowPriorityNotifications**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:8554](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8554)

#### Implementation of

[`INotificationSettings`](../interfaces/INotificationSettings.md).[`lowPriorityNotifications`](../interfaces/INotificationSettings.md#lowprioritynotifications)

***

### messageLight?

> `optional` **messageLight**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8553](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8553)

#### Implementation of

[`INotificationSettings`](../interfaces/INotificationSettings.md).[`messageLight`](../interfaces/INotificationSettings.md#messagelight)

***

### messagePopup?

> `optional` **messagePopup**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8552](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8552)

#### Implementation of

[`INotificationSettings`](../interfaces/INotificationSettings.md).[`messagePopup`](../interfaces/INotificationSettings.md#messagepopup)

***

### messageVibrate?

> `optional` **messageVibrate**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8551](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8551)

#### Implementation of

[`INotificationSettings`](../interfaces/INotificationSettings.md).[`messageVibrate`](../interfaces/INotificationSettings.md#messagevibrate)

***

### reactionsMuted?

> `optional` **reactionsMuted**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:8555](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8555)

#### Implementation of

[`INotificationSettings`](../interfaces/INotificationSettings.md).[`reactionsMuted`](../interfaces/INotificationSettings.md#reactionsmuted)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:8562](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8562)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`NotificationSettings`](NotificationSettings.md)

Defined in: [WAProto/index.d.ts:8557](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8557)

#### Parameters

##### properties?

[`INotificationSettings`](../interfaces/INotificationSettings.md)

#### Returns

[`NotificationSettings`](NotificationSettings.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`NotificationSettings`](NotificationSettings.md)

Defined in: [WAProto/index.d.ts:8559](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8559)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`NotificationSettings`](NotificationSettings.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:8558](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8558)

#### Parameters

##### m

[`INotificationSettings`](../interfaces/INotificationSettings.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`NotificationSettings`](NotificationSettings.md)

Defined in: [WAProto/index.d.ts:8560](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8560)

#### Parameters

##### d

#### Returns

[`NotificationSettings`](NotificationSettings.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:8563](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8563)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:8561](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8561)

#### Parameters

##### m

[`NotificationSettings`](NotificationSettings.md)

##### o?

`IConversionOptions`

#### Returns

`object`
