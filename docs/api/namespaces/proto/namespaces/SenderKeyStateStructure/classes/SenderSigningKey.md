# Class: SenderSigningKey

Defined in: [WAProto/index.d.ts:9381](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9381)

## Implements

- [`ISenderSigningKey`](../interfaces/ISenderSigningKey.md)

## Constructors

### new SenderSigningKey()

> **new SenderSigningKey**(`p`?): [`SenderSigningKey`](SenderSigningKey.md)

Defined in: [WAProto/index.d.ts:9382](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9382)

#### Parameters

##### p?

[`ISenderSigningKey`](../interfaces/ISenderSigningKey.md)

#### Returns

[`SenderSigningKey`](SenderSigningKey.md)

## Properties

### private?

> `optional` **private**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:9384](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9384)

#### Implementation of

[`ISenderSigningKey`](../interfaces/ISenderSigningKey.md).[`private`](../interfaces/ISenderSigningKey.md#private)

***

### public?

> `optional` **public**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:9383](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9383)

#### Implementation of

[`ISenderSigningKey`](../interfaces/ISenderSigningKey.md).[`public`](../interfaces/ISenderSigningKey.md#public)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:9390](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9390)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`SenderSigningKey`](SenderSigningKey.md)

Defined in: [WAProto/index.d.ts:9385](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9385)

#### Parameters

##### properties?

[`ISenderSigningKey`](../interfaces/ISenderSigningKey.md)

#### Returns

[`SenderSigningKey`](SenderSigningKey.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`SenderSigningKey`](SenderSigningKey.md)

Defined in: [WAProto/index.d.ts:9387](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9387)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`SenderSigningKey`](SenderSigningKey.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:9386](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9386)

#### Parameters

##### m

[`ISenderSigningKey`](../interfaces/ISenderSigningKey.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`SenderSigningKey`](SenderSigningKey.md)

Defined in: [WAProto/index.d.ts:9388](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9388)

#### Parameters

##### d

#### Returns

[`SenderSigningKey`](SenderSigningKey.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:9391](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9391)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:9389](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9389)

#### Parameters

##### m

[`SenderSigningKey`](SenderSigningKey.md)

##### o?

`IConversionOptions`

#### Returns

`object`
