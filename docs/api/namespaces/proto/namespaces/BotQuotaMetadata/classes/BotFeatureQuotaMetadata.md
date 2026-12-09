# Class: BotFeatureQuotaMetadata

Defined in: [WAProto/index.d.ts:1480](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1480)

## Implements

- [`IBotFeatureQuotaMetadata`](../interfaces/IBotFeatureQuotaMetadata.md)

## Constructors

### new BotFeatureQuotaMetadata()

> **new BotFeatureQuotaMetadata**(`p`?): [`BotFeatureQuotaMetadata`](BotFeatureQuotaMetadata.md)

Defined in: [WAProto/index.d.ts:1481](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1481)

#### Parameters

##### p?

[`IBotFeatureQuotaMetadata`](../interfaces/IBotFeatureQuotaMetadata.md)

#### Returns

[`BotFeatureQuotaMetadata`](BotFeatureQuotaMetadata.md)

## Properties

### expirationTimestamp?

> `optional` **expirationTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:1484](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1484)

#### Implementation of

[`IBotFeatureQuotaMetadata`](../interfaces/IBotFeatureQuotaMetadata.md).[`expirationTimestamp`](../interfaces/IBotFeatureQuotaMetadata.md#expirationtimestamp)

***

### featureType?

> `optional` **featureType**: `null` \| [`BotFeatureType`](../namespaces/BotFeatureQuotaMetadata/enumerations/BotFeatureType.md)

Defined in: [WAProto/index.d.ts:1482](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1482)

#### Implementation of

[`IBotFeatureQuotaMetadata`](../interfaces/IBotFeatureQuotaMetadata.md).[`featureType`](../interfaces/IBotFeatureQuotaMetadata.md#featuretype)

***

### remainingQuota?

> `optional` **remainingQuota**: `null` \| `number`

Defined in: [WAProto/index.d.ts:1483](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1483)

#### Implementation of

[`IBotFeatureQuotaMetadata`](../interfaces/IBotFeatureQuotaMetadata.md).[`remainingQuota`](../interfaces/IBotFeatureQuotaMetadata.md#remainingquota)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1490](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1490)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotFeatureQuotaMetadata`](BotFeatureQuotaMetadata.md)

Defined in: [WAProto/index.d.ts:1485](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1485)

#### Parameters

##### properties?

[`IBotFeatureQuotaMetadata`](../interfaces/IBotFeatureQuotaMetadata.md)

#### Returns

[`BotFeatureQuotaMetadata`](BotFeatureQuotaMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotFeatureQuotaMetadata`](BotFeatureQuotaMetadata.md)

Defined in: [WAProto/index.d.ts:1487](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1487)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotFeatureQuotaMetadata`](BotFeatureQuotaMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1486](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1486)

#### Parameters

##### m

[`IBotFeatureQuotaMetadata`](../interfaces/IBotFeatureQuotaMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotFeatureQuotaMetadata`](BotFeatureQuotaMetadata.md)

Defined in: [WAProto/index.d.ts:1488](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1488)

#### Parameters

##### d

#### Returns

[`BotFeatureQuotaMetadata`](BotFeatureQuotaMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1491](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1491)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1489](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1489)

#### Parameters

##### m

[`BotFeatureQuotaMetadata`](BotFeatureQuotaMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
