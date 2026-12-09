# Class: SecurityNotificationSetting

Defined in: [WAProto/index.d.ts:10724](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10724)

## Implements

- [`ISecurityNotificationSetting`](../interfaces/ISecurityNotificationSetting.md)

## Constructors

### new SecurityNotificationSetting()

> **new SecurityNotificationSetting**(`p`?): [`SecurityNotificationSetting`](SecurityNotificationSetting.md)

Defined in: [WAProto/index.d.ts:10725](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10725)

#### Parameters

##### p?

[`ISecurityNotificationSetting`](../interfaces/ISecurityNotificationSetting.md)

#### Returns

[`SecurityNotificationSetting`](SecurityNotificationSetting.md)

## Properties

### showNotification?

> `optional` **showNotification**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10726](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10726)

#### Implementation of

[`ISecurityNotificationSetting`](../interfaces/ISecurityNotificationSetting.md).[`showNotification`](../interfaces/ISecurityNotificationSetting.md#shownotification)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10732](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10732)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`SecurityNotificationSetting`](SecurityNotificationSetting.md)

Defined in: [WAProto/index.d.ts:10727](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10727)

#### Parameters

##### properties?

[`ISecurityNotificationSetting`](../interfaces/ISecurityNotificationSetting.md)

#### Returns

[`SecurityNotificationSetting`](SecurityNotificationSetting.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`SecurityNotificationSetting`](SecurityNotificationSetting.md)

Defined in: [WAProto/index.d.ts:10729](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10729)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`SecurityNotificationSetting`](SecurityNotificationSetting.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10728](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10728)

#### Parameters

##### m

[`ISecurityNotificationSetting`](../interfaces/ISecurityNotificationSetting.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`SecurityNotificationSetting`](SecurityNotificationSetting.md)

Defined in: [WAProto/index.d.ts:10730](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10730)

#### Parameters

##### d

#### Returns

[`SecurityNotificationSetting`](SecurityNotificationSetting.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10733](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10733)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10731](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10731)

#### Parameters

##### m

[`SecurityNotificationSetting`](SecurityNotificationSetting.md)

##### o?

`IConversionOptions`

#### Returns

`object`
