# Class: BotModelMetadata

Defined in: [WAProto/index.d.ts:1176](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1176)

## Implements

- [`IBotModelMetadata`](../interfaces/IBotModelMetadata.md)

## Constructors

### new BotModelMetadata()

> **new BotModelMetadata**(`p`?): [`BotModelMetadata`](BotModelMetadata.md)

Defined in: [WAProto/index.d.ts:1177](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1177)

#### Parameters

##### p?

[`IBotModelMetadata`](../interfaces/IBotModelMetadata.md)

#### Returns

[`BotModelMetadata`](BotModelMetadata.md)

## Properties

### modelType?

> `optional` **modelType**: `null` \| [`ModelType`](../namespaces/BotModelMetadata/enumerations/ModelType.md)

Defined in: [WAProto/index.d.ts:1178](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1178)

#### Implementation of

[`IBotModelMetadata`](../interfaces/IBotModelMetadata.md).[`modelType`](../interfaces/IBotModelMetadata.md#modeltype)

***

### premiumModelStatus?

> `optional` **premiumModelStatus**: `null` \| [`PremiumModelStatus`](../namespaces/BotModelMetadata/enumerations/PremiumModelStatus.md)

Defined in: [WAProto/index.d.ts:1179](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1179)

#### Implementation of

[`IBotModelMetadata`](../interfaces/IBotModelMetadata.md).[`premiumModelStatus`](../interfaces/IBotModelMetadata.md#premiummodelstatus)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1185](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1185)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotModelMetadata`](BotModelMetadata.md)

Defined in: [WAProto/index.d.ts:1180](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1180)

#### Parameters

##### properties?

[`IBotModelMetadata`](../interfaces/IBotModelMetadata.md)

#### Returns

[`BotModelMetadata`](BotModelMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotModelMetadata`](BotModelMetadata.md)

Defined in: [WAProto/index.d.ts:1182](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1182)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotModelMetadata`](BotModelMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1181](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1181)

#### Parameters

##### m

[`IBotModelMetadata`](../interfaces/IBotModelMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotModelMetadata`](BotModelMetadata.md)

Defined in: [WAProto/index.d.ts:1183](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1183)

#### Parameters

##### d

#### Returns

[`BotModelMetadata`](BotModelMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1186](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1186)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1184](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1184)

#### Parameters

##### m

[`BotModelMetadata`](BotModelMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
