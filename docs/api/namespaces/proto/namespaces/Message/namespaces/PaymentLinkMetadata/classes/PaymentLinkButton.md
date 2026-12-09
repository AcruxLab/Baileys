# Class: PaymentLinkButton

Defined in: [WAProto/index.d.ts:6631](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6631)

## Implements

- [`IPaymentLinkButton`](../interfaces/IPaymentLinkButton.md)

## Constructors

### new PaymentLinkButton()

> **new PaymentLinkButton**(`p`?): [`PaymentLinkButton`](PaymentLinkButton.md)

Defined in: [WAProto/index.d.ts:6632](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6632)

#### Parameters

##### p?

[`IPaymentLinkButton`](../interfaces/IPaymentLinkButton.md)

#### Returns

[`PaymentLinkButton`](PaymentLinkButton.md)

## Properties

### displayText?

> `optional` **displayText**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6633](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6633)

#### Implementation of

[`IPaymentLinkButton`](../interfaces/IPaymentLinkButton.md).[`displayText`](../interfaces/IPaymentLinkButton.md#displaytext)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6639](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6639)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PaymentLinkButton`](PaymentLinkButton.md)

Defined in: [WAProto/index.d.ts:6634](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6634)

#### Parameters

##### properties?

[`IPaymentLinkButton`](../interfaces/IPaymentLinkButton.md)

#### Returns

[`PaymentLinkButton`](PaymentLinkButton.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PaymentLinkButton`](PaymentLinkButton.md)

Defined in: [WAProto/index.d.ts:6636](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6636)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PaymentLinkButton`](PaymentLinkButton.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6635](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6635)

#### Parameters

##### m

[`IPaymentLinkButton`](../interfaces/IPaymentLinkButton.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PaymentLinkButton`](PaymentLinkButton.md)

Defined in: [WAProto/index.d.ts:6637](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6637)

#### Parameters

##### d

#### Returns

[`PaymentLinkButton`](PaymentLinkButton.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6640](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6640)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6638](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6638)

#### Parameters

##### m

[`PaymentLinkButton`](PaymentLinkButton.md)

##### o?

`IConversionOptions`

#### Returns

`object`
