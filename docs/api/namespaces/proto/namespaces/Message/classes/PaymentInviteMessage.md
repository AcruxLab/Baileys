# Class: PaymentInviteMessage

Defined in: [WAProto/index.d.ts:6584](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6584)

## Implements

- [`IPaymentInviteMessage`](../interfaces/IPaymentInviteMessage.md)

## Constructors

### new PaymentInviteMessage()

> **new PaymentInviteMessage**(`p`?): [`PaymentInviteMessage`](PaymentInviteMessage.md)

Defined in: [WAProto/index.d.ts:6585](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6585)

#### Parameters

##### p?

[`IPaymentInviteMessage`](../interfaces/IPaymentInviteMessage.md)

#### Returns

[`PaymentInviteMessage`](PaymentInviteMessage.md)

## Properties

### expiryTimestamp?

> `optional` **expiryTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:6587](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6587)

#### Implementation of

[`IPaymentInviteMessage`](../interfaces/IPaymentInviteMessage.md).[`expiryTimestamp`](../interfaces/IPaymentInviteMessage.md#expirytimestamp)

***

### serviceType?

> `optional` **serviceType**: `null` \| [`ServiceType`](../namespaces/PaymentInviteMessage/enumerations/ServiceType.md)

Defined in: [WAProto/index.d.ts:6586](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6586)

#### Implementation of

[`IPaymentInviteMessage`](../interfaces/IPaymentInviteMessage.md).[`serviceType`](../interfaces/IPaymentInviteMessage.md#servicetype)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6593](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6593)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PaymentInviteMessage`](PaymentInviteMessage.md)

Defined in: [WAProto/index.d.ts:6588](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6588)

#### Parameters

##### properties?

[`IPaymentInviteMessage`](../interfaces/IPaymentInviteMessage.md)

#### Returns

[`PaymentInviteMessage`](PaymentInviteMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PaymentInviteMessage`](PaymentInviteMessage.md)

Defined in: [WAProto/index.d.ts:6590](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6590)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PaymentInviteMessage`](PaymentInviteMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6589](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6589)

#### Parameters

##### m

[`IPaymentInviteMessage`](../interfaces/IPaymentInviteMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PaymentInviteMessage`](PaymentInviteMessage.md)

Defined in: [WAProto/index.d.ts:6591](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6591)

#### Parameters

##### d

#### Returns

[`PaymentInviteMessage`](PaymentInviteMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6594](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6594)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6592](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6592)

#### Parameters

##### m

[`PaymentInviteMessage`](PaymentInviteMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
