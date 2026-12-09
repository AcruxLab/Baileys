# Class: KeyExchangeMessage

Defined in: [WAProto/index.d.ts:3949](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3949)

## Implements

- [`IKeyExchangeMessage`](../interfaces/IKeyExchangeMessage.md)

## Constructors

### new KeyExchangeMessage()

> **new KeyExchangeMessage**(`p`?): [`KeyExchangeMessage`](KeyExchangeMessage.md)

Defined in: [WAProto/index.d.ts:3950](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3950)

#### Parameters

##### p?

[`IKeyExchangeMessage`](../interfaces/IKeyExchangeMessage.md)

#### Returns

[`KeyExchangeMessage`](KeyExchangeMessage.md)

## Properties

### baseKey?

> `optional` **baseKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:3952](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3952)

#### Implementation of

[`IKeyExchangeMessage`](../interfaces/IKeyExchangeMessage.md).[`baseKey`](../interfaces/IKeyExchangeMessage.md#basekey)

***

### baseKeySignature?

> `optional` **baseKeySignature**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:3955](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3955)

#### Implementation of

[`IKeyExchangeMessage`](../interfaces/IKeyExchangeMessage.md).[`baseKeySignature`](../interfaces/IKeyExchangeMessage.md#basekeysignature)

***

### id?

> `optional` **id**: `null` \| `number`

Defined in: [WAProto/index.d.ts:3951](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3951)

#### Implementation of

[`IKeyExchangeMessage`](../interfaces/IKeyExchangeMessage.md).[`id`](../interfaces/IKeyExchangeMessage.md#id)

***

### identityKey?

> `optional` **identityKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:3954](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3954)

#### Implementation of

[`IKeyExchangeMessage`](../interfaces/IKeyExchangeMessage.md).[`identityKey`](../interfaces/IKeyExchangeMessage.md#identitykey)

***

### ratchetKey?

> `optional` **ratchetKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:3953](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3953)

#### Implementation of

[`IKeyExchangeMessage`](../interfaces/IKeyExchangeMessage.md).[`ratchetKey`](../interfaces/IKeyExchangeMessage.md#ratchetkey)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3961](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3961)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`KeyExchangeMessage`](KeyExchangeMessage.md)

Defined in: [WAProto/index.d.ts:3956](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3956)

#### Parameters

##### properties?

[`IKeyExchangeMessage`](../interfaces/IKeyExchangeMessage.md)

#### Returns

[`KeyExchangeMessage`](KeyExchangeMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`KeyExchangeMessage`](KeyExchangeMessage.md)

Defined in: [WAProto/index.d.ts:3958](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3958)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`KeyExchangeMessage`](KeyExchangeMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3957](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3957)

#### Parameters

##### m

[`IKeyExchangeMessage`](../interfaces/IKeyExchangeMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`KeyExchangeMessage`](KeyExchangeMessage.md)

Defined in: [WAProto/index.d.ts:3959](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3959)

#### Parameters

##### d

#### Returns

[`KeyExchangeMessage`](KeyExchangeMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3962](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3962)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3960](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3960)

#### Parameters

##### m

[`KeyExchangeMessage`](KeyExchangeMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
