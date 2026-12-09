# Class: BotProgressIndicatorMetadata

Defined in: [WAProto/index.d.ts:1263](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1263)

## Implements

- [`IBotProgressIndicatorMetadata`](../interfaces/IBotProgressIndicatorMetadata.md)

## Constructors

### new BotProgressIndicatorMetadata()

> **new BotProgressIndicatorMetadata**(`p`?): [`BotProgressIndicatorMetadata`](BotProgressIndicatorMetadata.md)

Defined in: [WAProto/index.d.ts:1264](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1264)

#### Parameters

##### p?

[`IBotProgressIndicatorMetadata`](../interfaces/IBotProgressIndicatorMetadata.md)

#### Returns

[`BotProgressIndicatorMetadata`](BotProgressIndicatorMetadata.md)

## Properties

### progressDescription?

> `optional` **progressDescription**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1265](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1265)

#### Implementation of

[`IBotProgressIndicatorMetadata`](../interfaces/IBotProgressIndicatorMetadata.md).[`progressDescription`](../interfaces/IBotProgressIndicatorMetadata.md#progressdescription)

***

### stepsMetadata

> **stepsMetadata**: [`IBotPlanningStepMetadata`](../namespaces/BotProgressIndicatorMetadata/interfaces/IBotPlanningStepMetadata.md)[]

Defined in: [WAProto/index.d.ts:1266](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1266)

#### Implementation of

[`IBotProgressIndicatorMetadata`](../interfaces/IBotProgressIndicatorMetadata.md).[`stepsMetadata`](../interfaces/IBotProgressIndicatorMetadata.md#stepsmetadata)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1272](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1272)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotProgressIndicatorMetadata`](BotProgressIndicatorMetadata.md)

Defined in: [WAProto/index.d.ts:1267](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1267)

#### Parameters

##### properties?

[`IBotProgressIndicatorMetadata`](../interfaces/IBotProgressIndicatorMetadata.md)

#### Returns

[`BotProgressIndicatorMetadata`](BotProgressIndicatorMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotProgressIndicatorMetadata`](BotProgressIndicatorMetadata.md)

Defined in: [WAProto/index.d.ts:1269](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1269)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotProgressIndicatorMetadata`](BotProgressIndicatorMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1268](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1268)

#### Parameters

##### m

[`IBotProgressIndicatorMetadata`](../interfaces/IBotProgressIndicatorMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotProgressIndicatorMetadata`](BotProgressIndicatorMetadata.md)

Defined in: [WAProto/index.d.ts:1270](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1270)

#### Parameters

##### d

#### Returns

[`BotProgressIndicatorMetadata`](BotProgressIndicatorMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1273](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1273)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1271](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1271)

#### Parameters

##### m

[`BotProgressIndicatorMetadata`](BotProgressIndicatorMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
