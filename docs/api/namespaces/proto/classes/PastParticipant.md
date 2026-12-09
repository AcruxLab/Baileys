# Class: PastParticipant

Defined in: [WAProto/index.d.ts:8592](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8592)

## Implements

- [`IPastParticipant`](../interfaces/IPastParticipant.md)

## Constructors

### new PastParticipant()

> **new PastParticipant**(`p`?): [`PastParticipant`](PastParticipant.md)

Defined in: [WAProto/index.d.ts:8593](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8593)

#### Parameters

##### p?

[`IPastParticipant`](../interfaces/IPastParticipant.md)

#### Returns

[`PastParticipant`](PastParticipant.md)

## Properties

### leaveReason?

> `optional` **leaveReason**: `null` \| [`LeaveReason`](../namespaces/PastParticipant/enumerations/LeaveReason.md)

Defined in: [WAProto/index.d.ts:8595](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8595)

#### Implementation of

[`IPastParticipant`](../interfaces/IPastParticipant.md).[`leaveReason`](../interfaces/IPastParticipant.md#leavereason)

***

### leaveTs?

> `optional` **leaveTs**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:8596](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8596)

#### Implementation of

[`IPastParticipant`](../interfaces/IPastParticipant.md).[`leaveTs`](../interfaces/IPastParticipant.md#leavets)

***

### userJid?

> `optional` **userJid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8594](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8594)

#### Implementation of

[`IPastParticipant`](../interfaces/IPastParticipant.md).[`userJid`](../interfaces/IPastParticipant.md#userjid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:8602](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8602)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PastParticipant`](PastParticipant.md)

Defined in: [WAProto/index.d.ts:8597](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8597)

#### Parameters

##### properties?

[`IPastParticipant`](../interfaces/IPastParticipant.md)

#### Returns

[`PastParticipant`](PastParticipant.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PastParticipant`](PastParticipant.md)

Defined in: [WAProto/index.d.ts:8599](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8599)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PastParticipant`](PastParticipant.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:8598](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8598)

#### Parameters

##### m

[`IPastParticipant`](../interfaces/IPastParticipant.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PastParticipant`](PastParticipant.md)

Defined in: [WAProto/index.d.ts:8600](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8600)

#### Parameters

##### d

#### Returns

[`PastParticipant`](PastParticipant.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:8603](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8603)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:8601](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8601)

#### Parameters

##### m

[`PastParticipant`](PastParticipant.md)

##### o?

`IConversionOptions`

#### Returns

`object`
