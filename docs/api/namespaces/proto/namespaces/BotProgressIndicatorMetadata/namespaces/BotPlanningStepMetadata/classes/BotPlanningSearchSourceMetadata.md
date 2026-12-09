# Class: BotPlanningSearchSourceMetadata

Defined in: [WAProto/index.d.ts:1315](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1315)

## Implements

- [`IBotPlanningSearchSourceMetadata`](../interfaces/IBotPlanningSearchSourceMetadata.md)

## Constructors

### new BotPlanningSearchSourceMetadata()

> **new BotPlanningSearchSourceMetadata**(`p`?): [`BotPlanningSearchSourceMetadata`](BotPlanningSearchSourceMetadata.md)

Defined in: [WAProto/index.d.ts:1316](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1316)

#### Parameters

##### p?

[`IBotPlanningSearchSourceMetadata`](../interfaces/IBotPlanningSearchSourceMetadata.md)

#### Returns

[`BotPlanningSearchSourceMetadata`](BotPlanningSearchSourceMetadata.md)

## Properties

### favIconUrl?

> `optional` **favIconUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1320](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1320)

#### Implementation of

[`IBotPlanningSearchSourceMetadata`](../interfaces/IBotPlanningSearchSourceMetadata.md).[`favIconUrl`](../interfaces/IBotPlanningSearchSourceMetadata.md#faviconurl)

***

### provider?

> `optional` **provider**: `null` \| [`BotSearchSourceProvider`](../enumerations/BotSearchSourceProvider.md)

Defined in: [WAProto/index.d.ts:1318](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1318)

#### Implementation of

[`IBotPlanningSearchSourceMetadata`](../interfaces/IBotPlanningSearchSourceMetadata.md).[`provider`](../interfaces/IBotPlanningSearchSourceMetadata.md#provider)

***

### sourceUrl?

> `optional` **sourceUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1319](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1319)

#### Implementation of

[`IBotPlanningSearchSourceMetadata`](../interfaces/IBotPlanningSearchSourceMetadata.md).[`sourceUrl`](../interfaces/IBotPlanningSearchSourceMetadata.md#sourceurl)

***

### title?

> `optional` **title**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1317](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1317)

#### Implementation of

[`IBotPlanningSearchSourceMetadata`](../interfaces/IBotPlanningSearchSourceMetadata.md).[`title`](../interfaces/IBotPlanningSearchSourceMetadata.md#title)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1326](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1326)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotPlanningSearchSourceMetadata`](BotPlanningSearchSourceMetadata.md)

Defined in: [WAProto/index.d.ts:1321](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1321)

#### Parameters

##### properties?

[`IBotPlanningSearchSourceMetadata`](../interfaces/IBotPlanningSearchSourceMetadata.md)

#### Returns

[`BotPlanningSearchSourceMetadata`](BotPlanningSearchSourceMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotPlanningSearchSourceMetadata`](BotPlanningSearchSourceMetadata.md)

Defined in: [WAProto/index.d.ts:1323](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1323)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotPlanningSearchSourceMetadata`](BotPlanningSearchSourceMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1322](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1322)

#### Parameters

##### m

[`IBotPlanningSearchSourceMetadata`](../interfaces/IBotPlanningSearchSourceMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotPlanningSearchSourceMetadata`](BotPlanningSearchSourceMetadata.md)

Defined in: [WAProto/index.d.ts:1324](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1324)

#### Parameters

##### d

#### Returns

[`BotPlanningSearchSourceMetadata`](BotPlanningSearchSourceMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1327](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1327)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1325](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1325)

#### Parameters

##### m

[`BotPlanningSearchSourceMetadata`](BotPlanningSearchSourceMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
