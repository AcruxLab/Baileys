# Class: LegacyMessage

Defined in: [WAProto/index.d.ts:4040](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4040)

## Implements

- [`ILegacyMessage`](../interfaces/ILegacyMessage.md)

## Constructors

### new LegacyMessage()

> **new LegacyMessage**(`p`?): [`LegacyMessage`](LegacyMessage.md)

Defined in: [WAProto/index.d.ts:4041](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4041)

#### Parameters

##### p?

[`ILegacyMessage`](../interfaces/ILegacyMessage.md)

#### Returns

[`LegacyMessage`](LegacyMessage.md)

## Properties

### eventResponseMessage?

> `optional` **eventResponseMessage**: `null` \| [`IEventResponseMessage`](../namespaces/Message/interfaces/IEventResponseMessage.md)

Defined in: [WAProto/index.d.ts:4042](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4042)

#### Implementation of

[`ILegacyMessage`](../interfaces/ILegacyMessage.md).[`eventResponseMessage`](../interfaces/ILegacyMessage.md#eventresponsemessage)

***

### pollVote?

> `optional` **pollVote**: `null` \| [`IPollVoteMessage`](../namespaces/Message/interfaces/IPollVoteMessage.md)

Defined in: [WAProto/index.d.ts:4043](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4043)

#### Implementation of

[`ILegacyMessage`](../interfaces/ILegacyMessage.md).[`pollVote`](../interfaces/ILegacyMessage.md#pollvote)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4049](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4049)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LegacyMessage`](LegacyMessage.md)

Defined in: [WAProto/index.d.ts:4044](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4044)

#### Parameters

##### properties?

[`ILegacyMessage`](../interfaces/ILegacyMessage.md)

#### Returns

[`LegacyMessage`](LegacyMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LegacyMessage`](LegacyMessage.md)

Defined in: [WAProto/index.d.ts:4046](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4046)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LegacyMessage`](LegacyMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4045](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4045)

#### Parameters

##### m

[`ILegacyMessage`](../interfaces/ILegacyMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LegacyMessage`](LegacyMessage.md)

Defined in: [WAProto/index.d.ts:4047](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4047)

#### Parameters

##### d

#### Returns

[`LegacyMessage`](LegacyMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4050](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4050)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4048](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4048)

#### Parameters

##### m

[`LegacyMessage`](LegacyMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
