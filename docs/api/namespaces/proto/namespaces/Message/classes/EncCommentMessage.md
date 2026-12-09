# Class: EncCommentMessage

Defined in: [WAProto/index.d.ts:5166](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5166)

## Implements

- [`IEncCommentMessage`](../interfaces/IEncCommentMessage.md)

## Constructors

### new EncCommentMessage()

> **new EncCommentMessage**(`p`?): [`EncCommentMessage`](EncCommentMessage.md)

Defined in: [WAProto/index.d.ts:5167](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5167)

#### Parameters

##### p?

[`IEncCommentMessage`](../interfaces/IEncCommentMessage.md)

#### Returns

[`EncCommentMessage`](EncCommentMessage.md)

## Properties

### encIv?

> `optional` **encIv**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:5170](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5170)

#### Implementation of

[`IEncCommentMessage`](../interfaces/IEncCommentMessage.md).[`encIv`](../interfaces/IEncCommentMessage.md#enciv)

***

### encPayload?

> `optional` **encPayload**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:5169](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5169)

#### Implementation of

[`IEncCommentMessage`](../interfaces/IEncCommentMessage.md).[`encPayload`](../interfaces/IEncCommentMessage.md#encpayload)

***

### targetMessageKey?

> `optional` **targetMessageKey**: `null` \| [`IMessageKey`](../../../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:5168](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5168)

#### Implementation of

[`IEncCommentMessage`](../interfaces/IEncCommentMessage.md).[`targetMessageKey`](../interfaces/IEncCommentMessage.md#targetmessagekey)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:5176](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5176)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`EncCommentMessage`](EncCommentMessage.md)

Defined in: [WAProto/index.d.ts:5171](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5171)

#### Parameters

##### properties?

[`IEncCommentMessage`](../interfaces/IEncCommentMessage.md)

#### Returns

[`EncCommentMessage`](EncCommentMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`EncCommentMessage`](EncCommentMessage.md)

Defined in: [WAProto/index.d.ts:5173](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5173)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`EncCommentMessage`](EncCommentMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:5172](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5172)

#### Parameters

##### m

[`IEncCommentMessage`](../interfaces/IEncCommentMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`EncCommentMessage`](EncCommentMessage.md)

Defined in: [WAProto/index.d.ts:5174](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5174)

#### Parameters

##### d

#### Returns

[`EncCommentMessage`](EncCommentMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:5177](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5177)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:5175](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5175)

#### Parameters

##### m

[`EncCommentMessage`](EncCommentMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
