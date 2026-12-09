# Class: PollResultSnapshotMessage

Defined in: [WAProto/index.d.ts:7172](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7172)

## Implements

- [`IPollResultSnapshotMessage`](../interfaces/IPollResultSnapshotMessage.md)

## Constructors

### new PollResultSnapshotMessage()

> **new PollResultSnapshotMessage**(`p`?): [`PollResultSnapshotMessage`](PollResultSnapshotMessage.md)

Defined in: [WAProto/index.d.ts:7173](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7173)

#### Parameters

##### p?

[`IPollResultSnapshotMessage`](../interfaces/IPollResultSnapshotMessage.md)

#### Returns

[`PollResultSnapshotMessage`](PollResultSnapshotMessage.md)

## Properties

### contextInfo?

> `optional` **contextInfo**: `null` \| [`IContextInfo`](../../../interfaces/IContextInfo.md)

Defined in: [WAProto/index.d.ts:7176](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7176)

#### Implementation of

[`IPollResultSnapshotMessage`](../interfaces/IPollResultSnapshotMessage.md).[`contextInfo`](../interfaces/IPollResultSnapshotMessage.md#contextinfo)

***

### name?

> `optional` **name**: `null` \| `string`

Defined in: [WAProto/index.d.ts:7174](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7174)

#### Implementation of

[`IPollResultSnapshotMessage`](../interfaces/IPollResultSnapshotMessage.md).[`name`](../interfaces/IPollResultSnapshotMessage.md#name)

***

### pollVotes

> **pollVotes**: [`IPollVote`](../namespaces/PollResultSnapshotMessage/interfaces/IPollVote.md)[]

Defined in: [WAProto/index.d.ts:7175](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7175)

#### Implementation of

[`IPollResultSnapshotMessage`](../interfaces/IPollResultSnapshotMessage.md).[`pollVotes`](../interfaces/IPollResultSnapshotMessage.md#pollvotes)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:7182](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7182)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PollResultSnapshotMessage`](PollResultSnapshotMessage.md)

Defined in: [WAProto/index.d.ts:7177](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7177)

#### Parameters

##### properties?

[`IPollResultSnapshotMessage`](../interfaces/IPollResultSnapshotMessage.md)

#### Returns

[`PollResultSnapshotMessage`](PollResultSnapshotMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PollResultSnapshotMessage`](PollResultSnapshotMessage.md)

Defined in: [WAProto/index.d.ts:7179](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7179)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PollResultSnapshotMessage`](PollResultSnapshotMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:7178](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7178)

#### Parameters

##### m

[`IPollResultSnapshotMessage`](../interfaces/IPollResultSnapshotMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PollResultSnapshotMessage`](PollResultSnapshotMessage.md)

Defined in: [WAProto/index.d.ts:7180](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7180)

#### Parameters

##### d

#### Returns

[`PollResultSnapshotMessage`](PollResultSnapshotMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:7183](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7183)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:7181](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7181)

#### Parameters

##### m

[`PollResultSnapshotMessage`](PollResultSnapshotMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
