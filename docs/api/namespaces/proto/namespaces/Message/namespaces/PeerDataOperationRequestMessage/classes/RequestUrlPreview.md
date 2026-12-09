# Class: RequestUrlPreview

Defined in: [WAProto/index.d.ts:6779](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6779)

## Implements

- [`IRequestUrlPreview`](../interfaces/IRequestUrlPreview.md)

## Constructors

### new RequestUrlPreview()

> **new RequestUrlPreview**(`p`?): [`RequestUrlPreview`](RequestUrlPreview.md)

Defined in: [WAProto/index.d.ts:6780](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6780)

#### Parameters

##### p?

[`IRequestUrlPreview`](../interfaces/IRequestUrlPreview.md)

#### Returns

[`RequestUrlPreview`](RequestUrlPreview.md)

## Properties

### includeHqThumbnail?

> `optional` **includeHqThumbnail**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:6782](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6782)

#### Implementation of

[`IRequestUrlPreview`](../interfaces/IRequestUrlPreview.md).[`includeHqThumbnail`](../interfaces/IRequestUrlPreview.md#includehqthumbnail)

***

### url?

> `optional` **url**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6781](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6781)

#### Implementation of

[`IRequestUrlPreview`](../interfaces/IRequestUrlPreview.md).[`url`](../interfaces/IRequestUrlPreview.md#url)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6788](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6788)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`RequestUrlPreview`](RequestUrlPreview.md)

Defined in: [WAProto/index.d.ts:6783](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6783)

#### Parameters

##### properties?

[`IRequestUrlPreview`](../interfaces/IRequestUrlPreview.md)

#### Returns

[`RequestUrlPreview`](RequestUrlPreview.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`RequestUrlPreview`](RequestUrlPreview.md)

Defined in: [WAProto/index.d.ts:6785](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6785)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`RequestUrlPreview`](RequestUrlPreview.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6784](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6784)

#### Parameters

##### m

[`IRequestUrlPreview`](../interfaces/IRequestUrlPreview.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`RequestUrlPreview`](RequestUrlPreview.md)

Defined in: [WAProto/index.d.ts:6786](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6786)

#### Parameters

##### d

#### Returns

[`RequestUrlPreview`](RequestUrlPreview.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6789](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6789)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6787](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6787)

#### Parameters

##### m

[`RequestUrlPreview`](RequestUrlPreview.md)

##### o?

`IConversionOptions`

#### Returns

`object`
