# Class: SyncActionMessageRange

Defined in: [WAProto/index.d.ts:10859](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10859)

## Implements

- [`ISyncActionMessageRange`](../interfaces/ISyncActionMessageRange.md)

## Constructors

### new SyncActionMessageRange()

> **new SyncActionMessageRange**(`p`?): [`SyncActionMessageRange`](SyncActionMessageRange.md)

Defined in: [WAProto/index.d.ts:10860](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10860)

#### Parameters

##### p?

[`ISyncActionMessageRange`](../interfaces/ISyncActionMessageRange.md)

#### Returns

[`SyncActionMessageRange`](SyncActionMessageRange.md)

## Properties

### lastMessageTimestamp?

> `optional` **lastMessageTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:10861](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10861)

#### Implementation of

[`ISyncActionMessageRange`](../interfaces/ISyncActionMessageRange.md).[`lastMessageTimestamp`](../interfaces/ISyncActionMessageRange.md#lastmessagetimestamp)

***

### lastSystemMessageTimestamp?

> `optional` **lastSystemMessageTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:10862](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10862)

#### Implementation of

[`ISyncActionMessageRange`](../interfaces/ISyncActionMessageRange.md).[`lastSystemMessageTimestamp`](../interfaces/ISyncActionMessageRange.md#lastsystemmessagetimestamp)

***

### messages

> **messages**: [`ISyncActionMessage`](../interfaces/ISyncActionMessage.md)[]

Defined in: [WAProto/index.d.ts:10863](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10863)

#### Implementation of

[`ISyncActionMessageRange`](../interfaces/ISyncActionMessageRange.md).[`messages`](../interfaces/ISyncActionMessageRange.md#messages)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10869](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10869)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`SyncActionMessageRange`](SyncActionMessageRange.md)

Defined in: [WAProto/index.d.ts:10864](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10864)

#### Parameters

##### properties?

[`ISyncActionMessageRange`](../interfaces/ISyncActionMessageRange.md)

#### Returns

[`SyncActionMessageRange`](SyncActionMessageRange.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`SyncActionMessageRange`](SyncActionMessageRange.md)

Defined in: [WAProto/index.d.ts:10866](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10866)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`SyncActionMessageRange`](SyncActionMessageRange.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10865](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10865)

#### Parameters

##### m

[`ISyncActionMessageRange`](../interfaces/ISyncActionMessageRange.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`SyncActionMessageRange`](SyncActionMessageRange.md)

Defined in: [WAProto/index.d.ts:10867](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10867)

#### Parameters

##### d

#### Returns

[`SyncActionMessageRange`](SyncActionMessageRange.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10870](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10870)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10868](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10868)

#### Parameters

##### m

[`SyncActionMessageRange`](SyncActionMessageRange.md)

##### o?

`IConversionOptions`

#### Returns

`object`
