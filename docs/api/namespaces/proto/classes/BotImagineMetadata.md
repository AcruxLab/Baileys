# Class: BotImagineMetadata

Defined in: [WAProto/index.d.ts:874](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L874)

## Implements

- [`IBotImagineMetadata`](../interfaces/IBotImagineMetadata.md)

## Constructors

### new BotImagineMetadata()

> **new BotImagineMetadata**(`p`?): [`BotImagineMetadata`](BotImagineMetadata.md)

Defined in: [WAProto/index.d.ts:875](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L875)

#### Parameters

##### p?

[`IBotImagineMetadata`](../interfaces/IBotImagineMetadata.md)

#### Returns

[`BotImagineMetadata`](BotImagineMetadata.md)

## Properties

### imagineType?

> `optional` **imagineType**: `null` \| [`ImagineType`](../namespaces/BotImagineMetadata/enumerations/ImagineType.md)

Defined in: [WAProto/index.d.ts:876](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L876)

#### Implementation of

[`IBotImagineMetadata`](../interfaces/IBotImagineMetadata.md).[`imagineType`](../interfaces/IBotImagineMetadata.md#imaginetype)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:882](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L882)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotImagineMetadata`](BotImagineMetadata.md)

Defined in: [WAProto/index.d.ts:877](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L877)

#### Parameters

##### properties?

[`IBotImagineMetadata`](../interfaces/IBotImagineMetadata.md)

#### Returns

[`BotImagineMetadata`](BotImagineMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotImagineMetadata`](BotImagineMetadata.md)

Defined in: [WAProto/index.d.ts:879](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L879)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotImagineMetadata`](BotImagineMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:878](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L878)

#### Parameters

##### m

[`IBotImagineMetadata`](../interfaces/IBotImagineMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotImagineMetadata`](BotImagineMetadata.md)

Defined in: [WAProto/index.d.ts:880](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L880)

#### Parameters

##### d

#### Returns

[`BotImagineMetadata`](BotImagineMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:883](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L883)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:881](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L881)

#### Parameters

##### m

[`BotImagineMetadata`](BotImagineMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
