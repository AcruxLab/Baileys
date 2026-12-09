# Class: LIDMigrationMappingSyncPayload

Defined in: [WAProto/index.d.ts:4022](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4022)

## Implements

- [`ILIDMigrationMappingSyncPayload`](../interfaces/ILIDMigrationMappingSyncPayload.md)

## Constructors

### new LIDMigrationMappingSyncPayload()

> **new LIDMigrationMappingSyncPayload**(`p`?): [`LIDMigrationMappingSyncPayload`](LIDMigrationMappingSyncPayload.md)

Defined in: [WAProto/index.d.ts:4023](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4023)

#### Parameters

##### p?

[`ILIDMigrationMappingSyncPayload`](../interfaces/ILIDMigrationMappingSyncPayload.md)

#### Returns

[`LIDMigrationMappingSyncPayload`](LIDMigrationMappingSyncPayload.md)

## Properties

### chatDbMigrationTimestamp?

> `optional` **chatDbMigrationTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:4025](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4025)

#### Implementation of

[`ILIDMigrationMappingSyncPayload`](../interfaces/ILIDMigrationMappingSyncPayload.md).[`chatDbMigrationTimestamp`](../interfaces/ILIDMigrationMappingSyncPayload.md#chatdbmigrationtimestamp)

***

### pnToLidMappings

> **pnToLidMappings**: [`ILIDMigrationMapping`](../interfaces/ILIDMigrationMapping.md)[]

Defined in: [WAProto/index.d.ts:4024](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4024)

#### Implementation of

[`ILIDMigrationMappingSyncPayload`](../interfaces/ILIDMigrationMappingSyncPayload.md).[`pnToLidMappings`](../interfaces/ILIDMigrationMappingSyncPayload.md#pntolidmappings)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4031](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4031)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LIDMigrationMappingSyncPayload`](LIDMigrationMappingSyncPayload.md)

Defined in: [WAProto/index.d.ts:4026](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4026)

#### Parameters

##### properties?

[`ILIDMigrationMappingSyncPayload`](../interfaces/ILIDMigrationMappingSyncPayload.md)

#### Returns

[`LIDMigrationMappingSyncPayload`](LIDMigrationMappingSyncPayload.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LIDMigrationMappingSyncPayload`](LIDMigrationMappingSyncPayload.md)

Defined in: [WAProto/index.d.ts:4028](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4028)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LIDMigrationMappingSyncPayload`](LIDMigrationMappingSyncPayload.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4027](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4027)

#### Parameters

##### m

[`ILIDMigrationMappingSyncPayload`](../interfaces/ILIDMigrationMappingSyncPayload.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LIDMigrationMappingSyncPayload`](LIDMigrationMappingSyncPayload.md)

Defined in: [WAProto/index.d.ts:4029](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4029)

#### Parameters

##### d

#### Returns

[`LIDMigrationMappingSyncPayload`](LIDMigrationMappingSyncPayload.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4032](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4032)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4030](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4030)

#### Parameters

##### m

[`LIDMigrationMappingSyncPayload`](LIDMigrationMappingSyncPayload.md)

##### o?

`IConversionOptions`

#### Returns

`object`
