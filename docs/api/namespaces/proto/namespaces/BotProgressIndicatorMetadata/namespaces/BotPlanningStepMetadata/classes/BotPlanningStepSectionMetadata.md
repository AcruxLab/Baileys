# Class: BotPlanningStepSectionMetadata

Defined in: [WAProto/index.d.ts:1366](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1366)

## Implements

- [`IBotPlanningStepSectionMetadata`](../interfaces/IBotPlanningStepSectionMetadata.md)

## Constructors

### new BotPlanningStepSectionMetadata()

> **new BotPlanningStepSectionMetadata**(`p`?): [`BotPlanningStepSectionMetadata`](BotPlanningStepSectionMetadata.md)

Defined in: [WAProto/index.d.ts:1367](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1367)

#### Parameters

##### p?

[`IBotPlanningStepSectionMetadata`](../interfaces/IBotPlanningStepSectionMetadata.md)

#### Returns

[`BotPlanningStepSectionMetadata`](BotPlanningStepSectionMetadata.md)

## Properties

### sectionBody?

> `optional` **sectionBody**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1369](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1369)

#### Implementation of

[`IBotPlanningStepSectionMetadata`](../interfaces/IBotPlanningStepSectionMetadata.md).[`sectionBody`](../interfaces/IBotPlanningStepSectionMetadata.md#sectionbody)

***

### sectionTitle?

> `optional` **sectionTitle**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1368](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1368)

#### Implementation of

[`IBotPlanningStepSectionMetadata`](../interfaces/IBotPlanningStepSectionMetadata.md).[`sectionTitle`](../interfaces/IBotPlanningStepSectionMetadata.md#sectiontitle)

***

### sourcesMetadata

> **sourcesMetadata**: [`IBotPlanningSearchSourceMetadata`](../interfaces/IBotPlanningSearchSourceMetadata.md)[]

Defined in: [WAProto/index.d.ts:1370](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1370)

#### Implementation of

[`IBotPlanningStepSectionMetadata`](../interfaces/IBotPlanningStepSectionMetadata.md).[`sourcesMetadata`](../interfaces/IBotPlanningStepSectionMetadata.md#sourcesmetadata)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1376](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1376)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotPlanningStepSectionMetadata`](BotPlanningStepSectionMetadata.md)

Defined in: [WAProto/index.d.ts:1371](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1371)

#### Parameters

##### properties?

[`IBotPlanningStepSectionMetadata`](../interfaces/IBotPlanningStepSectionMetadata.md)

#### Returns

[`BotPlanningStepSectionMetadata`](BotPlanningStepSectionMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotPlanningStepSectionMetadata`](BotPlanningStepSectionMetadata.md)

Defined in: [WAProto/index.d.ts:1373](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1373)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotPlanningStepSectionMetadata`](BotPlanningStepSectionMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1372](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1372)

#### Parameters

##### m

[`IBotPlanningStepSectionMetadata`](../interfaces/IBotPlanningStepSectionMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotPlanningStepSectionMetadata`](BotPlanningStepSectionMetadata.md)

Defined in: [WAProto/index.d.ts:1374](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1374)

#### Parameters

##### d

#### Returns

[`BotPlanningStepSectionMetadata`](BotPlanningStepSectionMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1377](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1377)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1375](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1375)

#### Parameters

##### m

[`BotPlanningStepSectionMetadata`](BotPlanningStepSectionMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
