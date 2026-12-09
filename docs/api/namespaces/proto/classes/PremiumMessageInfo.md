# Class: PremiumMessageInfo

Defined in: [WAProto/index.d.ts:9048](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9048)

## Implements

- [`IPremiumMessageInfo`](../interfaces/IPremiumMessageInfo.md)

## Constructors

### new PremiumMessageInfo()

> **new PremiumMessageInfo**(`p`?): [`PremiumMessageInfo`](PremiumMessageInfo.md)

Defined in: [WAProto/index.d.ts:9049](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9049)

#### Parameters

##### p?

[`IPremiumMessageInfo`](../interfaces/IPremiumMessageInfo.md)

#### Returns

[`PremiumMessageInfo`](PremiumMessageInfo.md)

## Properties

### serverCampaignId?

> `optional` **serverCampaignId**: `null` \| `string`

Defined in: [WAProto/index.d.ts:9050](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9050)

#### Implementation of

[`IPremiumMessageInfo`](../interfaces/IPremiumMessageInfo.md).[`serverCampaignId`](../interfaces/IPremiumMessageInfo.md#servercampaignid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:9056](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9056)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PremiumMessageInfo`](PremiumMessageInfo.md)

Defined in: [WAProto/index.d.ts:9051](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9051)

#### Parameters

##### properties?

[`IPremiumMessageInfo`](../interfaces/IPremiumMessageInfo.md)

#### Returns

[`PremiumMessageInfo`](PremiumMessageInfo.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PremiumMessageInfo`](PremiumMessageInfo.md)

Defined in: [WAProto/index.d.ts:9053](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9053)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PremiumMessageInfo`](PremiumMessageInfo.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:9052](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9052)

#### Parameters

##### m

[`IPremiumMessageInfo`](../interfaces/IPremiumMessageInfo.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PremiumMessageInfo`](PremiumMessageInfo.md)

Defined in: [WAProto/index.d.ts:9054](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9054)

#### Parameters

##### d

#### Returns

[`PremiumMessageInfo`](PremiumMessageInfo.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:9057](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9057)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:9055](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9055)

#### Parameters

##### m

[`PremiumMessageInfo`](PremiumMessageInfo.md)

##### o?

`IConversionOptions`

#### Returns

`object`
