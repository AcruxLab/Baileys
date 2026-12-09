# Class: CustomPaymentMethodMetadata

Defined in: [WAProto/index.d.ts:10040](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10040)

## Implements

- [`ICustomPaymentMethodMetadata`](../interfaces/ICustomPaymentMethodMetadata.md)

## Constructors

### new CustomPaymentMethodMetadata()

> **new CustomPaymentMethodMetadata**(`p`?): [`CustomPaymentMethodMetadata`](CustomPaymentMethodMetadata.md)

Defined in: [WAProto/index.d.ts:10041](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10041)

#### Parameters

##### p?

[`ICustomPaymentMethodMetadata`](../interfaces/ICustomPaymentMethodMetadata.md)

#### Returns

[`CustomPaymentMethodMetadata`](CustomPaymentMethodMetadata.md)

## Properties

### key

> **key**: `string`

Defined in: [WAProto/index.d.ts:10042](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10042)

#### Implementation of

[`ICustomPaymentMethodMetadata`](../interfaces/ICustomPaymentMethodMetadata.md).[`key`](../interfaces/ICustomPaymentMethodMetadata.md#key)

***

### value

> **value**: `string`

Defined in: [WAProto/index.d.ts:10043](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10043)

#### Implementation of

[`ICustomPaymentMethodMetadata`](../interfaces/ICustomPaymentMethodMetadata.md).[`value`](../interfaces/ICustomPaymentMethodMetadata.md#value)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10049](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10049)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`CustomPaymentMethodMetadata`](CustomPaymentMethodMetadata.md)

Defined in: [WAProto/index.d.ts:10044](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10044)

#### Parameters

##### properties?

[`ICustomPaymentMethodMetadata`](../interfaces/ICustomPaymentMethodMetadata.md)

#### Returns

[`CustomPaymentMethodMetadata`](CustomPaymentMethodMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`CustomPaymentMethodMetadata`](CustomPaymentMethodMetadata.md)

Defined in: [WAProto/index.d.ts:10046](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10046)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`CustomPaymentMethodMetadata`](CustomPaymentMethodMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10045](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10045)

#### Parameters

##### m

[`ICustomPaymentMethodMetadata`](../interfaces/ICustomPaymentMethodMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`CustomPaymentMethodMetadata`](CustomPaymentMethodMetadata.md)

Defined in: [WAProto/index.d.ts:10047](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10047)

#### Parameters

##### d

#### Returns

[`CustomPaymentMethodMetadata`](CustomPaymentMethodMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10050](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10050)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10048](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10048)

#### Parameters

##### m

[`CustomPaymentMethodMetadata`](CustomPaymentMethodMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
