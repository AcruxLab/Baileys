# Class: PaymentTosAction

Defined in: [WAProto/index.d.ts:10532](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10532)

## Implements

- [`IPaymentTosAction`](../interfaces/IPaymentTosAction.md)

## Constructors

### new PaymentTosAction()

> **new PaymentTosAction**(`p`?): [`PaymentTosAction`](PaymentTosAction.md)

Defined in: [WAProto/index.d.ts:10533](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10533)

#### Parameters

##### p?

[`IPaymentTosAction`](../interfaces/IPaymentTosAction.md)

#### Returns

[`PaymentTosAction`](PaymentTosAction.md)

## Properties

### accepted

> **accepted**: `boolean`

Defined in: [WAProto/index.d.ts:10535](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10535)

#### Implementation of

[`IPaymentTosAction`](../interfaces/IPaymentTosAction.md).[`accepted`](../interfaces/IPaymentTosAction.md#accepted)

***

### paymentNotice

> **paymentNotice**: [`BR_PAY_PRIVACY_POLICY`](../namespaces/PaymentTosAction/enumerations/PaymentNotice.md#br_pay_privacy_policy)

Defined in: [WAProto/index.d.ts:10534](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10534)

#### Implementation of

[`IPaymentTosAction`](../interfaces/IPaymentTosAction.md).[`paymentNotice`](../interfaces/IPaymentTosAction.md#paymentnotice)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10541](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10541)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PaymentTosAction`](PaymentTosAction.md)

Defined in: [WAProto/index.d.ts:10536](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10536)

#### Parameters

##### properties?

[`IPaymentTosAction`](../interfaces/IPaymentTosAction.md)

#### Returns

[`PaymentTosAction`](PaymentTosAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PaymentTosAction`](PaymentTosAction.md)

Defined in: [WAProto/index.d.ts:10538](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10538)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PaymentTosAction`](PaymentTosAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10537](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10537)

#### Parameters

##### m

[`IPaymentTosAction`](../interfaces/IPaymentTosAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PaymentTosAction`](PaymentTosAction.md)

Defined in: [WAProto/index.d.ts:10539](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10539)

#### Parameters

##### d

#### Returns

[`PaymentTosAction`](PaymentTosAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10542](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10542)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10540](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10540)

#### Parameters

##### m

[`PaymentTosAction`](PaymentTosAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
