# Class: BotMetricsMetadata

Defined in: [WAProto/index.d.ts:1126](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1126)

## Implements

- [`IBotMetricsMetadata`](../interfaces/IBotMetricsMetadata.md)

## Constructors

### new BotMetricsMetadata()

> **new BotMetricsMetadata**(`p`?): [`BotMetricsMetadata`](BotMetricsMetadata.md)

Defined in: [WAProto/index.d.ts:1127](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1127)

#### Parameters

##### p?

[`IBotMetricsMetadata`](../interfaces/IBotMetricsMetadata.md)

#### Returns

[`BotMetricsMetadata`](BotMetricsMetadata.md)

## Properties

### destinationEntryPoint?

> `optional` **destinationEntryPoint**: `null` \| [`BotMetricsEntryPoint`](../enumerations/BotMetricsEntryPoint.md)

Defined in: [WAProto/index.d.ts:1129](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1129)

#### Implementation of

[`IBotMetricsMetadata`](../interfaces/IBotMetricsMetadata.md).[`destinationEntryPoint`](../interfaces/IBotMetricsMetadata.md#destinationentrypoint)

***

### destinationId?

> `optional` **destinationId**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1128](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1128)

#### Implementation of

[`IBotMetricsMetadata`](../interfaces/IBotMetricsMetadata.md).[`destinationId`](../interfaces/IBotMetricsMetadata.md#destinationid)

***

### threadOrigin?

> `optional` **threadOrigin**: `null` \| [`BotMetricsThreadEntryPoint`](../enumerations/BotMetricsThreadEntryPoint.md)

Defined in: [WAProto/index.d.ts:1130](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1130)

#### Implementation of

[`IBotMetricsMetadata`](../interfaces/IBotMetricsMetadata.md).[`threadOrigin`](../interfaces/IBotMetricsMetadata.md#threadorigin)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1136](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1136)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotMetricsMetadata`](BotMetricsMetadata.md)

Defined in: [WAProto/index.d.ts:1131](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1131)

#### Parameters

##### properties?

[`IBotMetricsMetadata`](../interfaces/IBotMetricsMetadata.md)

#### Returns

[`BotMetricsMetadata`](BotMetricsMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotMetricsMetadata`](BotMetricsMetadata.md)

Defined in: [WAProto/index.d.ts:1133](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1133)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotMetricsMetadata`](BotMetricsMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1132](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1132)

#### Parameters

##### m

[`IBotMetricsMetadata`](../interfaces/IBotMetricsMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotMetricsMetadata`](BotMetricsMetadata.md)

Defined in: [WAProto/index.d.ts:1134](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1134)

#### Parameters

##### d

#### Returns

[`BotMetricsMetadata`](BotMetricsMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1137](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1137)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1135](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1135)

#### Parameters

##### m

[`BotMetricsMetadata`](BotMetricsMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
