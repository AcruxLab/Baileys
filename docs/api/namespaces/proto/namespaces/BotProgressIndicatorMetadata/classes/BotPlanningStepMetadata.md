# Class: BotPlanningStepMetadata

Defined in: [WAProto/index.d.ts:1288](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1288)

## Implements

- [`IBotPlanningStepMetadata`](../interfaces/IBotPlanningStepMetadata.md)

## Constructors

### new BotPlanningStepMetadata()

> **new BotPlanningStepMetadata**(`p`?): [`BotPlanningStepMetadata`](BotPlanningStepMetadata.md)

Defined in: [WAProto/index.d.ts:1289](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1289)

#### Parameters

##### p?

[`IBotPlanningStepMetadata`](../interfaces/IBotPlanningStepMetadata.md)

#### Returns

[`BotPlanningStepMetadata`](BotPlanningStepMetadata.md)

## Properties

### isEnhancedSearch?

> `optional` **isEnhancedSearch**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:1295](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1295)

#### Implementation of

[`IBotPlanningStepMetadata`](../interfaces/IBotPlanningStepMetadata.md).[`isEnhancedSearch`](../interfaces/IBotPlanningStepMetadata.md#isenhancedsearch)

***

### isReasoning?

> `optional` **isReasoning**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:1294](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1294)

#### Implementation of

[`IBotPlanningStepMetadata`](../interfaces/IBotPlanningStepMetadata.md).[`isReasoning`](../interfaces/IBotPlanningStepMetadata.md#isreasoning)

***

### sections

> **sections**: [`IBotPlanningStepSectionMetadata`](../namespaces/BotPlanningStepMetadata/interfaces/IBotPlanningStepSectionMetadata.md)[]

Defined in: [WAProto/index.d.ts:1296](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1296)

#### Implementation of

[`IBotPlanningStepMetadata`](../interfaces/IBotPlanningStepMetadata.md).[`sections`](../interfaces/IBotPlanningStepMetadata.md#sections)

***

### sourcesMetadata

> **sourcesMetadata**: [`IBotPlanningSearchSourcesMetadata`](../namespaces/BotPlanningStepMetadata/interfaces/IBotPlanningSearchSourcesMetadata.md)[]

Defined in: [WAProto/index.d.ts:1292](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1292)

#### Implementation of

[`IBotPlanningStepMetadata`](../interfaces/IBotPlanningStepMetadata.md).[`sourcesMetadata`](../interfaces/IBotPlanningStepMetadata.md#sourcesmetadata)

***

### status?

> `optional` **status**: `null` \| [`PlanningStepStatus`](../namespaces/BotPlanningStepMetadata/enumerations/PlanningStepStatus.md)

Defined in: [WAProto/index.d.ts:1293](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1293)

#### Implementation of

[`IBotPlanningStepMetadata`](../interfaces/IBotPlanningStepMetadata.md).[`status`](../interfaces/IBotPlanningStepMetadata.md#status)

***

### statusBody?

> `optional` **statusBody**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1291](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1291)

#### Implementation of

[`IBotPlanningStepMetadata`](../interfaces/IBotPlanningStepMetadata.md).[`statusBody`](../interfaces/IBotPlanningStepMetadata.md#statusbody)

***

### statusTitle?

> `optional` **statusTitle**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1290](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1290)

#### Implementation of

[`IBotPlanningStepMetadata`](../interfaces/IBotPlanningStepMetadata.md).[`statusTitle`](../interfaces/IBotPlanningStepMetadata.md#statustitle)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1302](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1302)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotPlanningStepMetadata`](BotPlanningStepMetadata.md)

Defined in: [WAProto/index.d.ts:1297](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1297)

#### Parameters

##### properties?

[`IBotPlanningStepMetadata`](../interfaces/IBotPlanningStepMetadata.md)

#### Returns

[`BotPlanningStepMetadata`](BotPlanningStepMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotPlanningStepMetadata`](BotPlanningStepMetadata.md)

Defined in: [WAProto/index.d.ts:1299](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1299)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotPlanningStepMetadata`](BotPlanningStepMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1298](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1298)

#### Parameters

##### m

[`IBotPlanningStepMetadata`](../interfaces/IBotPlanningStepMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotPlanningStepMetadata`](BotPlanningStepMetadata.md)

Defined in: [WAProto/index.d.ts:1300](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1300)

#### Parameters

##### d

#### Returns

[`BotPlanningStepMetadata`](BotPlanningStepMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1303](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1303)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1301](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1301)

#### Parameters

##### m

[`BotPlanningStepMetadata`](BotPlanningStepMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
