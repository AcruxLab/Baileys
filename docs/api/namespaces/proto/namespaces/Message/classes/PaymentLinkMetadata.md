# Class: PaymentLinkMetadata

Defined in: [WAProto/index.d.ts:6612](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6612)

## Implements

- [`IPaymentLinkMetadata`](../interfaces/IPaymentLinkMetadata.md)

## Constructors

### new PaymentLinkMetadata()

> **new PaymentLinkMetadata**(`p`?): [`PaymentLinkMetadata`](PaymentLinkMetadata.md)

Defined in: [WAProto/index.d.ts:6613](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6613)

#### Parameters

##### p?

[`IPaymentLinkMetadata`](../interfaces/IPaymentLinkMetadata.md)

#### Returns

[`PaymentLinkMetadata`](PaymentLinkMetadata.md)

## Properties

### button?

> `optional` **button**: `null` \| [`IPaymentLinkButton`](../namespaces/PaymentLinkMetadata/interfaces/IPaymentLinkButton.md)

Defined in: [WAProto/index.d.ts:6614](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6614)

#### Implementation of

[`IPaymentLinkMetadata`](../interfaces/IPaymentLinkMetadata.md).[`button`](../interfaces/IPaymentLinkMetadata.md#button)

***

### header?

> `optional` **header**: `null` \| [`IPaymentLinkHeader`](../namespaces/PaymentLinkMetadata/interfaces/IPaymentLinkHeader.md)

Defined in: [WAProto/index.d.ts:6615](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6615)

#### Implementation of

[`IPaymentLinkMetadata`](../interfaces/IPaymentLinkMetadata.md).[`header`](../interfaces/IPaymentLinkMetadata.md#header)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6621](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6621)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PaymentLinkMetadata`](PaymentLinkMetadata.md)

Defined in: [WAProto/index.d.ts:6616](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6616)

#### Parameters

##### properties?

[`IPaymentLinkMetadata`](../interfaces/IPaymentLinkMetadata.md)

#### Returns

[`PaymentLinkMetadata`](PaymentLinkMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PaymentLinkMetadata`](PaymentLinkMetadata.md)

Defined in: [WAProto/index.d.ts:6618](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6618)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PaymentLinkMetadata`](PaymentLinkMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6617](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6617)

#### Parameters

##### m

[`IPaymentLinkMetadata`](../interfaces/IPaymentLinkMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PaymentLinkMetadata`](PaymentLinkMetadata.md)

Defined in: [WAProto/index.d.ts:6619](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6619)

#### Parameters

##### d

#### Returns

[`PaymentLinkMetadata`](PaymentLinkMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6622](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6622)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6620](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6620)

#### Parameters

##### m

[`PaymentLinkMetadata`](PaymentLinkMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
