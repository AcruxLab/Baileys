# Class: EncryptedPairingRequest

Defined in: [WAProto/index.d.ts:3357](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3357)

## Implements

- [`IEncryptedPairingRequest`](../interfaces/IEncryptedPairingRequest.md)

## Constructors

### new EncryptedPairingRequest()

> **new EncryptedPairingRequest**(`p`?): [`EncryptedPairingRequest`](EncryptedPairingRequest.md)

Defined in: [WAProto/index.d.ts:3358](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3358)

#### Parameters

##### p?

[`IEncryptedPairingRequest`](../interfaces/IEncryptedPairingRequest.md)

#### Returns

[`EncryptedPairingRequest`](EncryptedPairingRequest.md)

## Properties

### encryptedPayload?

> `optional` **encryptedPayload**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:3359](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3359)

#### Implementation of

[`IEncryptedPairingRequest`](../interfaces/IEncryptedPairingRequest.md).[`encryptedPayload`](../interfaces/IEncryptedPairingRequest.md#encryptedpayload)

***

### iv?

> `optional` **iv**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:3360](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3360)

#### Implementation of

[`IEncryptedPairingRequest`](../interfaces/IEncryptedPairingRequest.md).[`iv`](../interfaces/IEncryptedPairingRequest.md#iv)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3366](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3366)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`EncryptedPairingRequest`](EncryptedPairingRequest.md)

Defined in: [WAProto/index.d.ts:3361](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3361)

#### Parameters

##### properties?

[`IEncryptedPairingRequest`](../interfaces/IEncryptedPairingRequest.md)

#### Returns

[`EncryptedPairingRequest`](EncryptedPairingRequest.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`EncryptedPairingRequest`](EncryptedPairingRequest.md)

Defined in: [WAProto/index.d.ts:3363](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3363)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`EncryptedPairingRequest`](EncryptedPairingRequest.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3362](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3362)

#### Parameters

##### m

[`IEncryptedPairingRequest`](../interfaces/IEncryptedPairingRequest.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`EncryptedPairingRequest`](EncryptedPairingRequest.md)

Defined in: [WAProto/index.d.ts:3364](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3364)

#### Parameters

##### d

#### Returns

[`EncryptedPairingRequest`](EncryptedPairingRequest.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3367](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3367)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3365](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3365)

#### Parameters

##### m

[`EncryptedPairingRequest`](EncryptedPairingRequest.md)

##### o?

`IConversionOptions`

#### Returns

`object`
