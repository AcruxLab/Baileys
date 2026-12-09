# Class: PaymentLinkHeader

Defined in: [WAProto/index.d.ts:6647](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6647)

## Implements

- [`IPaymentLinkHeader`](../interfaces/IPaymentLinkHeader.md)

## Constructors

### new PaymentLinkHeader()

> **new PaymentLinkHeader**(`p`?): [`PaymentLinkHeader`](PaymentLinkHeader.md)

Defined in: [WAProto/index.d.ts:6648](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6648)

#### Parameters

##### p?

[`IPaymentLinkHeader`](../interfaces/IPaymentLinkHeader.md)

#### Returns

[`PaymentLinkHeader`](PaymentLinkHeader.md)

## Properties

### headerType?

> `optional` **headerType**: `null` \| [`PaymentLinkHeaderType`](../namespaces/PaymentLinkHeader/enumerations/PaymentLinkHeaderType.md)

Defined in: [WAProto/index.d.ts:6649](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6649)

#### Implementation of

[`IPaymentLinkHeader`](../interfaces/IPaymentLinkHeader.md).[`headerType`](../interfaces/IPaymentLinkHeader.md#headertype)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6655](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6655)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PaymentLinkHeader`](PaymentLinkHeader.md)

Defined in: [WAProto/index.d.ts:6650](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6650)

#### Parameters

##### properties?

[`IPaymentLinkHeader`](../interfaces/IPaymentLinkHeader.md)

#### Returns

[`PaymentLinkHeader`](PaymentLinkHeader.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PaymentLinkHeader`](PaymentLinkHeader.md)

Defined in: [WAProto/index.d.ts:6652](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6652)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PaymentLinkHeader`](PaymentLinkHeader.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6651](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6651)

#### Parameters

##### m

[`IPaymentLinkHeader`](../interfaces/IPaymentLinkHeader.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PaymentLinkHeader`](PaymentLinkHeader.md)

Defined in: [WAProto/index.d.ts:6653](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6653)

#### Parameters

##### d

#### Returns

[`PaymentLinkHeader`](PaymentLinkHeader.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6656](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6656)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6654](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6654)

#### Parameters

##### m

[`PaymentLinkHeader`](PaymentLinkHeader.md)

##### o?

`IConversionOptions`

#### Returns

`object`
