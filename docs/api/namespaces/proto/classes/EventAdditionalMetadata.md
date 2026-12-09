# Class: EventAdditionalMetadata

Defined in: [WAProto/index.d.ts:3392](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3392)

## Implements

- [`IEventAdditionalMetadata`](../interfaces/IEventAdditionalMetadata.md)

## Constructors

### new EventAdditionalMetadata()

> **new EventAdditionalMetadata**(`p`?): [`EventAdditionalMetadata`](EventAdditionalMetadata.md)

Defined in: [WAProto/index.d.ts:3393](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3393)

#### Parameters

##### p?

[`IEventAdditionalMetadata`](../interfaces/IEventAdditionalMetadata.md)

#### Returns

[`EventAdditionalMetadata`](EventAdditionalMetadata.md)

## Properties

### isStale?

> `optional` **isStale**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:3394](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3394)

#### Implementation of

[`IEventAdditionalMetadata`](../interfaces/IEventAdditionalMetadata.md).[`isStale`](../interfaces/IEventAdditionalMetadata.md#isstale)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3400](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3400)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`EventAdditionalMetadata`](EventAdditionalMetadata.md)

Defined in: [WAProto/index.d.ts:3395](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3395)

#### Parameters

##### properties?

[`IEventAdditionalMetadata`](../interfaces/IEventAdditionalMetadata.md)

#### Returns

[`EventAdditionalMetadata`](EventAdditionalMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`EventAdditionalMetadata`](EventAdditionalMetadata.md)

Defined in: [WAProto/index.d.ts:3397](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3397)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`EventAdditionalMetadata`](EventAdditionalMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3396](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3396)

#### Parameters

##### m

[`IEventAdditionalMetadata`](../interfaces/IEventAdditionalMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`EventAdditionalMetadata`](EventAdditionalMetadata.md)

Defined in: [WAProto/index.d.ts:3398](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3398)

#### Parameters

##### d

#### Returns

[`EventAdditionalMetadata`](EventAdditionalMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3401](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3401)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3399](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3399)

#### Parameters

##### m

[`EventAdditionalMetadata`](EventAdditionalMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
