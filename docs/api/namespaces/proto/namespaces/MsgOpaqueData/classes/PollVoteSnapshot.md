# Class: PollVoteSnapshot

Defined in: [WAProto/index.d.ts:8425](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8425)

## Implements

- [`IPollVoteSnapshot`](../interfaces/IPollVoteSnapshot.md)

## Constructors

### new PollVoteSnapshot()

> **new PollVoteSnapshot**(`p`?): [`PollVoteSnapshot`](PollVoteSnapshot.md)

Defined in: [WAProto/index.d.ts:8426](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8426)

#### Parameters

##### p?

[`IPollVoteSnapshot`](../interfaces/IPollVoteSnapshot.md)

#### Returns

[`PollVoteSnapshot`](PollVoteSnapshot.md)

## Properties

### option?

> `optional` **option**: `null` \| [`IPollOption`](../interfaces/IPollOption.md)

Defined in: [WAProto/index.d.ts:8427](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8427)

#### Implementation of

[`IPollVoteSnapshot`](../interfaces/IPollVoteSnapshot.md).[`option`](../interfaces/IPollVoteSnapshot.md#option)

***

### optionVoteCount?

> `optional` **optionVoteCount**: `null` \| `number`

Defined in: [WAProto/index.d.ts:8428](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8428)

#### Implementation of

[`IPollVoteSnapshot`](../interfaces/IPollVoteSnapshot.md).[`optionVoteCount`](../interfaces/IPollVoteSnapshot.md#optionvotecount)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:8434](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8434)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PollVoteSnapshot`](PollVoteSnapshot.md)

Defined in: [WAProto/index.d.ts:8429](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8429)

#### Parameters

##### properties?

[`IPollVoteSnapshot`](../interfaces/IPollVoteSnapshot.md)

#### Returns

[`PollVoteSnapshot`](PollVoteSnapshot.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PollVoteSnapshot`](PollVoteSnapshot.md)

Defined in: [WAProto/index.d.ts:8431](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8431)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PollVoteSnapshot`](PollVoteSnapshot.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:8430](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8430)

#### Parameters

##### m

[`IPollVoteSnapshot`](../interfaces/IPollVoteSnapshot.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PollVoteSnapshot`](PollVoteSnapshot.md)

Defined in: [WAProto/index.d.ts:8432](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8432)

#### Parameters

##### d

#### Returns

[`PollVoteSnapshot`](PollVoteSnapshot.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:8435](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8435)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:8433](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8433)

#### Parameters

##### m

[`PollVoteSnapshot`](PollVoteSnapshot.md)

##### o?

`IConversionOptions`

#### Returns

`object`
