# Class: BotReminderMetadata

Defined in: [WAProto/index.d.ts:1511](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1511)

## Implements

- [`IBotReminderMetadata`](../interfaces/IBotReminderMetadata.md)

## Constructors

### new BotReminderMetadata()

> **new BotReminderMetadata**(`p`?): [`BotReminderMetadata`](BotReminderMetadata.md)

Defined in: [WAProto/index.d.ts:1512](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1512)

#### Parameters

##### p?

[`IBotReminderMetadata`](../interfaces/IBotReminderMetadata.md)

#### Returns

[`BotReminderMetadata`](BotReminderMetadata.md)

## Properties

### action?

> `optional` **action**: `null` \| [`ReminderAction`](../namespaces/BotReminderMetadata/enumerations/ReminderAction.md)

Defined in: [WAProto/index.d.ts:1514](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1514)

#### Implementation of

[`IBotReminderMetadata`](../interfaces/IBotReminderMetadata.md).[`action`](../interfaces/IBotReminderMetadata.md#action)

***

### frequency?

> `optional` **frequency**: `null` \| [`ReminderFrequency`](../namespaces/BotReminderMetadata/enumerations/ReminderFrequency.md)

Defined in: [WAProto/index.d.ts:1517](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1517)

#### Implementation of

[`IBotReminderMetadata`](../interfaces/IBotReminderMetadata.md).[`frequency`](../interfaces/IBotReminderMetadata.md#frequency)

***

### name?

> `optional` **name**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1515](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1515)

#### Implementation of

[`IBotReminderMetadata`](../interfaces/IBotReminderMetadata.md).[`name`](../interfaces/IBotReminderMetadata.md#name)

***

### nextTriggerTimestamp?

> `optional` **nextTriggerTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:1516](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1516)

#### Implementation of

[`IBotReminderMetadata`](../interfaces/IBotReminderMetadata.md).[`nextTriggerTimestamp`](../interfaces/IBotReminderMetadata.md#nexttriggertimestamp)

***

### requestMessageKey?

> `optional` **requestMessageKey**: `null` \| [`IMessageKey`](../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:1513](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1513)

#### Implementation of

[`IBotReminderMetadata`](../interfaces/IBotReminderMetadata.md).[`requestMessageKey`](../interfaces/IBotReminderMetadata.md#requestmessagekey)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1523](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1523)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotReminderMetadata`](BotReminderMetadata.md)

Defined in: [WAProto/index.d.ts:1518](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1518)

#### Parameters

##### properties?

[`IBotReminderMetadata`](../interfaces/IBotReminderMetadata.md)

#### Returns

[`BotReminderMetadata`](BotReminderMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotReminderMetadata`](BotReminderMetadata.md)

Defined in: [WAProto/index.d.ts:1520](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1520)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotReminderMetadata`](BotReminderMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1519](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1519)

#### Parameters

##### m

[`IBotReminderMetadata`](../interfaces/IBotReminderMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotReminderMetadata`](BotReminderMetadata.md)

Defined in: [WAProto/index.d.ts:1521](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1521)

#### Parameters

##### d

#### Returns

[`BotReminderMetadata`](BotReminderMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1524](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1524)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1522](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1522)

#### Parameters

##### m

[`BotReminderMetadata`](BotReminderMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
