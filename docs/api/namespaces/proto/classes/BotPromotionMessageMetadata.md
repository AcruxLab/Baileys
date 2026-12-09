# Class: BotPromotionMessageMetadata

Defined in: [WAProto/index.d.ts:1401](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1401)

## Implements

- [`IBotPromotionMessageMetadata`](../interfaces/IBotPromotionMessageMetadata.md)

## Constructors

### new BotPromotionMessageMetadata()

> **new BotPromotionMessageMetadata**(`p`?): [`BotPromotionMessageMetadata`](BotPromotionMessageMetadata.md)

Defined in: [WAProto/index.d.ts:1402](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1402)

#### Parameters

##### p?

[`IBotPromotionMessageMetadata`](../interfaces/IBotPromotionMessageMetadata.md)

#### Returns

[`BotPromotionMessageMetadata`](BotPromotionMessageMetadata.md)

## Properties

### buttonTitle?

> `optional` **buttonTitle**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1404](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1404)

#### Implementation of

[`IBotPromotionMessageMetadata`](../interfaces/IBotPromotionMessageMetadata.md).[`buttonTitle`](../interfaces/IBotPromotionMessageMetadata.md#buttontitle)

***

### promotionType?

> `optional` **promotionType**: `null` \| [`BotPromotionType`](../namespaces/BotPromotionMessageMetadata/enumerations/BotPromotionType.md)

Defined in: [WAProto/index.d.ts:1403](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1403)

#### Implementation of

[`IBotPromotionMessageMetadata`](../interfaces/IBotPromotionMessageMetadata.md).[`promotionType`](../interfaces/IBotPromotionMessageMetadata.md#promotiontype)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1410](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1410)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotPromotionMessageMetadata`](BotPromotionMessageMetadata.md)

Defined in: [WAProto/index.d.ts:1405](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1405)

#### Parameters

##### properties?

[`IBotPromotionMessageMetadata`](../interfaces/IBotPromotionMessageMetadata.md)

#### Returns

[`BotPromotionMessageMetadata`](BotPromotionMessageMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotPromotionMessageMetadata`](BotPromotionMessageMetadata.md)

Defined in: [WAProto/index.d.ts:1407](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1407)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotPromotionMessageMetadata`](BotPromotionMessageMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1406](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1406)

#### Parameters

##### m

[`IBotPromotionMessageMetadata`](../interfaces/IBotPromotionMessageMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotPromotionMessageMetadata`](BotPromotionMessageMetadata.md)

Defined in: [WAProto/index.d.ts:1408](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1408)

#### Parameters

##### d

#### Returns

[`BotPromotionMessageMetadata`](BotPromotionMessageMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1411](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1411)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1409](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1409)

#### Parameters

##### m

[`BotPromotionMessageMetadata`](BotPromotionMessageMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
