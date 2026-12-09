# Class: DataSharingContext

Defined in: [WAProto/index.d.ts:2659](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2659)

## Implements

- [`IDataSharingContext`](../interfaces/IDataSharingContext.md)

## Constructors

### new DataSharingContext()

> **new DataSharingContext**(`p`?): [`DataSharingContext`](DataSharingContext.md)

Defined in: [WAProto/index.d.ts:2660](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2660)

#### Parameters

##### p?

[`IDataSharingContext`](../interfaces/IDataSharingContext.md)

#### Returns

[`DataSharingContext`](DataSharingContext.md)

## Properties

### encryptedSignalTokenConsented?

> `optional` **encryptedSignalTokenConsented**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2662](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2662)

#### Implementation of

[`IDataSharingContext`](../interfaces/IDataSharingContext.md).[`encryptedSignalTokenConsented`](../interfaces/IDataSharingContext.md#encryptedsignaltokenconsented)

***

### parameters

> **parameters**: [`IParameters`](../namespaces/DataSharingContext/interfaces/IParameters.md)[]

Defined in: [WAProto/index.d.ts:2663](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2663)

#### Implementation of

[`IDataSharingContext`](../interfaces/IDataSharingContext.md).[`parameters`](../interfaces/IDataSharingContext.md#parameters)

***

### showMmDisclosure?

> `optional` **showMmDisclosure**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2661](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2661)

#### Implementation of

[`IDataSharingContext`](../interfaces/IDataSharingContext.md).[`showMmDisclosure`](../interfaces/IDataSharingContext.md#showmmdisclosure)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:2669](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2669)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`DataSharingContext`](DataSharingContext.md)

Defined in: [WAProto/index.d.ts:2664](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2664)

#### Parameters

##### properties?

[`IDataSharingContext`](../interfaces/IDataSharingContext.md)

#### Returns

[`DataSharingContext`](DataSharingContext.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`DataSharingContext`](DataSharingContext.md)

Defined in: [WAProto/index.d.ts:2666](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2666)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`DataSharingContext`](DataSharingContext.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:2665](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2665)

#### Parameters

##### m

[`IDataSharingContext`](../interfaces/IDataSharingContext.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`DataSharingContext`](DataSharingContext.md)

Defined in: [WAProto/index.d.ts:2667](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2667)

#### Parameters

##### d

#### Returns

[`DataSharingContext`](DataSharingContext.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:2670](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2670)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:2668](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2668)

#### Parameters

##### m

[`DataSharingContext`](DataSharingContext.md)

##### o?

`IConversionOptions`

#### Returns

`object`
