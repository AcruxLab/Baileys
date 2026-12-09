# Class: NotificationActivitySettingAction

Defined in: [WAProto/index.d.ts:10473](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10473)

## Implements

- [`INotificationActivitySettingAction`](../interfaces/INotificationActivitySettingAction.md)

## Constructors

### new NotificationActivitySettingAction()

> **new NotificationActivitySettingAction**(`p`?): [`NotificationActivitySettingAction`](NotificationActivitySettingAction.md)

Defined in: [WAProto/index.d.ts:10474](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10474)

#### Parameters

##### p?

[`INotificationActivitySettingAction`](../interfaces/INotificationActivitySettingAction.md)

#### Returns

[`NotificationActivitySettingAction`](NotificationActivitySettingAction.md)

## Properties

### notificationActivitySetting?

> `optional` **notificationActivitySetting**: `null` \| [`NotificationActivitySetting`](../namespaces/NotificationActivitySettingAction/enumerations/NotificationActivitySetting.md)

Defined in: [WAProto/index.d.ts:10475](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10475)

#### Implementation of

[`INotificationActivitySettingAction`](../interfaces/INotificationActivitySettingAction.md).[`notificationActivitySetting`](../interfaces/INotificationActivitySettingAction.md#notificationactivitysetting)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10481](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10481)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`NotificationActivitySettingAction`](NotificationActivitySettingAction.md)

Defined in: [WAProto/index.d.ts:10476](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10476)

#### Parameters

##### properties?

[`INotificationActivitySettingAction`](../interfaces/INotificationActivitySettingAction.md)

#### Returns

[`NotificationActivitySettingAction`](NotificationActivitySettingAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`NotificationActivitySettingAction`](NotificationActivitySettingAction.md)

Defined in: [WAProto/index.d.ts:10478](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10478)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`NotificationActivitySettingAction`](NotificationActivitySettingAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10477](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10477)

#### Parameters

##### m

[`INotificationActivitySettingAction`](../interfaces/INotificationActivitySettingAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`NotificationActivitySettingAction`](NotificationActivitySettingAction.md)

Defined in: [WAProto/index.d.ts:10479](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10479)

#### Parameters

##### d

#### Returns

[`NotificationActivitySettingAction`](NotificationActivitySettingAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10482](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10482)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10480](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10480)

#### Parameters

##### m

[`NotificationActivitySettingAction`](NotificationActivitySettingAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
