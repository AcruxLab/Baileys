# Class: CallLogRecord

Defined in: [WAProto/index.d.ts:1705](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1705)

## Implements

- [`ICallLogRecord`](../interfaces/ICallLogRecord.md)

## Constructors

### new CallLogRecord()

> **new CallLogRecord**(`p`?): [`CallLogRecord`](CallLogRecord.md)

Defined in: [WAProto/index.d.ts:1706](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1706)

#### Parameters

##### p?

[`ICallLogRecord`](../interfaces/ICallLogRecord.md)

#### Returns

[`CallLogRecord`](CallLogRecord.md)

## Properties

### callCreatorJid?

> `optional` **callCreatorJid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1718](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1718)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`callCreatorJid`](../interfaces/ICallLogRecord.md#callcreatorjid)

***

### callId?

> `optional` **callId**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1717](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1717)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`callId`](../interfaces/ICallLogRecord.md#callid)

***

### callLinkToken?

> `optional` **callLinkToken**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1715](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1715)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`callLinkToken`](../interfaces/ICallLogRecord.md#calllinktoken)

***

### callResult?

> `optional` **callResult**: `null` \| [`CallResult`](../namespaces/CallLogRecord/enumerations/CallResult.md)

Defined in: [WAProto/index.d.ts:1707](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1707)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`callResult`](../interfaces/ICallLogRecord.md#callresult)

***

### callType?

> `optional` **callType**: `null` \| [`CallType`](../namespaces/CallLogRecord/enumerations/CallType.md)

Defined in: [WAProto/index.d.ts:1721](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1721)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`callType`](../interfaces/ICallLogRecord.md#calltype)

***

### duration?

> `optional` **duration**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:1710](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1710)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`duration`](../interfaces/ICallLogRecord.md#duration)

***

### groupJid?

> `optional` **groupJid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1719](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1719)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`groupJid`](../interfaces/ICallLogRecord.md#groupjid)

***

### isCallLink?

> `optional` **isCallLink**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:1714](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1714)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`isCallLink`](../interfaces/ICallLogRecord.md#iscalllink)

***

### isDndMode?

> `optional` **isDndMode**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:1708](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1708)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`isDndMode`](../interfaces/ICallLogRecord.md#isdndmode)

***

### isIncoming?

> `optional` **isIncoming**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:1712](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1712)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`isIncoming`](../interfaces/ICallLogRecord.md#isincoming)

***

### isVideo?

> `optional` **isVideo**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:1713](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1713)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`isVideo`](../interfaces/ICallLogRecord.md#isvideo)

***

### participants

> **participants**: [`IParticipantInfo`](../namespaces/CallLogRecord/interfaces/IParticipantInfo.md)[]

Defined in: [WAProto/index.d.ts:1720](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1720)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`participants`](../interfaces/ICallLogRecord.md#participants)

***

### scheduledCallId?

> `optional` **scheduledCallId**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1716](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1716)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`scheduledCallId`](../interfaces/ICallLogRecord.md#scheduledcallid)

***

### silenceReason?

> `optional` **silenceReason**: `null` \| [`SilenceReason`](../namespaces/CallLogRecord/enumerations/SilenceReason.md)

Defined in: [WAProto/index.d.ts:1709](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1709)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`silenceReason`](../interfaces/ICallLogRecord.md#silencereason)

***

### startTime?

> `optional` **startTime**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:1711](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1711)

#### Implementation of

[`ICallLogRecord`](../interfaces/ICallLogRecord.md).[`startTime`](../interfaces/ICallLogRecord.md#starttime)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1727](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1727)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`CallLogRecord`](CallLogRecord.md)

Defined in: [WAProto/index.d.ts:1722](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1722)

#### Parameters

##### properties?

[`ICallLogRecord`](../interfaces/ICallLogRecord.md)

#### Returns

[`CallLogRecord`](CallLogRecord.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`CallLogRecord`](CallLogRecord.md)

Defined in: [WAProto/index.d.ts:1724](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1724)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`CallLogRecord`](CallLogRecord.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1723](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1723)

#### Parameters

##### m

[`ICallLogRecord`](../interfaces/ICallLogRecord.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`CallLogRecord`](CallLogRecord.md)

Defined in: [WAProto/index.d.ts:1725](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1725)

#### Parameters

##### d

#### Returns

[`CallLogRecord`](CallLogRecord.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1728](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1728)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1726](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1726)

#### Parameters

##### m

[`CallLogRecord`](CallLogRecord.md)

##### o?

`IConversionOptions`

#### Returns

`object`
