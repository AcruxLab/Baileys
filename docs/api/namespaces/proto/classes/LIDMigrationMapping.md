# Class: LIDMigrationMapping

Defined in: [WAProto/index.d.ts:3987](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3987)

## Implements

- [`ILIDMigrationMapping`](../interfaces/ILIDMigrationMapping.md)

## Constructors

### new LIDMigrationMapping()

> **new LIDMigrationMapping**(`p`?): [`LIDMigrationMapping`](LIDMigrationMapping.md)

Defined in: [WAProto/index.d.ts:3988](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3988)

#### Parameters

##### p?

[`ILIDMigrationMapping`](../interfaces/ILIDMigrationMapping.md)

#### Returns

[`LIDMigrationMapping`](LIDMigrationMapping.md)

## Properties

### assignedLid

> **assignedLid**: `number` \| `Long`

Defined in: [WAProto/index.d.ts:3990](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3990)

#### Implementation of

[`ILIDMigrationMapping`](../interfaces/ILIDMigrationMapping.md).[`assignedLid`](../interfaces/ILIDMigrationMapping.md#assignedlid)

***

### latestLid?

> `optional` **latestLid**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:3991](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3991)

#### Implementation of

[`ILIDMigrationMapping`](../interfaces/ILIDMigrationMapping.md).[`latestLid`](../interfaces/ILIDMigrationMapping.md#latestlid)

***

### pn

> **pn**: `number` \| `Long`

Defined in: [WAProto/index.d.ts:3989](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3989)

#### Implementation of

[`ILIDMigrationMapping`](../interfaces/ILIDMigrationMapping.md).[`pn`](../interfaces/ILIDMigrationMapping.md#pn)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3997](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3997)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LIDMigrationMapping`](LIDMigrationMapping.md)

Defined in: [WAProto/index.d.ts:3992](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3992)

#### Parameters

##### properties?

[`ILIDMigrationMapping`](../interfaces/ILIDMigrationMapping.md)

#### Returns

[`LIDMigrationMapping`](LIDMigrationMapping.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LIDMigrationMapping`](LIDMigrationMapping.md)

Defined in: [WAProto/index.d.ts:3994](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3994)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LIDMigrationMapping`](LIDMigrationMapping.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3993](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3993)

#### Parameters

##### m

[`ILIDMigrationMapping`](../interfaces/ILIDMigrationMapping.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LIDMigrationMapping`](LIDMigrationMapping.md)

Defined in: [WAProto/index.d.ts:3995](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3995)

#### Parameters

##### d

#### Returns

[`LIDMigrationMapping`](LIDMigrationMapping.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3998](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3998)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3996](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3996)

#### Parameters

##### m

[`LIDMigrationMapping`](LIDMigrationMapping.md)

##### o?

`IConversionOptions`

#### Returns

`object`
