# Class: Product

Defined in: [WAProto/index.d.ts:6173](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6173)

## Implements

- [`IProduct`](../interfaces/IProduct.md)

## Constructors

### new Product()

> **new Product**(`p`?): [`Product`](Product.md)

Defined in: [WAProto/index.d.ts:6174](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6174)

#### Parameters

##### p?

[`IProduct`](../interfaces/IProduct.md)

#### Returns

[`Product`](Product.md)

## Properties

### productId?

> `optional` **productId**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6175](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6175)

#### Implementation of

[`IProduct`](../interfaces/IProduct.md).[`productId`](../interfaces/IProduct.md#productid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6181](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6181)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Product`](Product.md)

Defined in: [WAProto/index.d.ts:6176](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6176)

#### Parameters

##### properties?

[`IProduct`](../interfaces/IProduct.md)

#### Returns

[`Product`](Product.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Product`](Product.md)

Defined in: [WAProto/index.d.ts:6178](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6178)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Product`](Product.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6177](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6177)

#### Parameters

##### m

[`IProduct`](../interfaces/IProduct.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Product`](Product.md)

Defined in: [WAProto/index.d.ts:6179](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6179)

#### Parameters

##### d

#### Returns

[`Product`](Product.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6182](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6182)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6180](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6180)

#### Parameters

##### m

[`Product`](Product.md)

##### o?

`IConversionOptions`

#### Returns

`object`
