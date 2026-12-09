# Class: FavoritesAction

Defined in: [WAProto/index.d.ts:10141](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10141)

## Implements

- [`IFavoritesAction`](../interfaces/IFavoritesAction.md)

## Constructors

### new FavoritesAction()

> **new FavoritesAction**(`p`?): [`FavoritesAction`](FavoritesAction.md)

Defined in: [WAProto/index.d.ts:10142](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10142)

#### Parameters

##### p?

[`IFavoritesAction`](../interfaces/IFavoritesAction.md)

#### Returns

[`FavoritesAction`](FavoritesAction.md)

## Properties

### favorites

> **favorites**: [`IFavorite`](../namespaces/FavoritesAction/interfaces/IFavorite.md)[]

Defined in: [WAProto/index.d.ts:10143](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10143)

#### Implementation of

[`IFavoritesAction`](../interfaces/IFavoritesAction.md).[`favorites`](../interfaces/IFavoritesAction.md#favorites)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10149](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10149)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`FavoritesAction`](FavoritesAction.md)

Defined in: [WAProto/index.d.ts:10144](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10144)

#### Parameters

##### properties?

[`IFavoritesAction`](../interfaces/IFavoritesAction.md)

#### Returns

[`FavoritesAction`](FavoritesAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`FavoritesAction`](FavoritesAction.md)

Defined in: [WAProto/index.d.ts:10146](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10146)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`FavoritesAction`](FavoritesAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10145](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10145)

#### Parameters

##### m

[`IFavoritesAction`](../interfaces/IFavoritesAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`FavoritesAction`](FavoritesAction.md)

Defined in: [WAProto/index.d.ts:10147](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10147)

#### Parameters

##### d

#### Returns

[`FavoritesAction`](FavoritesAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10150](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10150)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10148](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10148)

#### Parameters

##### m

[`FavoritesAction`](FavoritesAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
