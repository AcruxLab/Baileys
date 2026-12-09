# Class: SenderKeyStateStructure

Defined in: [WAProto/index.d.ts:9323](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9323)

## Implements

- [`ISenderKeyStateStructure`](../interfaces/ISenderKeyStateStructure.md)

## Constructors

### new SenderKeyStateStructure()

> **new SenderKeyStateStructure**(`p`?): [`SenderKeyStateStructure`](SenderKeyStateStructure.md)

Defined in: [WAProto/index.d.ts:9324](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9324)

#### Parameters

##### p?

[`ISenderKeyStateStructure`](../interfaces/ISenderKeyStateStructure.md)

#### Returns

[`SenderKeyStateStructure`](SenderKeyStateStructure.md)

## Properties

### senderChainKey?

> `optional` **senderChainKey**: `null` \| [`ISenderChainKey`](../namespaces/SenderKeyStateStructure/interfaces/ISenderChainKey.md)

Defined in: [WAProto/index.d.ts:9326](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9326)

#### Implementation of

[`ISenderKeyStateStructure`](../interfaces/ISenderKeyStateStructure.md).[`senderChainKey`](../interfaces/ISenderKeyStateStructure.md#senderchainkey)

***

### senderKeyId?

> `optional` **senderKeyId**: `null` \| `number`

Defined in: [WAProto/index.d.ts:9325](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9325)

#### Implementation of

[`ISenderKeyStateStructure`](../interfaces/ISenderKeyStateStructure.md).[`senderKeyId`](../interfaces/ISenderKeyStateStructure.md#senderkeyid)

***

### senderMessageKeys

> **senderMessageKeys**: [`ISenderMessageKey`](../namespaces/SenderKeyStateStructure/interfaces/ISenderMessageKey.md)[]

Defined in: [WAProto/index.d.ts:9328](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9328)

#### Implementation of

[`ISenderKeyStateStructure`](../interfaces/ISenderKeyStateStructure.md).[`senderMessageKeys`](../interfaces/ISenderKeyStateStructure.md#sendermessagekeys)

***

### senderSigningKey?

> `optional` **senderSigningKey**: `null` \| [`ISenderSigningKey`](../namespaces/SenderKeyStateStructure/interfaces/ISenderSigningKey.md)

Defined in: [WAProto/index.d.ts:9327](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9327)

#### Implementation of

[`ISenderKeyStateStructure`](../interfaces/ISenderKeyStateStructure.md).[`senderSigningKey`](../interfaces/ISenderKeyStateStructure.md#sendersigningkey)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:9334](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9334)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`SenderKeyStateStructure`](SenderKeyStateStructure.md)

Defined in: [WAProto/index.d.ts:9329](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9329)

#### Parameters

##### properties?

[`ISenderKeyStateStructure`](../interfaces/ISenderKeyStateStructure.md)

#### Returns

[`SenderKeyStateStructure`](SenderKeyStateStructure.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`SenderKeyStateStructure`](SenderKeyStateStructure.md)

Defined in: [WAProto/index.d.ts:9331](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9331)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`SenderKeyStateStructure`](SenderKeyStateStructure.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:9330](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9330)

#### Parameters

##### m

[`ISenderKeyStateStructure`](../interfaces/ISenderKeyStateStructure.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`SenderKeyStateStructure`](SenderKeyStateStructure.md)

Defined in: [WAProto/index.d.ts:9332](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9332)

#### Parameters

##### d

#### Returns

[`SenderKeyStateStructure`](SenderKeyStateStructure.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:9335](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9335)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:9333](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9333)

#### Parameters

##### m

[`SenderKeyStateStructure`](SenderKeyStateStructure.md)

##### o?

`IConversionOptions`

#### Returns

`object`
