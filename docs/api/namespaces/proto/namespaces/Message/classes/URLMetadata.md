# Class: URLMetadata

Defined in: [WAProto/index.d.ts:7974](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7974)

## Implements

- [`IURLMetadata`](../interfaces/IURLMetadata.md)

## Constructors

### new URLMetadata()

> **new URLMetadata**(`p`?): [`URLMetadata`](URLMetadata.md)

Defined in: [WAProto/index.d.ts:7975](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7975)

#### Parameters

##### p?

[`IURLMetadata`](../interfaces/IURLMetadata.md)

#### Returns

[`URLMetadata`](URLMetadata.md)

## Properties

### fbExperimentId?

> `optional` **fbExperimentId**: `null` \| `number`

Defined in: [WAProto/index.d.ts:7976](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7976)

#### Implementation of

[`IURLMetadata`](../interfaces/IURLMetadata.md).[`fbExperimentId`](../interfaces/IURLMetadata.md#fbexperimentid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:7982](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7982)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`URLMetadata`](URLMetadata.md)

Defined in: [WAProto/index.d.ts:7977](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7977)

#### Parameters

##### properties?

[`IURLMetadata`](../interfaces/IURLMetadata.md)

#### Returns

[`URLMetadata`](URLMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`URLMetadata`](URLMetadata.md)

Defined in: [WAProto/index.d.ts:7979](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7979)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`URLMetadata`](URLMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:7978](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7978)

#### Parameters

##### m

[`IURLMetadata`](../interfaces/IURLMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`URLMetadata`](URLMetadata.md)

Defined in: [WAProto/index.d.ts:7980](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7980)

#### Parameters

##### d

#### Returns

[`URLMetadata`](URLMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:7983](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7983)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:7981](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7981)

#### Parameters

##### m

[`URLMetadata`](URLMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
