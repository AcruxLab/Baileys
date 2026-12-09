# Class: SyncDCollectionFatalRecoveryRequest

Defined in: [WAProto/index.d.ts:6797](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6797)

## Implements

- [`ISyncDCollectionFatalRecoveryRequest`](../interfaces/ISyncDCollectionFatalRecoveryRequest.md)

## Constructors

### new SyncDCollectionFatalRecoveryRequest()

> **new SyncDCollectionFatalRecoveryRequest**(`p`?): [`SyncDCollectionFatalRecoveryRequest`](SyncDCollectionFatalRecoveryRequest.md)

Defined in: [WAProto/index.d.ts:6798](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6798)

#### Parameters

##### p?

[`ISyncDCollectionFatalRecoveryRequest`](../interfaces/ISyncDCollectionFatalRecoveryRequest.md)

#### Returns

[`SyncDCollectionFatalRecoveryRequest`](SyncDCollectionFatalRecoveryRequest.md)

## Properties

### collectionName?

> `optional` **collectionName**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6799](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6799)

#### Implementation of

[`ISyncDCollectionFatalRecoveryRequest`](../interfaces/ISyncDCollectionFatalRecoveryRequest.md).[`collectionName`](../interfaces/ISyncDCollectionFatalRecoveryRequest.md#collectionname)

***

### timestamp?

> `optional` **timestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:6800](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6800)

#### Implementation of

[`ISyncDCollectionFatalRecoveryRequest`](../interfaces/ISyncDCollectionFatalRecoveryRequest.md).[`timestamp`](../interfaces/ISyncDCollectionFatalRecoveryRequest.md#timestamp)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6806](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6806)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`SyncDCollectionFatalRecoveryRequest`](SyncDCollectionFatalRecoveryRequest.md)

Defined in: [WAProto/index.d.ts:6801](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6801)

#### Parameters

##### properties?

[`ISyncDCollectionFatalRecoveryRequest`](../interfaces/ISyncDCollectionFatalRecoveryRequest.md)

#### Returns

[`SyncDCollectionFatalRecoveryRequest`](SyncDCollectionFatalRecoveryRequest.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`SyncDCollectionFatalRecoveryRequest`](SyncDCollectionFatalRecoveryRequest.md)

Defined in: [WAProto/index.d.ts:6803](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6803)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`SyncDCollectionFatalRecoveryRequest`](SyncDCollectionFatalRecoveryRequest.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6802](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6802)

#### Parameters

##### m

[`ISyncDCollectionFatalRecoveryRequest`](../interfaces/ISyncDCollectionFatalRecoveryRequest.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`SyncDCollectionFatalRecoveryRequest`](SyncDCollectionFatalRecoveryRequest.md)

Defined in: [WAProto/index.d.ts:6804](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6804)

#### Parameters

##### d

#### Returns

[`SyncDCollectionFatalRecoveryRequest`](SyncDCollectionFatalRecoveryRequest.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6807](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6807)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6805](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6805)

#### Parameters

##### m

[`SyncDCollectionFatalRecoveryRequest`](SyncDCollectionFatalRecoveryRequest.md)

##### o?

`IConversionOptions`

#### Returns

`object`
