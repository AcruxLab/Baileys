# Class: MessageHistoryNotice

Defined in: [WAProto/index.d.ts:6483](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6483)

## Implements

- [`IMessageHistoryNotice`](../interfaces/IMessageHistoryNotice.md)

## Constructors

### new MessageHistoryNotice()

> **new MessageHistoryNotice**(`p`?): [`MessageHistoryNotice`](MessageHistoryNotice.md)

Defined in: [WAProto/index.d.ts:6484](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6484)

#### Parameters

##### p?

[`IMessageHistoryNotice`](../interfaces/IMessageHistoryNotice.md)

#### Returns

[`MessageHistoryNotice`](MessageHistoryNotice.md)

## Properties

### contextInfo?

> `optional` **contextInfo**: `null` \| [`IContextInfo`](../../../interfaces/IContextInfo.md)

Defined in: [WAProto/index.d.ts:6485](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6485)

#### Implementation of

[`IMessageHistoryNotice`](../interfaces/IMessageHistoryNotice.md).[`contextInfo`](../interfaces/IMessageHistoryNotice.md#contextinfo)

***

### messageHistoryMetadata?

> `optional` **messageHistoryMetadata**: `null` \| [`IMessageHistoryMetadata`](../interfaces/IMessageHistoryMetadata.md)

Defined in: [WAProto/index.d.ts:6486](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6486)

#### Implementation of

[`IMessageHistoryNotice`](../interfaces/IMessageHistoryNotice.md).[`messageHistoryMetadata`](../interfaces/IMessageHistoryNotice.md#messagehistorymetadata)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6492](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6492)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`MessageHistoryNotice`](MessageHistoryNotice.md)

Defined in: [WAProto/index.d.ts:6487](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6487)

#### Parameters

##### properties?

[`IMessageHistoryNotice`](../interfaces/IMessageHistoryNotice.md)

#### Returns

[`MessageHistoryNotice`](MessageHistoryNotice.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`MessageHistoryNotice`](MessageHistoryNotice.md)

Defined in: [WAProto/index.d.ts:6489](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6489)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`MessageHistoryNotice`](MessageHistoryNotice.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6488](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6488)

#### Parameters

##### m

[`IMessageHistoryNotice`](../interfaces/IMessageHistoryNotice.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`MessageHistoryNotice`](MessageHistoryNotice.md)

Defined in: [WAProto/index.d.ts:6490](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6490)

#### Parameters

##### d

#### Returns

[`MessageHistoryNotice`](MessageHistoryNotice.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6493](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6493)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6491](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6491)

#### Parameters

##### m

[`MessageHistoryNotice`](MessageHistoryNotice.md)

##### o?

`IConversionOptions`

#### Returns

`object`
