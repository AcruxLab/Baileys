# Class: AlbumMessage

Defined in: [WAProto/index.d.ts:4411](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4411)

## Implements

- [`IAlbumMessage`](../interfaces/IAlbumMessage.md)

## Constructors

### new AlbumMessage()

> **new AlbumMessage**(`p`?): [`AlbumMessage`](AlbumMessage.md)

Defined in: [WAProto/index.d.ts:4412](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4412)

#### Parameters

##### p?

[`IAlbumMessage`](../interfaces/IAlbumMessage.md)

#### Returns

[`AlbumMessage`](AlbumMessage.md)

## Properties

### contextInfo?

> `optional` **contextInfo**: `null` \| [`IContextInfo`](../../../interfaces/IContextInfo.md)

Defined in: [WAProto/index.d.ts:4415](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4415)

#### Implementation of

[`IAlbumMessage`](../interfaces/IAlbumMessage.md).[`contextInfo`](../interfaces/IAlbumMessage.md#contextinfo)

***

### expectedImageCount?

> `optional` **expectedImageCount**: `null` \| `number`

Defined in: [WAProto/index.d.ts:4413](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4413)

#### Implementation of

[`IAlbumMessage`](../interfaces/IAlbumMessage.md).[`expectedImageCount`](../interfaces/IAlbumMessage.md#expectedimagecount)

***

### expectedVideoCount?

> `optional` **expectedVideoCount**: `null` \| `number`

Defined in: [WAProto/index.d.ts:4414](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4414)

#### Implementation of

[`IAlbumMessage`](../interfaces/IAlbumMessage.md).[`expectedVideoCount`](../interfaces/IAlbumMessage.md#expectedvideocount)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4421](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4421)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AlbumMessage`](AlbumMessage.md)

Defined in: [WAProto/index.d.ts:4416](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4416)

#### Parameters

##### properties?

[`IAlbumMessage`](../interfaces/IAlbumMessage.md)

#### Returns

[`AlbumMessage`](AlbumMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AlbumMessage`](AlbumMessage.md)

Defined in: [WAProto/index.d.ts:4418](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4418)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AlbumMessage`](AlbumMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4417](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4417)

#### Parameters

##### m

[`IAlbumMessage`](../interfaces/IAlbumMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AlbumMessage`](AlbumMessage.md)

Defined in: [WAProto/index.d.ts:4419](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4419)

#### Parameters

##### d

#### Returns

[`AlbumMessage`](AlbumMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4422](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4422)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4420](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4420)

#### Parameters

##### m

[`AlbumMessage`](AlbumMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
