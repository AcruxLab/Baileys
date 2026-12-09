# Class: ScheduledCallCreationMessage

Defined in: [WAProto/index.d.ts:7536](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7536)

## Implements

- [`IScheduledCallCreationMessage`](../interfaces/IScheduledCallCreationMessage.md)

## Constructors

### new ScheduledCallCreationMessage()

> **new ScheduledCallCreationMessage**(`p`?): [`ScheduledCallCreationMessage`](ScheduledCallCreationMessage.md)

Defined in: [WAProto/index.d.ts:7537](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7537)

#### Parameters

##### p?

[`IScheduledCallCreationMessage`](../interfaces/IScheduledCallCreationMessage.md)

#### Returns

[`ScheduledCallCreationMessage`](ScheduledCallCreationMessage.md)

## Properties

### callType?

> `optional` **callType**: `null` \| [`CallType`](../namespaces/ScheduledCallCreationMessage/enumerations/CallType.md)

Defined in: [WAProto/index.d.ts:7539](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7539)

#### Implementation of

[`IScheduledCallCreationMessage`](../interfaces/IScheduledCallCreationMessage.md).[`callType`](../interfaces/IScheduledCallCreationMessage.md#calltype)

***

### scheduledTimestampMs?

> `optional` **scheduledTimestampMs**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:7538](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7538)

#### Implementation of

[`IScheduledCallCreationMessage`](../interfaces/IScheduledCallCreationMessage.md).[`scheduledTimestampMs`](../interfaces/IScheduledCallCreationMessage.md#scheduledtimestampms)

***

### title?

> `optional` **title**: `null` \| `string`

Defined in: [WAProto/index.d.ts:7540](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7540)

#### Implementation of

[`IScheduledCallCreationMessage`](../interfaces/IScheduledCallCreationMessage.md).[`title`](../interfaces/IScheduledCallCreationMessage.md#title)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:7546](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7546)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`ScheduledCallCreationMessage`](ScheduledCallCreationMessage.md)

Defined in: [WAProto/index.d.ts:7541](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7541)

#### Parameters

##### properties?

[`IScheduledCallCreationMessage`](../interfaces/IScheduledCallCreationMessage.md)

#### Returns

[`ScheduledCallCreationMessage`](ScheduledCallCreationMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`ScheduledCallCreationMessage`](ScheduledCallCreationMessage.md)

Defined in: [WAProto/index.d.ts:7543](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7543)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`ScheduledCallCreationMessage`](ScheduledCallCreationMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:7542](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7542)

#### Parameters

##### m

[`IScheduledCallCreationMessage`](../interfaces/IScheduledCallCreationMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`ScheduledCallCreationMessage`](ScheduledCallCreationMessage.md)

Defined in: [WAProto/index.d.ts:7544](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7544)

#### Parameters

##### d

#### Returns

[`ScheduledCallCreationMessage`](ScheduledCallCreationMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:7547](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7547)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:7545](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7545)

#### Parameters

##### m

[`ScheduledCallCreationMessage`](ScheduledCallCreationMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
