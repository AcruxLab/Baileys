# Class: BotQuotaMetadata

Defined in: [WAProto/index.d.ts:1460](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1460)

## Implements

- [`IBotQuotaMetadata`](../interfaces/IBotQuotaMetadata.md)

## Constructors

### new BotQuotaMetadata()

> **new BotQuotaMetadata**(`p`?): [`BotQuotaMetadata`](BotQuotaMetadata.md)

Defined in: [WAProto/index.d.ts:1461](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1461)

#### Parameters

##### p?

[`IBotQuotaMetadata`](../interfaces/IBotQuotaMetadata.md)

#### Returns

[`BotQuotaMetadata`](BotQuotaMetadata.md)

## Properties

### botFeatureQuotaMetadata

> **botFeatureQuotaMetadata**: [`IBotFeatureQuotaMetadata`](../namespaces/BotQuotaMetadata/interfaces/IBotFeatureQuotaMetadata.md)[]

Defined in: [WAProto/index.d.ts:1462](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1462)

#### Implementation of

[`IBotQuotaMetadata`](../interfaces/IBotQuotaMetadata.md).[`botFeatureQuotaMetadata`](../interfaces/IBotQuotaMetadata.md#botfeaturequotametadata)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1468](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1468)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotQuotaMetadata`](BotQuotaMetadata.md)

Defined in: [WAProto/index.d.ts:1463](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1463)

#### Parameters

##### properties?

[`IBotQuotaMetadata`](../interfaces/IBotQuotaMetadata.md)

#### Returns

[`BotQuotaMetadata`](BotQuotaMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotQuotaMetadata`](BotQuotaMetadata.md)

Defined in: [WAProto/index.d.ts:1465](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1465)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotQuotaMetadata`](BotQuotaMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1464](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1464)

#### Parameters

##### m

[`IBotQuotaMetadata`](../interfaces/IBotQuotaMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotQuotaMetadata`](BotQuotaMetadata.md)

Defined in: [WAProto/index.d.ts:1466](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1466)

#### Parameters

##### d

#### Returns

[`BotQuotaMetadata`](BotQuotaMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1469](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1469)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1467](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1467)

#### Parameters

##### m

[`BotQuotaMetadata`](BotQuotaMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
