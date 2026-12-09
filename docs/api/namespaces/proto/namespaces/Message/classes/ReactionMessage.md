# Class: ReactionMessage

Defined in: [WAProto/index.d.ts:7447](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7447)

## Implements

- [`IReactionMessage`](../interfaces/IReactionMessage.md)

## Constructors

### new ReactionMessage()

> **new ReactionMessage**(`p`?): [`ReactionMessage`](ReactionMessage.md)

Defined in: [WAProto/index.d.ts:7448](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7448)

#### Parameters

##### p?

[`IReactionMessage`](../interfaces/IReactionMessage.md)

#### Returns

[`ReactionMessage`](ReactionMessage.md)

## Properties

### groupingKey?

> `optional` **groupingKey**: `null` \| `string`

Defined in: [WAProto/index.d.ts:7451](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7451)

#### Implementation of

[`IReactionMessage`](../interfaces/IReactionMessage.md).[`groupingKey`](../interfaces/IReactionMessage.md#groupingkey)

***

### key?

> `optional` **key**: `null` \| [`IMessageKey`](../../../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:7449](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7449)

#### Implementation of

[`IReactionMessage`](../interfaces/IReactionMessage.md).[`key`](../interfaces/IReactionMessage.md#key)

***

### senderTimestampMs?

> `optional` **senderTimestampMs**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:7452](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7452)

#### Implementation of

[`IReactionMessage`](../interfaces/IReactionMessage.md).[`senderTimestampMs`](../interfaces/IReactionMessage.md#sendertimestampms)

***

### text?

> `optional` **text**: `null` \| `string`

Defined in: [WAProto/index.d.ts:7450](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7450)

#### Implementation of

[`IReactionMessage`](../interfaces/IReactionMessage.md).[`text`](../interfaces/IReactionMessage.md#text)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:7458](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7458)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`ReactionMessage`](ReactionMessage.md)

Defined in: [WAProto/index.d.ts:7453](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7453)

#### Parameters

##### properties?

[`IReactionMessage`](../interfaces/IReactionMessage.md)

#### Returns

[`ReactionMessage`](ReactionMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`ReactionMessage`](ReactionMessage.md)

Defined in: [WAProto/index.d.ts:7455](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7455)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`ReactionMessage`](ReactionMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:7454](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7454)

#### Parameters

##### m

[`IReactionMessage`](../interfaces/IReactionMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`ReactionMessage`](ReactionMessage.md)

Defined in: [WAProto/index.d.ts:7456](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7456)

#### Parameters

##### d

#### Returns

[`ReactionMessage`](ReactionMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:7459](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7459)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:7457](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7457)

#### Parameters

##### m

[`ReactionMessage`](ReactionMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
