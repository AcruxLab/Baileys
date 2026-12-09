# Class: ShopMessage

Defined in: [WAProto/index.d.ts:5954](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5954)

## Implements

- [`IShopMessage`](../interfaces/IShopMessage.md)

## Constructors

### new ShopMessage()

> **new ShopMessage**(`p`?): [`ShopMessage`](ShopMessage.md)

Defined in: [WAProto/index.d.ts:5955](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5955)

#### Parameters

##### p?

[`IShopMessage`](../interfaces/IShopMessage.md)

#### Returns

[`ShopMessage`](ShopMessage.md)

## Properties

### id?

> `optional` **id**: `null` \| `string`

Defined in: [WAProto/index.d.ts:5956](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5956)

#### Implementation of

[`IShopMessage`](../interfaces/IShopMessage.md).[`id`](../interfaces/IShopMessage.md#id)

***

### messageVersion?

> `optional` **messageVersion**: `null` \| `number`

Defined in: [WAProto/index.d.ts:5958](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5958)

#### Implementation of

[`IShopMessage`](../interfaces/IShopMessage.md).[`messageVersion`](../interfaces/IShopMessage.md#messageversion)

***

### surface?

> `optional` **surface**: `null` \| [`Surface`](../namespaces/ShopMessage/enumerations/Surface.md)

Defined in: [WAProto/index.d.ts:5957](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5957)

#### Implementation of

[`IShopMessage`](../interfaces/IShopMessage.md).[`surface`](../interfaces/IShopMessage.md#surface)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:5964](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5964)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`ShopMessage`](ShopMessage.md)

Defined in: [WAProto/index.d.ts:5959](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5959)

#### Parameters

##### properties?

[`IShopMessage`](../interfaces/IShopMessage.md)

#### Returns

[`ShopMessage`](ShopMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`ShopMessage`](ShopMessage.md)

Defined in: [WAProto/index.d.ts:5961](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5961)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`ShopMessage`](ShopMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:5960](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5960)

#### Parameters

##### m

[`IShopMessage`](../interfaces/IShopMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`ShopMessage`](ShopMessage.md)

Defined in: [WAProto/index.d.ts:5962](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5962)

#### Parameters

##### d

#### Returns

[`ShopMessage`](ShopMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:5965](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5965)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:5963](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5963)

#### Parameters

##### m

[`ShopMessage`](ShopMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
