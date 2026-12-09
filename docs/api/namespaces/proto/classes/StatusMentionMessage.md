# Class: StatusMentionMessage

Defined in: [WAProto/index.d.ts:9617](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9617)

## Implements

- [`IStatusMentionMessage`](../interfaces/IStatusMentionMessage.md)

## Constructors

### new StatusMentionMessage()

> **new StatusMentionMessage**(`p`?): [`StatusMentionMessage`](StatusMentionMessage.md)

Defined in: [WAProto/index.d.ts:9618](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9618)

#### Parameters

##### p?

[`IStatusMentionMessage`](../interfaces/IStatusMentionMessage.md)

#### Returns

[`StatusMentionMessage`](StatusMentionMessage.md)

## Properties

### quotedStatus?

> `optional` **quotedStatus**: `null` \| [`IMessage`](../interfaces/IMessage.md)

Defined in: [WAProto/index.d.ts:9619](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9619)

#### Implementation of

[`IStatusMentionMessage`](../interfaces/IStatusMentionMessage.md).[`quotedStatus`](../interfaces/IStatusMentionMessage.md#quotedstatus)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:9625](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9625)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`StatusMentionMessage`](StatusMentionMessage.md)

Defined in: [WAProto/index.d.ts:9620](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9620)

#### Parameters

##### properties?

[`IStatusMentionMessage`](../interfaces/IStatusMentionMessage.md)

#### Returns

[`StatusMentionMessage`](StatusMentionMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`StatusMentionMessage`](StatusMentionMessage.md)

Defined in: [WAProto/index.d.ts:9622](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9622)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`StatusMentionMessage`](StatusMentionMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:9621](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9621)

#### Parameters

##### m

[`IStatusMentionMessage`](../interfaces/IStatusMentionMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`StatusMentionMessage`](StatusMentionMessage.md)

Defined in: [WAProto/index.d.ts:9623](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9623)

#### Parameters

##### d

#### Returns

[`StatusMentionMessage`](StatusMentionMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:9626](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9626)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:9624](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9624)

#### Parameters

##### m

[`StatusMentionMessage`](StatusMentionMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
