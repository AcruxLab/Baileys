# Class: PinInChatMessage

Defined in: [WAProto/index.d.ts:7040](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7040)

## Implements

- [`IPinInChatMessage`](../interfaces/IPinInChatMessage.md)

## Constructors

### new PinInChatMessage()

> **new PinInChatMessage**(`p`?): [`PinInChatMessage`](PinInChatMessage.md)

Defined in: [WAProto/index.d.ts:7041](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7041)

#### Parameters

##### p?

[`IPinInChatMessage`](../interfaces/IPinInChatMessage.md)

#### Returns

[`PinInChatMessage`](PinInChatMessage.md)

## Properties

### key?

> `optional` **key**: `null` \| [`IMessageKey`](../../../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:7042](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7042)

#### Implementation of

[`IPinInChatMessage`](../interfaces/IPinInChatMessage.md).[`key`](../interfaces/IPinInChatMessage.md#key)

***

### senderTimestampMs?

> `optional` **senderTimestampMs**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:7044](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7044)

#### Implementation of

[`IPinInChatMessage`](../interfaces/IPinInChatMessage.md).[`senderTimestampMs`](../interfaces/IPinInChatMessage.md#sendertimestampms)

***

### type?

> `optional` **type**: `null` \| [`Type`](../namespaces/PinInChatMessage/enumerations/Type.md)

Defined in: [WAProto/index.d.ts:7043](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7043)

#### Implementation of

[`IPinInChatMessage`](../interfaces/IPinInChatMessage.md).[`type`](../interfaces/IPinInChatMessage.md#type)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:7050](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7050)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PinInChatMessage`](PinInChatMessage.md)

Defined in: [WAProto/index.d.ts:7045](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7045)

#### Parameters

##### properties?

[`IPinInChatMessage`](../interfaces/IPinInChatMessage.md)

#### Returns

[`PinInChatMessage`](PinInChatMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PinInChatMessage`](PinInChatMessage.md)

Defined in: [WAProto/index.d.ts:7047](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7047)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PinInChatMessage`](PinInChatMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:7046](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7046)

#### Parameters

##### m

[`IPinInChatMessage`](../interfaces/IPinInChatMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PinInChatMessage`](PinInChatMessage.md)

Defined in: [WAProto/index.d.ts:7048](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7048)

#### Parameters

##### d

#### Returns

[`PinInChatMessage`](PinInChatMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:7051](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7051)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:7049](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7049)

#### Parameters

##### m

[`PinInChatMessage`](PinInChatMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
