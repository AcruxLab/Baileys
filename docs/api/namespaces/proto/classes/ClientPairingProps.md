# Class: ClientPairingProps

Defined in: [WAProto/index.d.ts:2005](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2005)

## Implements

- [`IClientPairingProps`](../interfaces/IClientPairingProps.md)

## Constructors

### new ClientPairingProps()

> **new ClientPairingProps**(`p`?): [`ClientPairingProps`](ClientPairingProps.md)

Defined in: [WAProto/index.d.ts:2006](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2006)

#### Parameters

##### p?

[`IClientPairingProps`](../interfaces/IClientPairingProps.md)

#### Returns

[`ClientPairingProps`](ClientPairingProps.md)

## Properties

### isChatDbLidMigrated?

> `optional` **isChatDbLidMigrated**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2007](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2007)

#### Implementation of

[`IClientPairingProps`](../interfaces/IClientPairingProps.md).[`isChatDbLidMigrated`](../interfaces/IClientPairingProps.md#ischatdblidmigrated)

***

### isSyncdPureLidSession?

> `optional` **isSyncdPureLidSession**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2008](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2008)

#### Implementation of

[`IClientPairingProps`](../interfaces/IClientPairingProps.md).[`isSyncdPureLidSession`](../interfaces/IClientPairingProps.md#issyncdpurelidsession)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:2014](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2014)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`ClientPairingProps`](ClientPairingProps.md)

Defined in: [WAProto/index.d.ts:2009](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2009)

#### Parameters

##### properties?

[`IClientPairingProps`](../interfaces/IClientPairingProps.md)

#### Returns

[`ClientPairingProps`](ClientPairingProps.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`ClientPairingProps`](ClientPairingProps.md)

Defined in: [WAProto/index.d.ts:2011](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2011)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`ClientPairingProps`](ClientPairingProps.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:2010](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2010)

#### Parameters

##### m

[`IClientPairingProps`](../interfaces/IClientPairingProps.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`ClientPairingProps`](ClientPairingProps.md)

Defined in: [WAProto/index.d.ts:2012](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2012)

#### Parameters

##### d

#### Returns

[`ClientPairingProps`](ClientPairingProps.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:2015](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2015)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:2013](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2013)

#### Parameters

##### m

[`ClientPairingProps`](ClientPairingProps.md)

##### o?

`IConversionOptions`

#### Returns

`object`
