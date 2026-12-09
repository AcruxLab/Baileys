# Class: EmbeddedMessage

Defined in: [WAProto/index.d.ts:3303](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3303)

## Implements

- [`IEmbeddedMessage`](../interfaces/IEmbeddedMessage.md)

## Constructors

### new EmbeddedMessage()

> **new EmbeddedMessage**(`p`?): [`EmbeddedMessage`](EmbeddedMessage.md)

Defined in: [WAProto/index.d.ts:3304](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3304)

#### Parameters

##### p?

[`IEmbeddedMessage`](../interfaces/IEmbeddedMessage.md)

#### Returns

[`EmbeddedMessage`](EmbeddedMessage.md)

## Properties

### message?

> `optional` **message**: `null` \| [`IMessage`](../interfaces/IMessage.md)

Defined in: [WAProto/index.d.ts:3306](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3306)

#### Implementation of

[`IEmbeddedMessage`](../interfaces/IEmbeddedMessage.md).[`message`](../interfaces/IEmbeddedMessage.md#message)

***

### stanzaId?

> `optional` **stanzaId**: `null` \| `string`

Defined in: [WAProto/index.d.ts:3305](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3305)

#### Implementation of

[`IEmbeddedMessage`](../interfaces/IEmbeddedMessage.md).[`stanzaId`](../interfaces/IEmbeddedMessage.md#stanzaid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3312](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3312)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`EmbeddedMessage`](EmbeddedMessage.md)

Defined in: [WAProto/index.d.ts:3307](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3307)

#### Parameters

##### properties?

[`IEmbeddedMessage`](../interfaces/IEmbeddedMessage.md)

#### Returns

[`EmbeddedMessage`](EmbeddedMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`EmbeddedMessage`](EmbeddedMessage.md)

Defined in: [WAProto/index.d.ts:3309](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3309)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`EmbeddedMessage`](EmbeddedMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3308](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3308)

#### Parameters

##### m

[`IEmbeddedMessage`](../interfaces/IEmbeddedMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`EmbeddedMessage`](EmbeddedMessage.md)

Defined in: [WAProto/index.d.ts:3310](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3310)

#### Parameters

##### d

#### Returns

[`EmbeddedMessage`](EmbeddedMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3313](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3313)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3311](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3311)

#### Parameters

##### m

[`EmbeddedMessage`](EmbeddedMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
