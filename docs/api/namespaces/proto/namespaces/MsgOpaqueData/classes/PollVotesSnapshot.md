# Class: PollVotesSnapshot

Defined in: [WAProto/index.d.ts:8442](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8442)

## Implements

- [`IPollVotesSnapshot`](../interfaces/IPollVotesSnapshot.md)

## Constructors

### new PollVotesSnapshot()

> **new PollVotesSnapshot**(`p`?): [`PollVotesSnapshot`](PollVotesSnapshot.md)

Defined in: [WAProto/index.d.ts:8443](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8443)

#### Parameters

##### p?

[`IPollVotesSnapshot`](../interfaces/IPollVotesSnapshot.md)

#### Returns

[`PollVotesSnapshot`](PollVotesSnapshot.md)

## Properties

### pollVotes

> **pollVotes**: [`IPollVoteSnapshot`](../interfaces/IPollVoteSnapshot.md)[]

Defined in: [WAProto/index.d.ts:8444](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8444)

#### Implementation of

[`IPollVotesSnapshot`](../interfaces/IPollVotesSnapshot.md).[`pollVotes`](../interfaces/IPollVotesSnapshot.md#pollvotes)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:8450](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8450)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PollVotesSnapshot`](PollVotesSnapshot.md)

Defined in: [WAProto/index.d.ts:8445](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8445)

#### Parameters

##### properties?

[`IPollVotesSnapshot`](../interfaces/IPollVotesSnapshot.md)

#### Returns

[`PollVotesSnapshot`](PollVotesSnapshot.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PollVotesSnapshot`](PollVotesSnapshot.md)

Defined in: [WAProto/index.d.ts:8447](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8447)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PollVotesSnapshot`](PollVotesSnapshot.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:8446](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8446)

#### Parameters

##### m

[`IPollVotesSnapshot`](../interfaces/IPollVotesSnapshot.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PollVotesSnapshot`](PollVotesSnapshot.md)

Defined in: [WAProto/index.d.ts:8448](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8448)

#### Parameters

##### d

#### Returns

[`PollVotesSnapshot`](PollVotesSnapshot.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:8451](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8451)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:8449](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8449)

#### Parameters

##### m

[`PollVotesSnapshot`](PollVotesSnapshot.md)

##### o?

`IConversionOptions`

#### Returns

`object`
