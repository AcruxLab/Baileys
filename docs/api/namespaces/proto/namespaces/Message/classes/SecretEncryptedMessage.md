# Class: SecretEncryptedMessage

Defined in: [WAProto/index.d.ts:7592](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7592)

## Implements

- [`ISecretEncryptedMessage`](../interfaces/ISecretEncryptedMessage.md)

## Constructors

### new SecretEncryptedMessage()

> **new SecretEncryptedMessage**(`p`?): [`SecretEncryptedMessage`](SecretEncryptedMessage.md)

Defined in: [WAProto/index.d.ts:7593](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7593)

#### Parameters

##### p?

[`ISecretEncryptedMessage`](../interfaces/ISecretEncryptedMessage.md)

#### Returns

[`SecretEncryptedMessage`](SecretEncryptedMessage.md)

## Properties

### encIv?

> `optional` **encIv**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:7596](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7596)

#### Implementation of

[`ISecretEncryptedMessage`](../interfaces/ISecretEncryptedMessage.md).[`encIv`](../interfaces/ISecretEncryptedMessage.md#enciv)

***

### encPayload?

> `optional` **encPayload**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:7595](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7595)

#### Implementation of

[`ISecretEncryptedMessage`](../interfaces/ISecretEncryptedMessage.md).[`encPayload`](../interfaces/ISecretEncryptedMessage.md#encpayload)

***

### secretEncType?

> `optional` **secretEncType**: `null` \| [`SecretEncType`](../namespaces/SecretEncryptedMessage/enumerations/SecretEncType.md)

Defined in: [WAProto/index.d.ts:7597](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7597)

#### Implementation of

[`ISecretEncryptedMessage`](../interfaces/ISecretEncryptedMessage.md).[`secretEncType`](../interfaces/ISecretEncryptedMessage.md#secretenctype)

***

### targetMessageKey?

> `optional` **targetMessageKey**: `null` \| [`IMessageKey`](../../../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:7594](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7594)

#### Implementation of

[`ISecretEncryptedMessage`](../interfaces/ISecretEncryptedMessage.md).[`targetMessageKey`](../interfaces/ISecretEncryptedMessage.md#targetmessagekey)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:7603](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7603)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`SecretEncryptedMessage`](SecretEncryptedMessage.md)

Defined in: [WAProto/index.d.ts:7598](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7598)

#### Parameters

##### properties?

[`ISecretEncryptedMessage`](../interfaces/ISecretEncryptedMessage.md)

#### Returns

[`SecretEncryptedMessage`](SecretEncryptedMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`SecretEncryptedMessage`](SecretEncryptedMessage.md)

Defined in: [WAProto/index.d.ts:7600](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7600)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`SecretEncryptedMessage`](SecretEncryptedMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:7599](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7599)

#### Parameters

##### m

[`ISecretEncryptedMessage`](../interfaces/ISecretEncryptedMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`SecretEncryptedMessage`](SecretEncryptedMessage.md)

Defined in: [WAProto/index.d.ts:7601](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7601)

#### Parameters

##### d

#### Returns

[`SecretEncryptedMessage`](SecretEncryptedMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:7604](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7604)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:7602](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7602)

#### Parameters

##### m

[`SecretEncryptedMessage`](SecretEncryptedMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
