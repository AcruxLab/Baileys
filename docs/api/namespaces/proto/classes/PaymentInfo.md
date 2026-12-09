# Class: PaymentInfo

Defined in: [WAProto/index.d.ts:8765](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8765)

## Implements

- [`IPaymentInfo`](../interfaces/IPaymentInfo.md)

## Constructors

### new PaymentInfo()

> **new PaymentInfo**(`p`?): [`PaymentInfo`](PaymentInfo.md)

Defined in: [WAProto/index.d.ts:8766](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8766)

#### Parameters

##### p?

[`IPaymentInfo`](../interfaces/IPaymentInfo.md)

#### Returns

[`PaymentInfo`](PaymentInfo.md)

## Properties

### amount1000?

> `optional` **amount1000**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:8768](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8768)

#### Implementation of

[`IPaymentInfo`](../interfaces/IPaymentInfo.md).[`amount1000`](../interfaces/IPaymentInfo.md#amount1000)

***

### currency?

> `optional` **currency**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8775](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8775)

#### Implementation of

[`IPaymentInfo`](../interfaces/IPaymentInfo.md).[`currency`](../interfaces/IPaymentInfo.md#currency)

***

### currencyDeprecated?

> `optional` **currencyDeprecated**: `null` \| [`Currency`](../namespaces/PaymentInfo/enumerations/Currency.md)

Defined in: [WAProto/index.d.ts:8767](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8767)

#### Implementation of

[`IPaymentInfo`](../interfaces/IPaymentInfo.md).[`currencyDeprecated`](../interfaces/IPaymentInfo.md#currencydeprecated)

***

### exchangeAmount?

> `optional` **exchangeAmount**: `null` \| [`IMoney`](../interfaces/IMoney.md)

Defined in: [WAProto/index.d.ts:8779](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8779)

#### Implementation of

[`IPaymentInfo`](../interfaces/IPaymentInfo.md).[`exchangeAmount`](../interfaces/IPaymentInfo.md#exchangeamount)

***

### expiryTimestamp?

> `optional` **expiryTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:8773](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8773)

#### Implementation of

[`IPaymentInfo`](../interfaces/IPaymentInfo.md).[`expiryTimestamp`](../interfaces/IPaymentInfo.md#expirytimestamp)

***

### futureproofed?

> `optional` **futureproofed**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:8774](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8774)

#### Implementation of

[`IPaymentInfo`](../interfaces/IPaymentInfo.md).[`futureproofed`](../interfaces/IPaymentInfo.md#futureproofed)

***

### primaryAmount?

> `optional` **primaryAmount**: `null` \| [`IMoney`](../interfaces/IMoney.md)

Defined in: [WAProto/index.d.ts:8778](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8778)

#### Implementation of

[`IPaymentInfo`](../interfaces/IPaymentInfo.md).[`primaryAmount`](../interfaces/IPaymentInfo.md#primaryamount)

***

### receiverJid?

> `optional` **receiverJid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8769](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8769)

#### Implementation of

[`IPaymentInfo`](../interfaces/IPaymentInfo.md).[`receiverJid`](../interfaces/IPaymentInfo.md#receiverjid)

***

### requestMessageKey?

> `optional` **requestMessageKey**: `null` \| [`IMessageKey`](../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:8772](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8772)

#### Implementation of

[`IPaymentInfo`](../interfaces/IPaymentInfo.md).[`requestMessageKey`](../interfaces/IPaymentInfo.md#requestmessagekey)

***

### status?

> `optional` **status**: `null` \| [`Status`](../namespaces/PaymentInfo/enumerations/Status.md)

Defined in: [WAProto/index.d.ts:8770](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8770)

#### Implementation of

[`IPaymentInfo`](../interfaces/IPaymentInfo.md).[`status`](../interfaces/IPaymentInfo.md#status)

***

### transactionTimestamp?

> `optional` **transactionTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:8771](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8771)

#### Implementation of

[`IPaymentInfo`](../interfaces/IPaymentInfo.md).[`transactionTimestamp`](../interfaces/IPaymentInfo.md#transactiontimestamp)

***

### txnStatus?

> `optional` **txnStatus**: `null` \| [`TxnStatus`](../namespaces/PaymentInfo/enumerations/TxnStatus.md)

Defined in: [WAProto/index.d.ts:8776](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8776)

#### Implementation of

[`IPaymentInfo`](../interfaces/IPaymentInfo.md).[`txnStatus`](../interfaces/IPaymentInfo.md#txnstatus)

***

### useNoviFiatFormat?

> `optional` **useNoviFiatFormat**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:8777](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8777)

#### Implementation of

[`IPaymentInfo`](../interfaces/IPaymentInfo.md).[`useNoviFiatFormat`](../interfaces/IPaymentInfo.md#usenovifiatformat)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:8785](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8785)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PaymentInfo`](PaymentInfo.md)

Defined in: [WAProto/index.d.ts:8780](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8780)

#### Parameters

##### properties?

[`IPaymentInfo`](../interfaces/IPaymentInfo.md)

#### Returns

[`PaymentInfo`](PaymentInfo.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PaymentInfo`](PaymentInfo.md)

Defined in: [WAProto/index.d.ts:8782](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8782)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PaymentInfo`](PaymentInfo.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:8781](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8781)

#### Parameters

##### m

[`IPaymentInfo`](../interfaces/IPaymentInfo.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PaymentInfo`](PaymentInfo.md)

Defined in: [WAProto/index.d.ts:8783](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8783)

#### Parameters

##### d

#### Returns

[`PaymentInfo`](PaymentInfo.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:8786](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8786)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:8784](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8784)

#### Parameters

##### m

[`PaymentInfo`](PaymentInfo.md)

##### o?

`IConversionOptions`

#### Returns

`object`
