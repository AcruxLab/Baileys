# Class: MerchantPaymentPartnerAction

Defined in: [WAProto/index.d.ts:10394](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10394)

## Implements

- [`IMerchantPaymentPartnerAction`](../interfaces/IMerchantPaymentPartnerAction.md)

## Constructors

### new MerchantPaymentPartnerAction()

> **new MerchantPaymentPartnerAction**(`p`?): [`MerchantPaymentPartnerAction`](MerchantPaymentPartnerAction.md)

Defined in: [WAProto/index.d.ts:10395](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10395)

#### Parameters

##### p?

[`IMerchantPaymentPartnerAction`](../interfaces/IMerchantPaymentPartnerAction.md)

#### Returns

[`MerchantPaymentPartnerAction`](MerchantPaymentPartnerAction.md)

## Properties

### country

> **country**: `string`

Defined in: [WAProto/index.d.ts:10397](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10397)

#### Implementation of

[`IMerchantPaymentPartnerAction`](../interfaces/IMerchantPaymentPartnerAction.md).[`country`](../interfaces/IMerchantPaymentPartnerAction.md#country)

***

### credentialId?

> `optional` **credentialId**: `null` \| `string`

Defined in: [WAProto/index.d.ts:10399](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10399)

#### Implementation of

[`IMerchantPaymentPartnerAction`](../interfaces/IMerchantPaymentPartnerAction.md).[`credentialId`](../interfaces/IMerchantPaymentPartnerAction.md#credentialid)

***

### gatewayName?

> `optional` **gatewayName**: `null` \| `string`

Defined in: [WAProto/index.d.ts:10398](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10398)

#### Implementation of

[`IMerchantPaymentPartnerAction`](../interfaces/IMerchantPaymentPartnerAction.md).[`gatewayName`](../interfaces/IMerchantPaymentPartnerAction.md#gatewayname)

***

### status

> **status**: [`Status`](../namespaces/MerchantPaymentPartnerAction/enumerations/Status.md)

Defined in: [WAProto/index.d.ts:10396](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10396)

#### Implementation of

[`IMerchantPaymentPartnerAction`](../interfaces/IMerchantPaymentPartnerAction.md).[`status`](../interfaces/IMerchantPaymentPartnerAction.md#status)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10405](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10405)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`MerchantPaymentPartnerAction`](MerchantPaymentPartnerAction.md)

Defined in: [WAProto/index.d.ts:10400](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10400)

#### Parameters

##### properties?

[`IMerchantPaymentPartnerAction`](../interfaces/IMerchantPaymentPartnerAction.md)

#### Returns

[`MerchantPaymentPartnerAction`](MerchantPaymentPartnerAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`MerchantPaymentPartnerAction`](MerchantPaymentPartnerAction.md)

Defined in: [WAProto/index.d.ts:10402](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10402)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`MerchantPaymentPartnerAction`](MerchantPaymentPartnerAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10401](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10401)

#### Parameters

##### m

[`IMerchantPaymentPartnerAction`](../interfaces/IMerchantPaymentPartnerAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`MerchantPaymentPartnerAction`](MerchantPaymentPartnerAction.md)

Defined in: [WAProto/index.d.ts:10403](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10403)

#### Parameters

##### d

#### Returns

[`MerchantPaymentPartnerAction`](MerchantPaymentPartnerAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10406](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10406)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10404](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10404)

#### Parameters

##### m

[`MerchantPaymentPartnerAction`](MerchantPaymentPartnerAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
