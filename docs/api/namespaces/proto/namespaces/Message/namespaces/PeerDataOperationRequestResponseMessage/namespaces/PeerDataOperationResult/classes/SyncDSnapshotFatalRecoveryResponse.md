# Class: SyncDSnapshotFatalRecoveryResponse

Defined in: [WAProto/index.d.ts:6989](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6989)

## Implements

- [`ISyncDSnapshotFatalRecoveryResponse`](../interfaces/ISyncDSnapshotFatalRecoveryResponse.md)

## Constructors

### new SyncDSnapshotFatalRecoveryResponse()

> **new SyncDSnapshotFatalRecoveryResponse**(`p`?): [`SyncDSnapshotFatalRecoveryResponse`](SyncDSnapshotFatalRecoveryResponse.md)

Defined in: [WAProto/index.d.ts:6990](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6990)

#### Parameters

##### p?

[`ISyncDSnapshotFatalRecoveryResponse`](../interfaces/ISyncDSnapshotFatalRecoveryResponse.md)

#### Returns

[`SyncDSnapshotFatalRecoveryResponse`](SyncDSnapshotFatalRecoveryResponse.md)

## Properties

### collectionSnapshot?

> `optional` **collectionSnapshot**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:6991](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6991)

#### Implementation of

[`ISyncDSnapshotFatalRecoveryResponse`](../interfaces/ISyncDSnapshotFatalRecoveryResponse.md).[`collectionSnapshot`](../interfaces/ISyncDSnapshotFatalRecoveryResponse.md#collectionsnapshot)

***

### isCompressed?

> `optional` **isCompressed**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:6992](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6992)

#### Implementation of

[`ISyncDSnapshotFatalRecoveryResponse`](../interfaces/ISyncDSnapshotFatalRecoveryResponse.md).[`isCompressed`](../interfaces/ISyncDSnapshotFatalRecoveryResponse.md#iscompressed)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6998](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6998)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`SyncDSnapshotFatalRecoveryResponse`](SyncDSnapshotFatalRecoveryResponse.md)

Defined in: [WAProto/index.d.ts:6993](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6993)

#### Parameters

##### properties?

[`ISyncDSnapshotFatalRecoveryResponse`](../interfaces/ISyncDSnapshotFatalRecoveryResponse.md)

#### Returns

[`SyncDSnapshotFatalRecoveryResponse`](SyncDSnapshotFatalRecoveryResponse.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`SyncDSnapshotFatalRecoveryResponse`](SyncDSnapshotFatalRecoveryResponse.md)

Defined in: [WAProto/index.d.ts:6995](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6995)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`SyncDSnapshotFatalRecoveryResponse`](SyncDSnapshotFatalRecoveryResponse.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6994](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6994)

#### Parameters

##### m

[`ISyncDSnapshotFatalRecoveryResponse`](../interfaces/ISyncDSnapshotFatalRecoveryResponse.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`SyncDSnapshotFatalRecoveryResponse`](SyncDSnapshotFatalRecoveryResponse.md)

Defined in: [WAProto/index.d.ts:6996](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6996)

#### Parameters

##### d

#### Returns

[`SyncDSnapshotFatalRecoveryResponse`](SyncDSnapshotFatalRecoveryResponse.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6999](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6999)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6997](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6997)

#### Parameters

##### m

[`SyncDSnapshotFatalRecoveryResponse`](SyncDSnapshotFatalRecoveryResponse.md)

##### o?

`IConversionOptions`

#### Returns

`object`
