# Class: PairingRequest

Defined in: [WAProto/index.d.ts:8572](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8572)

## Implements

- [`IPairingRequest`](../interfaces/IPairingRequest.md)

## Constructors

### new PairingRequest()

> **new PairingRequest**(`p`?): [`PairingRequest`](PairingRequest.md)

Defined in: [WAProto/index.d.ts:8573](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8573)

#### Parameters

##### p?

[`IPairingRequest`](../interfaces/IPairingRequest.md)

#### Returns

[`PairingRequest`](PairingRequest.md)

## Properties

### advSecret?

> `optional` **advSecret**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:8576](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8576)

#### Implementation of

[`IPairingRequest`](../interfaces/IPairingRequest.md).[`advSecret`](../interfaces/IPairingRequest.md#advsecret)

***

### companionIdentityKey?

> `optional` **companionIdentityKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:8575](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8575)

#### Implementation of

[`IPairingRequest`](../interfaces/IPairingRequest.md).[`companionIdentityKey`](../interfaces/IPairingRequest.md#companionidentitykey)

***

### companionPublicKey?

> `optional` **companionPublicKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:8574](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8574)

#### Implementation of

[`IPairingRequest`](../interfaces/IPairingRequest.md).[`companionPublicKey`](../interfaces/IPairingRequest.md#companionpublickey)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:8582](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8582)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PairingRequest`](PairingRequest.md)

Defined in: [WAProto/index.d.ts:8577](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8577)

#### Parameters

##### properties?

[`IPairingRequest`](../interfaces/IPairingRequest.md)

#### Returns

[`PairingRequest`](PairingRequest.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PairingRequest`](PairingRequest.md)

Defined in: [WAProto/index.d.ts:8579](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8579)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PairingRequest`](PairingRequest.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:8578](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8578)

#### Parameters

##### m

[`IPairingRequest`](../interfaces/IPairingRequest.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PairingRequest`](PairingRequest.md)

Defined in: [WAProto/index.d.ts:8580](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8580)

#### Parameters

##### d

#### Returns

[`PairingRequest`](PairingRequest.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:8583](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8583)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:8581](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8581)

#### Parameters

##### m

[`PairingRequest`](PairingRequest.md)

##### o?

`IConversionOptions`

#### Returns

`object`
