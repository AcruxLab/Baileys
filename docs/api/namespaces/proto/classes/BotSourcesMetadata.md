# Class: BotSourcesMetadata

Defined in: [WAProto/index.d.ts:1614](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1614)

## Implements

- [`IBotSourcesMetadata`](../interfaces/IBotSourcesMetadata.md)

## Constructors

### new BotSourcesMetadata()

> **new BotSourcesMetadata**(`p`?): [`BotSourcesMetadata`](BotSourcesMetadata.md)

Defined in: [WAProto/index.d.ts:1615](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1615)

#### Parameters

##### p?

[`IBotSourcesMetadata`](../interfaces/IBotSourcesMetadata.md)

#### Returns

[`BotSourcesMetadata`](BotSourcesMetadata.md)

## Properties

### sources

> **sources**: [`IBotSourceItem`](../namespaces/BotSourcesMetadata/interfaces/IBotSourceItem.md)[]

Defined in: [WAProto/index.d.ts:1616](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1616)

#### Implementation of

[`IBotSourcesMetadata`](../interfaces/IBotSourcesMetadata.md).[`sources`](../interfaces/IBotSourcesMetadata.md#sources)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1622](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1622)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotSourcesMetadata`](BotSourcesMetadata.md)

Defined in: [WAProto/index.d.ts:1617](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1617)

#### Parameters

##### properties?

[`IBotSourcesMetadata`](../interfaces/IBotSourcesMetadata.md)

#### Returns

[`BotSourcesMetadata`](BotSourcesMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotSourcesMetadata`](BotSourcesMetadata.md)

Defined in: [WAProto/index.d.ts:1619](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1619)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotSourcesMetadata`](BotSourcesMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1618](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1618)

#### Parameters

##### m

[`IBotSourcesMetadata`](../interfaces/IBotSourcesMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotSourcesMetadata`](BotSourcesMetadata.md)

Defined in: [WAProto/index.d.ts:1620](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1620)

#### Parameters

##### d

#### Returns

[`BotSourcesMetadata`](BotSourcesMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1623](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1623)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1621](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1621)

#### Parameters

##### m

[`BotSourcesMetadata`](BotSourcesMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
