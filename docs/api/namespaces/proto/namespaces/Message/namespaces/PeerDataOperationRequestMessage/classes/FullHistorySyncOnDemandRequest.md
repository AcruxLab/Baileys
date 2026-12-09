# Class: FullHistorySyncOnDemandRequest

Defined in: [WAProto/index.d.ts:6703](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6703)

## Implements

- [`IFullHistorySyncOnDemandRequest`](../interfaces/IFullHistorySyncOnDemandRequest.md)

## Constructors

### new FullHistorySyncOnDemandRequest()

> **new FullHistorySyncOnDemandRequest**(`p`?): [`FullHistorySyncOnDemandRequest`](FullHistorySyncOnDemandRequest.md)

Defined in: [WAProto/index.d.ts:6704](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6704)

#### Parameters

##### p?

[`IFullHistorySyncOnDemandRequest`](../interfaces/IFullHistorySyncOnDemandRequest.md)

#### Returns

[`FullHistorySyncOnDemandRequest`](FullHistorySyncOnDemandRequest.md)

## Properties

### historySyncConfig?

> `optional` **historySyncConfig**: `null` \| [`IHistorySyncConfig`](../../../../DeviceProps/interfaces/IHistorySyncConfig.md)

Defined in: [WAProto/index.d.ts:6706](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6706)

#### Implementation of

[`IFullHistorySyncOnDemandRequest`](../interfaces/IFullHistorySyncOnDemandRequest.md).[`historySyncConfig`](../interfaces/IFullHistorySyncOnDemandRequest.md#historysyncconfig)

***

### requestMetadata?

> `optional` **requestMetadata**: `null` \| [`IFullHistorySyncOnDemandRequestMetadata`](../../../interfaces/IFullHistorySyncOnDemandRequestMetadata.md)

Defined in: [WAProto/index.d.ts:6705](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6705)

#### Implementation of

[`IFullHistorySyncOnDemandRequest`](../interfaces/IFullHistorySyncOnDemandRequest.md).[`requestMetadata`](../interfaces/IFullHistorySyncOnDemandRequest.md#requestmetadata)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6712](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6712)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`FullHistorySyncOnDemandRequest`](FullHistorySyncOnDemandRequest.md)

Defined in: [WAProto/index.d.ts:6707](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6707)

#### Parameters

##### properties?

[`IFullHistorySyncOnDemandRequest`](../interfaces/IFullHistorySyncOnDemandRequest.md)

#### Returns

[`FullHistorySyncOnDemandRequest`](FullHistorySyncOnDemandRequest.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`FullHistorySyncOnDemandRequest`](FullHistorySyncOnDemandRequest.md)

Defined in: [WAProto/index.d.ts:6709](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6709)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`FullHistorySyncOnDemandRequest`](FullHistorySyncOnDemandRequest.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6708](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6708)

#### Parameters

##### m

[`IFullHistorySyncOnDemandRequest`](../interfaces/IFullHistorySyncOnDemandRequest.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`FullHistorySyncOnDemandRequest`](FullHistorySyncOnDemandRequest.md)

Defined in: [WAProto/index.d.ts:6710](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6710)

#### Parameters

##### d

#### Returns

[`FullHistorySyncOnDemandRequest`](FullHistorySyncOnDemandRequest.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6713](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6713)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6711](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6711)

#### Parameters

##### m

[`FullHistorySyncOnDemandRequest`](FullHistorySyncOnDemandRequest.md)

##### o?

`IConversionOptions`

#### Returns

`object`
