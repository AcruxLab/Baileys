# Class: FullHistorySyncOnDemandRequestResponse

Defined in: [WAProto/index.d.ts:6886](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6886)

## Implements

- [`IFullHistorySyncOnDemandRequestResponse`](../interfaces/IFullHistorySyncOnDemandRequestResponse.md)

## Constructors

### new FullHistorySyncOnDemandRequestResponse()

> **new FullHistorySyncOnDemandRequestResponse**(`p`?): [`FullHistorySyncOnDemandRequestResponse`](FullHistorySyncOnDemandRequestResponse.md)

Defined in: [WAProto/index.d.ts:6887](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6887)

#### Parameters

##### p?

[`IFullHistorySyncOnDemandRequestResponse`](../interfaces/IFullHistorySyncOnDemandRequestResponse.md)

#### Returns

[`FullHistorySyncOnDemandRequestResponse`](FullHistorySyncOnDemandRequestResponse.md)

## Properties

### requestMetadata?

> `optional` **requestMetadata**: `null` \| [`IFullHistorySyncOnDemandRequestMetadata`](../../../../../interfaces/IFullHistorySyncOnDemandRequestMetadata.md)

Defined in: [WAProto/index.d.ts:6888](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6888)

#### Implementation of

[`IFullHistorySyncOnDemandRequestResponse`](../interfaces/IFullHistorySyncOnDemandRequestResponse.md).[`requestMetadata`](../interfaces/IFullHistorySyncOnDemandRequestResponse.md#requestmetadata)

***

### responseCode?

> `optional` **responseCode**: `null` \| [`FullHistorySyncOnDemandResponseCode`](../enumerations/FullHistorySyncOnDemandResponseCode.md)

Defined in: [WAProto/index.d.ts:6889](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6889)

#### Implementation of

[`IFullHistorySyncOnDemandRequestResponse`](../interfaces/IFullHistorySyncOnDemandRequestResponse.md).[`responseCode`](../interfaces/IFullHistorySyncOnDemandRequestResponse.md#responsecode)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6895](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6895)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`FullHistorySyncOnDemandRequestResponse`](FullHistorySyncOnDemandRequestResponse.md)

Defined in: [WAProto/index.d.ts:6890](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6890)

#### Parameters

##### properties?

[`IFullHistorySyncOnDemandRequestResponse`](../interfaces/IFullHistorySyncOnDemandRequestResponse.md)

#### Returns

[`FullHistorySyncOnDemandRequestResponse`](FullHistorySyncOnDemandRequestResponse.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`FullHistorySyncOnDemandRequestResponse`](FullHistorySyncOnDemandRequestResponse.md)

Defined in: [WAProto/index.d.ts:6892](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6892)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`FullHistorySyncOnDemandRequestResponse`](FullHistorySyncOnDemandRequestResponse.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6891](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6891)

#### Parameters

##### m

[`IFullHistorySyncOnDemandRequestResponse`](../interfaces/IFullHistorySyncOnDemandRequestResponse.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`FullHistorySyncOnDemandRequestResponse`](FullHistorySyncOnDemandRequestResponse.md)

Defined in: [WAProto/index.d.ts:6893](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6893)

#### Parameters

##### d

#### Returns

[`FullHistorySyncOnDemandRequestResponse`](FullHistorySyncOnDemandRequestResponse.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6896](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6896)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6894](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6894)

#### Parameters

##### m

[`FullHistorySyncOnDemandRequestResponse`](FullHistorySyncOnDemandRequestResponse.md)

##### o?

`IConversionOptions`

#### Returns

`object`
