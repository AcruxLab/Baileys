# Class: CallParticipant

Defined in: [WAProto/index.d.ts:4905](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4905)

## Implements

- [`ICallParticipant`](../interfaces/ICallParticipant.md)

## Constructors

### new CallParticipant()

> **new CallParticipant**(`p`?): [`CallParticipant`](CallParticipant.md)

Defined in: [WAProto/index.d.ts:4906](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4906)

#### Parameters

##### p?

[`ICallParticipant`](../interfaces/ICallParticipant.md)

#### Returns

[`CallParticipant`](CallParticipant.md)

## Properties

### callOutcome?

> `optional` **callOutcome**: `null` \| [`CallOutcome`](../enumerations/CallOutcome.md)

Defined in: [WAProto/index.d.ts:4908](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4908)

#### Implementation of

[`ICallParticipant`](../interfaces/ICallParticipant.md).[`callOutcome`](../interfaces/ICallParticipant.md#calloutcome)

***

### jid?

> `optional` **jid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:4907](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4907)

#### Implementation of

[`ICallParticipant`](../interfaces/ICallParticipant.md).[`jid`](../interfaces/ICallParticipant.md#jid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4914](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4914)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`CallParticipant`](CallParticipant.md)

Defined in: [WAProto/index.d.ts:4909](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4909)

#### Parameters

##### properties?

[`ICallParticipant`](../interfaces/ICallParticipant.md)

#### Returns

[`CallParticipant`](CallParticipant.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`CallParticipant`](CallParticipant.md)

Defined in: [WAProto/index.d.ts:4911](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4911)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`CallParticipant`](CallParticipant.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4910](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4910)

#### Parameters

##### m

[`ICallParticipant`](../interfaces/ICallParticipant.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`CallParticipant`](CallParticipant.md)

Defined in: [WAProto/index.d.ts:4912](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4912)

#### Parameters

##### d

#### Returns

[`CallParticipant`](CallParticipant.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4915](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4915)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4913](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4913)

#### Parameters

##### m

[`CallParticipant`](CallParticipant.md)

##### o?

`IConversionOptions`

#### Returns

`object`
