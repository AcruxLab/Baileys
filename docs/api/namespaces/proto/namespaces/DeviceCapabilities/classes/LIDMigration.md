# Class: LIDMigration

Defined in: [WAProto/index.d.ts:3056](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3056)

## Implements

- [`ILIDMigration`](../interfaces/ILIDMigration.md)

## Constructors

### new LIDMigration()

> **new LIDMigration**(`p`?): [`LIDMigration`](LIDMigration.md)

Defined in: [WAProto/index.d.ts:3057](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3057)

#### Parameters

##### p?

[`ILIDMigration`](../interfaces/ILIDMigration.md)

#### Returns

[`LIDMigration`](LIDMigration.md)

## Properties

### chatDbMigrationTimestamp?

> `optional` **chatDbMigrationTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:3058](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3058)

#### Implementation of

[`ILIDMigration`](../interfaces/ILIDMigration.md).[`chatDbMigrationTimestamp`](../interfaces/ILIDMigration.md#chatdbmigrationtimestamp)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3064](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3064)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LIDMigration`](LIDMigration.md)

Defined in: [WAProto/index.d.ts:3059](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3059)

#### Parameters

##### properties?

[`ILIDMigration`](../interfaces/ILIDMigration.md)

#### Returns

[`LIDMigration`](LIDMigration.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LIDMigration`](LIDMigration.md)

Defined in: [WAProto/index.d.ts:3061](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3061)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LIDMigration`](LIDMigration.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3060](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3060)

#### Parameters

##### m

[`ILIDMigration`](../interfaces/ILIDMigration.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LIDMigration`](LIDMigration.md)

Defined in: [WAProto/index.d.ts:3062](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3062)

#### Parameters

##### d

#### Returns

[`LIDMigration`](LIDMigration.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3065](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3065)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3063](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3063)

#### Parameters

##### m

[`LIDMigration`](LIDMigration.md)

##### o?

`IConversionOptions`

#### Returns

`object`
