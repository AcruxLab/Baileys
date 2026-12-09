# Class: BotSourceItem

Defined in: [WAProto/index.d.ts:1637](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1637)

## Implements

- [`IBotSourceItem`](../interfaces/IBotSourceItem.md)

## Constructors

### new BotSourceItem()

> **new BotSourceItem**(`p`?): [`BotSourceItem`](BotSourceItem.md)

Defined in: [WAProto/index.d.ts:1638](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1638)

#### Parameters

##### p?

[`IBotSourceItem`](../interfaces/IBotSourceItem.md)

#### Returns

[`BotSourceItem`](BotSourceItem.md)

## Properties

### citationNumber?

> `optional` **citationNumber**: `null` \| `number`

Defined in: [WAProto/index.d.ts:1644](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1644)

#### Implementation of

[`IBotSourceItem`](../interfaces/IBotSourceItem.md).[`citationNumber`](../interfaces/IBotSourceItem.md#citationnumber)

***

### faviconCdnUrl?

> `optional` **faviconCdnUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1643](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1643)

#### Implementation of

[`IBotSourceItem`](../interfaces/IBotSourceItem.md).[`faviconCdnUrl`](../interfaces/IBotSourceItem.md#faviconcdnurl)

***

### provider?

> `optional` **provider**: `null` \| [`SourceProvider`](../namespaces/BotSourceItem/enumerations/SourceProvider.md)

Defined in: [WAProto/index.d.ts:1639](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1639)

#### Implementation of

[`IBotSourceItem`](../interfaces/IBotSourceItem.md).[`provider`](../interfaces/IBotSourceItem.md#provider)

***

### sourceProviderUrl?

> `optional` **sourceProviderUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1641](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1641)

#### Implementation of

[`IBotSourceItem`](../interfaces/IBotSourceItem.md).[`sourceProviderUrl`](../interfaces/IBotSourceItem.md#sourceproviderurl)

***

### sourceQuery?

> `optional` **sourceQuery**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1642](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1642)

#### Implementation of

[`IBotSourceItem`](../interfaces/IBotSourceItem.md).[`sourceQuery`](../interfaces/IBotSourceItem.md#sourcequery)

***

### thumbnailCdnUrl?

> `optional` **thumbnailCdnUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1640](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1640)

#### Implementation of

[`IBotSourceItem`](../interfaces/IBotSourceItem.md).[`thumbnailCdnUrl`](../interfaces/IBotSourceItem.md#thumbnailcdnurl)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1650](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1650)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotSourceItem`](BotSourceItem.md)

Defined in: [WAProto/index.d.ts:1645](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1645)

#### Parameters

##### properties?

[`IBotSourceItem`](../interfaces/IBotSourceItem.md)

#### Returns

[`BotSourceItem`](BotSourceItem.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotSourceItem`](BotSourceItem.md)

Defined in: [WAProto/index.d.ts:1647](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1647)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotSourceItem`](BotSourceItem.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1646](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1646)

#### Parameters

##### m

[`IBotSourceItem`](../interfaces/IBotSourceItem.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotSourceItem`](BotSourceItem.md)

Defined in: [WAProto/index.d.ts:1648](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1648)

#### Parameters

##### d

#### Returns

[`BotSourceItem`](BotSourceItem.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1651](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1651)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1649](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1649)

#### Parameters

##### m

[`BotSourceItem`](BotSourceItem.md)

##### o?

`IConversionOptions`

#### Returns

`object`
