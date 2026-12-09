# Class: Reportable

Defined in: [WAProto/index.d.ts:9227](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9227)

## Implements

- [`IReportable`](../interfaces/IReportable.md)

## Constructors

### new Reportable()

> **new Reportable**(`p`?): [`Reportable`](Reportable.md)

Defined in: [WAProto/index.d.ts:9228](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9228)

#### Parameters

##### p?

[`IReportable`](../interfaces/IReportable.md)

#### Returns

[`Reportable`](Reportable.md)

## Properties

### maxVersion?

> `optional` **maxVersion**: `null` \| `number`

Defined in: [WAProto/index.d.ts:9230](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9230)

#### Implementation of

[`IReportable`](../interfaces/IReportable.md).[`maxVersion`](../interfaces/IReportable.md#maxversion)

***

### minVersion?

> `optional` **minVersion**: `null` \| `number`

Defined in: [WAProto/index.d.ts:9229](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9229)

#### Implementation of

[`IReportable`](../interfaces/IReportable.md).[`minVersion`](../interfaces/IReportable.md#minversion)

***

### never?

> `optional` **never**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:9232](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9232)

#### Implementation of

[`IReportable`](../interfaces/IReportable.md).[`never`](../interfaces/IReportable.md#never)

***

### notReportableMinVersion?

> `optional` **notReportableMinVersion**: `null` \| `number`

Defined in: [WAProto/index.d.ts:9231](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9231)

#### Implementation of

[`IReportable`](../interfaces/IReportable.md).[`notReportableMinVersion`](../interfaces/IReportable.md#notreportableminversion)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:9238](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9238)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Reportable`](Reportable.md)

Defined in: [WAProto/index.d.ts:9233](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9233)

#### Parameters

##### properties?

[`IReportable`](../interfaces/IReportable.md)

#### Returns

[`Reportable`](Reportable.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Reportable`](Reportable.md)

Defined in: [WAProto/index.d.ts:9235](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9235)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Reportable`](Reportable.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:9234](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9234)

#### Parameters

##### m

[`IReportable`](../interfaces/IReportable.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Reportable`](Reportable.md)

Defined in: [WAProto/index.d.ts:9236](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9236)

#### Parameters

##### d

#### Returns

[`Reportable`](Reportable.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:9239](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9239)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:9237](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9237)

#### Parameters

##### m

[`Reportable`](Reportable.md)

##### o?

`IConversionOptions`

#### Returns

`object`
