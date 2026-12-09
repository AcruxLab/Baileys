# Class: PollVote

Defined in: [WAProto/index.d.ts:7193](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7193)

## Implements

- [`IPollVote`](../interfaces/IPollVote.md)

## Constructors

### new PollVote()

> **new PollVote**(`p`?): [`PollVote`](PollVote.md)

Defined in: [WAProto/index.d.ts:7194](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7194)

#### Parameters

##### p?

[`IPollVote`](../interfaces/IPollVote.md)

#### Returns

[`PollVote`](PollVote.md)

## Properties

### optionName?

> `optional` **optionName**: `null` \| `string`

Defined in: [WAProto/index.d.ts:7195](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7195)

#### Implementation of

[`IPollVote`](../interfaces/IPollVote.md).[`optionName`](../interfaces/IPollVote.md#optionname)

***

### optionVoteCount?

> `optional` **optionVoteCount**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:7196](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7196)

#### Implementation of

[`IPollVote`](../interfaces/IPollVote.md).[`optionVoteCount`](../interfaces/IPollVote.md#optionvotecount)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:7202](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7202)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PollVote`](PollVote.md)

Defined in: [WAProto/index.d.ts:7197](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7197)

#### Parameters

##### properties?

[`IPollVote`](../interfaces/IPollVote.md)

#### Returns

[`PollVote`](PollVote.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PollVote`](PollVote.md)

Defined in: [WAProto/index.d.ts:7199](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7199)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PollVote`](PollVote.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:7198](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7198)

#### Parameters

##### m

[`IPollVote`](../interfaces/IPollVote.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PollVote`](PollVote.md)

Defined in: [WAProto/index.d.ts:7200](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7200)

#### Parameters

##### d

#### Returns

[`PollVote`](PollVote.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:7203](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7203)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:7201](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7201)

#### Parameters

##### m

[`PollVote`](PollVote.md)

##### o?

`IConversionOptions`

#### Returns

`object`
