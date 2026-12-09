# Class: StatusNotificationMessage

Defined in: [WAProto/index.d.ts:7660](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7660)

## Implements

- [`IStatusNotificationMessage`](../interfaces/IStatusNotificationMessage.md)

## Constructors

### new StatusNotificationMessage()

> **new StatusNotificationMessage**(`p`?): [`StatusNotificationMessage`](StatusNotificationMessage.md)

Defined in: [WAProto/index.d.ts:7661](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7661)

#### Parameters

##### p?

[`IStatusNotificationMessage`](../interfaces/IStatusNotificationMessage.md)

#### Returns

[`StatusNotificationMessage`](StatusNotificationMessage.md)

## Properties

### originalMessageKey?

> `optional` **originalMessageKey**: `null` \| [`IMessageKey`](../../../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:7663](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7663)

#### Implementation of

[`IStatusNotificationMessage`](../interfaces/IStatusNotificationMessage.md).[`originalMessageKey`](../interfaces/IStatusNotificationMessage.md#originalmessagekey)

***

### responseMessageKey?

> `optional` **responseMessageKey**: `null` \| [`IMessageKey`](../../../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:7662](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7662)

#### Implementation of

[`IStatusNotificationMessage`](../interfaces/IStatusNotificationMessage.md).[`responseMessageKey`](../interfaces/IStatusNotificationMessage.md#responsemessagekey)

***

### type?

> `optional` **type**: `null` \| [`StatusNotificationType`](../namespaces/StatusNotificationMessage/enumerations/StatusNotificationType.md)

Defined in: [WAProto/index.d.ts:7664](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7664)

#### Implementation of

[`IStatusNotificationMessage`](../interfaces/IStatusNotificationMessage.md).[`type`](../interfaces/IStatusNotificationMessage.md#type)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:7670](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7670)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`StatusNotificationMessage`](StatusNotificationMessage.md)

Defined in: [WAProto/index.d.ts:7665](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7665)

#### Parameters

##### properties?

[`IStatusNotificationMessage`](../interfaces/IStatusNotificationMessage.md)

#### Returns

[`StatusNotificationMessage`](StatusNotificationMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`StatusNotificationMessage`](StatusNotificationMessage.md)

Defined in: [WAProto/index.d.ts:7667](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7667)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`StatusNotificationMessage`](StatusNotificationMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:7666](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7666)

#### Parameters

##### m

[`IStatusNotificationMessage`](../interfaces/IStatusNotificationMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`StatusNotificationMessage`](StatusNotificationMessage.md)

Defined in: [WAProto/index.d.ts:7668](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7668)

#### Parameters

##### d

#### Returns

[`StatusNotificationMessage`](StatusNotificationMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:7671](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7671)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:7669](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7669)

#### Parameters

##### m

[`StatusNotificationMessage`](StatusNotificationMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
