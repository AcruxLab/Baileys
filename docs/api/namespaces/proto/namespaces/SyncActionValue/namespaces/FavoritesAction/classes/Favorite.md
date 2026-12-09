# Class: Favorite

Defined in: [WAProto/index.d.ts:10159](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10159)

## Implements

- [`IFavorite`](../interfaces/IFavorite.md)

## Constructors

### new Favorite()

> **new Favorite**(`p`?): [`Favorite`](Favorite.md)

Defined in: [WAProto/index.d.ts:10160](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10160)

#### Parameters

##### p?

[`IFavorite`](../interfaces/IFavorite.md)

#### Returns

[`Favorite`](Favorite.md)

## Properties

### id?

> `optional` **id**: `null` \| `string`

Defined in: [WAProto/index.d.ts:10161](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10161)

#### Implementation of

[`IFavorite`](../interfaces/IFavorite.md).[`id`](../interfaces/IFavorite.md#id)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10167](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10167)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Favorite`](Favorite.md)

Defined in: [WAProto/index.d.ts:10162](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10162)

#### Parameters

##### properties?

[`IFavorite`](../interfaces/IFavorite.md)

#### Returns

[`Favorite`](Favorite.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Favorite`](Favorite.md)

Defined in: [WAProto/index.d.ts:10164](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10164)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Favorite`](Favorite.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10163](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10163)

#### Parameters

##### m

[`IFavorite`](../interfaces/IFavorite.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Favorite`](Favorite.md)

Defined in: [WAProto/index.d.ts:10165](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10165)

#### Parameters

##### d

#### Returns

[`Favorite`](Favorite.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10168](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10168)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10166](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10166)

#### Parameters

##### m

[`Favorite`](Favorite.md)

##### o?

`IConversionOptions`

#### Returns

`object`
