# Class: BotPlanningSearchSourcesMetadata

Defined in: [WAProto/index.d.ts:1336](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1336)

## Implements

- [`IBotPlanningSearchSourcesMetadata`](../interfaces/IBotPlanningSearchSourcesMetadata.md)

## Constructors

### new BotPlanningSearchSourcesMetadata()

> **new BotPlanningSearchSourcesMetadata**(`p`?): [`BotPlanningSearchSourcesMetadata`](BotPlanningSearchSourcesMetadata.md)

Defined in: [WAProto/index.d.ts:1337](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1337)

#### Parameters

##### p?

[`IBotPlanningSearchSourcesMetadata`](../interfaces/IBotPlanningSearchSourcesMetadata.md)

#### Returns

[`BotPlanningSearchSourcesMetadata`](BotPlanningSearchSourcesMetadata.md)

## Properties

### provider?

> `optional` **provider**: `null` \| [`BotPlanningSearchSourceProvider`](../namespaces/BotPlanningSearchSourcesMetadata/enumerations/BotPlanningSearchSourceProvider.md)

Defined in: [WAProto/index.d.ts:1339](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1339)

#### Implementation of

[`IBotPlanningSearchSourcesMetadata`](../interfaces/IBotPlanningSearchSourcesMetadata.md).[`provider`](../interfaces/IBotPlanningSearchSourcesMetadata.md#provider)

***

### sourceTitle?

> `optional` **sourceTitle**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1338](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1338)

#### Implementation of

[`IBotPlanningSearchSourcesMetadata`](../interfaces/IBotPlanningSearchSourcesMetadata.md).[`sourceTitle`](../interfaces/IBotPlanningSearchSourcesMetadata.md#sourcetitle)

***

### sourceUrl?

> `optional` **sourceUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1340](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1340)

#### Implementation of

[`IBotPlanningSearchSourcesMetadata`](../interfaces/IBotPlanningSearchSourcesMetadata.md).[`sourceUrl`](../interfaces/IBotPlanningSearchSourcesMetadata.md#sourceurl)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1346](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1346)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotPlanningSearchSourcesMetadata`](BotPlanningSearchSourcesMetadata.md)

Defined in: [WAProto/index.d.ts:1341](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1341)

#### Parameters

##### properties?

[`IBotPlanningSearchSourcesMetadata`](../interfaces/IBotPlanningSearchSourcesMetadata.md)

#### Returns

[`BotPlanningSearchSourcesMetadata`](BotPlanningSearchSourcesMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotPlanningSearchSourcesMetadata`](BotPlanningSearchSourcesMetadata.md)

Defined in: [WAProto/index.d.ts:1343](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1343)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotPlanningSearchSourcesMetadata`](BotPlanningSearchSourcesMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1342](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1342)

#### Parameters

##### m

[`IBotPlanningSearchSourcesMetadata`](../interfaces/IBotPlanningSearchSourcesMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotPlanningSearchSourcesMetadata`](BotPlanningSearchSourcesMetadata.md)

Defined in: [WAProto/index.d.ts:1344](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1344)

#### Parameters

##### d

#### Returns

[`BotPlanningSearchSourcesMetadata`](BotPlanningSearchSourcesMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1347](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1347)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1345](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1345)

#### Parameters

##### m

[`BotPlanningSearchSourcesMetadata`](BotPlanningSearchSourcesMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
