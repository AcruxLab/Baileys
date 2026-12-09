# Class: MessageHistoryMetadata

Defined in: [WAProto/index.d.ts:6464](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6464)

## Implements

- [`IMessageHistoryMetadata`](../interfaces/IMessageHistoryMetadata.md)

## Constructors

### new MessageHistoryMetadata()

> **new MessageHistoryMetadata**(`p`?): [`MessageHistoryMetadata`](MessageHistoryMetadata.md)

Defined in: [WAProto/index.d.ts:6465](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6465)

#### Parameters

##### p?

[`IMessageHistoryMetadata`](../interfaces/IMessageHistoryMetadata.md)

#### Returns

[`MessageHistoryMetadata`](MessageHistoryMetadata.md)

## Properties

### firstMessageTimestamp?

> `optional` **firstMessageTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:6467](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6467)

#### Implementation of

[`IMessageHistoryMetadata`](../interfaces/IMessageHistoryMetadata.md).[`firstMessageTimestamp`](../interfaces/IMessageHistoryMetadata.md#firstmessagetimestamp)

***

### historyReceivers

> **historyReceivers**: `string`[]

Defined in: [WAProto/index.d.ts:6466](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6466)

#### Implementation of

[`IMessageHistoryMetadata`](../interfaces/IMessageHistoryMetadata.md).[`historyReceivers`](../interfaces/IMessageHistoryMetadata.md#historyreceivers)

***

### messageCount?

> `optional` **messageCount**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:6468](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6468)

#### Implementation of

[`IMessageHistoryMetadata`](../interfaces/IMessageHistoryMetadata.md).[`messageCount`](../interfaces/IMessageHistoryMetadata.md#messagecount)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6474](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6474)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`MessageHistoryMetadata`](MessageHistoryMetadata.md)

Defined in: [WAProto/index.d.ts:6469](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6469)

#### Parameters

##### properties?

[`IMessageHistoryMetadata`](../interfaces/IMessageHistoryMetadata.md)

#### Returns

[`MessageHistoryMetadata`](MessageHistoryMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`MessageHistoryMetadata`](MessageHistoryMetadata.md)

Defined in: [WAProto/index.d.ts:6471](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6471)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`MessageHistoryMetadata`](MessageHistoryMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6470](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6470)

#### Parameters

##### m

[`IMessageHistoryMetadata`](../interfaces/IMessageHistoryMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`MessageHistoryMetadata`](MessageHistoryMetadata.md)

Defined in: [WAProto/index.d.ts:6472](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6472)

#### Parameters

##### d

#### Returns

[`MessageHistoryMetadata`](MessageHistoryMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6475](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6475)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6473](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6473)

#### Parameters

##### m

[`MessageHistoryMetadata`](MessageHistoryMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
