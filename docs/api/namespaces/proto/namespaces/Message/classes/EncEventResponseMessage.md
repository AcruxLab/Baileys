# Class: EncEventResponseMessage

Defined in: [WAProto/index.d.ts:5186](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5186)

## Implements

- [`IEncEventResponseMessage`](../interfaces/IEncEventResponseMessage.md)

## Constructors

### new EncEventResponseMessage()

> **new EncEventResponseMessage**(`p`?): [`EncEventResponseMessage`](EncEventResponseMessage.md)

Defined in: [WAProto/index.d.ts:5187](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5187)

#### Parameters

##### p?

[`IEncEventResponseMessage`](../interfaces/IEncEventResponseMessage.md)

#### Returns

[`EncEventResponseMessage`](EncEventResponseMessage.md)

## Properties

### encIv?

> `optional` **encIv**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:5190](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5190)

#### Implementation of

[`IEncEventResponseMessage`](../interfaces/IEncEventResponseMessage.md).[`encIv`](../interfaces/IEncEventResponseMessage.md#enciv)

***

### encPayload?

> `optional` **encPayload**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:5189](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5189)

#### Implementation of

[`IEncEventResponseMessage`](../interfaces/IEncEventResponseMessage.md).[`encPayload`](../interfaces/IEncEventResponseMessage.md#encpayload)

***

### eventCreationMessageKey?

> `optional` **eventCreationMessageKey**: `null` \| [`IMessageKey`](../../../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:5188](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5188)

#### Implementation of

[`IEncEventResponseMessage`](../interfaces/IEncEventResponseMessage.md).[`eventCreationMessageKey`](../interfaces/IEncEventResponseMessage.md#eventcreationmessagekey)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:5196](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5196)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`EncEventResponseMessage`](EncEventResponseMessage.md)

Defined in: [WAProto/index.d.ts:5191](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5191)

#### Parameters

##### properties?

[`IEncEventResponseMessage`](../interfaces/IEncEventResponseMessage.md)

#### Returns

[`EncEventResponseMessage`](EncEventResponseMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`EncEventResponseMessage`](EncEventResponseMessage.md)

Defined in: [WAProto/index.d.ts:5193](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5193)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`EncEventResponseMessage`](EncEventResponseMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:5192](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5192)

#### Parameters

##### m

[`IEncEventResponseMessage`](../interfaces/IEncEventResponseMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`EncEventResponseMessage`](EncEventResponseMessage.md)

Defined in: [WAProto/index.d.ts:5194](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5194)

#### Parameters

##### d

#### Returns

[`EncEventResponseMessage`](EncEventResponseMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:5197](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5197)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:5195](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5195)

#### Parameters

##### m

[`EncEventResponseMessage`](EncEventResponseMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
