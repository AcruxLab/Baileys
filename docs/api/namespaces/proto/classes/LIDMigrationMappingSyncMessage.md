# Class: LIDMigrationMappingSyncMessage

Defined in: [WAProto/index.d.ts:4005](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4005)

## Implements

- [`ILIDMigrationMappingSyncMessage`](../interfaces/ILIDMigrationMappingSyncMessage.md)

## Constructors

### new LIDMigrationMappingSyncMessage()

> **new LIDMigrationMappingSyncMessage**(`p`?): [`LIDMigrationMappingSyncMessage`](LIDMigrationMappingSyncMessage.md)

Defined in: [WAProto/index.d.ts:4006](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4006)

#### Parameters

##### p?

[`ILIDMigrationMappingSyncMessage`](../interfaces/ILIDMigrationMappingSyncMessage.md)

#### Returns

[`LIDMigrationMappingSyncMessage`](LIDMigrationMappingSyncMessage.md)

## Properties

### encodedMappingPayload?

> `optional` **encodedMappingPayload**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:4007](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4007)

#### Implementation of

[`ILIDMigrationMappingSyncMessage`](../interfaces/ILIDMigrationMappingSyncMessage.md).[`encodedMappingPayload`](../interfaces/ILIDMigrationMappingSyncMessage.md#encodedmappingpayload)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4013](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4013)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LIDMigrationMappingSyncMessage`](LIDMigrationMappingSyncMessage.md)

Defined in: [WAProto/index.d.ts:4008](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4008)

#### Parameters

##### properties?

[`ILIDMigrationMappingSyncMessage`](../interfaces/ILIDMigrationMappingSyncMessage.md)

#### Returns

[`LIDMigrationMappingSyncMessage`](LIDMigrationMappingSyncMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LIDMigrationMappingSyncMessage`](LIDMigrationMappingSyncMessage.md)

Defined in: [WAProto/index.d.ts:4010](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4010)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LIDMigrationMappingSyncMessage`](LIDMigrationMappingSyncMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4009](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4009)

#### Parameters

##### m

[`ILIDMigrationMappingSyncMessage`](../interfaces/ILIDMigrationMappingSyncMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LIDMigrationMappingSyncMessage`](LIDMigrationMappingSyncMessage.md)

Defined in: [WAProto/index.d.ts:4011](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4011)

#### Parameters

##### d

#### Returns

[`LIDMigrationMappingSyncMessage`](LIDMigrationMappingSyncMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4014](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4014)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4012](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4012)

#### Parameters

##### m

[`LIDMigrationMappingSyncMessage`](LIDMigrationMappingSyncMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
