# Class: PrimaryEphemeralIdentity

Defined in: [WAProto/index.d.ts:9065](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9065)

## Implements

- [`IPrimaryEphemeralIdentity`](../interfaces/IPrimaryEphemeralIdentity.md)

## Constructors

### new PrimaryEphemeralIdentity()

> **new PrimaryEphemeralIdentity**(`p`?): [`PrimaryEphemeralIdentity`](PrimaryEphemeralIdentity.md)

Defined in: [WAProto/index.d.ts:9066](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9066)

#### Parameters

##### p?

[`IPrimaryEphemeralIdentity`](../interfaces/IPrimaryEphemeralIdentity.md)

#### Returns

[`PrimaryEphemeralIdentity`](PrimaryEphemeralIdentity.md)

## Properties

### nonce?

> `optional` **nonce**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:9068](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9068)

#### Implementation of

[`IPrimaryEphemeralIdentity`](../interfaces/IPrimaryEphemeralIdentity.md).[`nonce`](../interfaces/IPrimaryEphemeralIdentity.md#nonce)

***

### publicKey?

> `optional` **publicKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:9067](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9067)

#### Implementation of

[`IPrimaryEphemeralIdentity`](../interfaces/IPrimaryEphemeralIdentity.md).[`publicKey`](../interfaces/IPrimaryEphemeralIdentity.md#publickey)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:9074](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9074)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PrimaryEphemeralIdentity`](PrimaryEphemeralIdentity.md)

Defined in: [WAProto/index.d.ts:9069](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9069)

#### Parameters

##### properties?

[`IPrimaryEphemeralIdentity`](../interfaces/IPrimaryEphemeralIdentity.md)

#### Returns

[`PrimaryEphemeralIdentity`](PrimaryEphemeralIdentity.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PrimaryEphemeralIdentity`](PrimaryEphemeralIdentity.md)

Defined in: [WAProto/index.d.ts:9071](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9071)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PrimaryEphemeralIdentity`](PrimaryEphemeralIdentity.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:9070](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9070)

#### Parameters

##### m

[`IPrimaryEphemeralIdentity`](../interfaces/IPrimaryEphemeralIdentity.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PrimaryEphemeralIdentity`](PrimaryEphemeralIdentity.md)

Defined in: [WAProto/index.d.ts:9072](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9072)

#### Parameters

##### d

#### Returns

[`PrimaryEphemeralIdentity`](PrimaryEphemeralIdentity.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:9075](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9075)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:9073](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9073)

#### Parameters

##### m

[`PrimaryEphemeralIdentity`](PrimaryEphemeralIdentity.md)

##### o?

`IConversionOptions`

#### Returns

`object`
