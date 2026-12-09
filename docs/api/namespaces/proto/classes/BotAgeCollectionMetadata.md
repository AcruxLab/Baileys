# Class: BotAgeCollectionMetadata

Defined in: [WAProto/index.d.ts:775](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L775)

## Implements

- [`IBotAgeCollectionMetadata`](../interfaces/IBotAgeCollectionMetadata.md)

## Constructors

### new BotAgeCollectionMetadata()

> **new BotAgeCollectionMetadata**(`p`?): [`BotAgeCollectionMetadata`](BotAgeCollectionMetadata.md)

Defined in: [WAProto/index.d.ts:776](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L776)

#### Parameters

##### p?

[`IBotAgeCollectionMetadata`](../interfaces/IBotAgeCollectionMetadata.md)

#### Returns

[`BotAgeCollectionMetadata`](BotAgeCollectionMetadata.md)

## Properties

### ageCollectionEligible?

> `optional` **ageCollectionEligible**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:777](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L777)

#### Implementation of

[`IBotAgeCollectionMetadata`](../interfaces/IBotAgeCollectionMetadata.md).[`ageCollectionEligible`](../interfaces/IBotAgeCollectionMetadata.md#agecollectioneligible)

***

### shouldTriggerAgeCollectionOnClient?

> `optional` **shouldTriggerAgeCollectionOnClient**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:778](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L778)

#### Implementation of

[`IBotAgeCollectionMetadata`](../interfaces/IBotAgeCollectionMetadata.md).[`shouldTriggerAgeCollectionOnClient`](../interfaces/IBotAgeCollectionMetadata.md#shouldtriggeragecollectiononclient)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:784](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L784)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotAgeCollectionMetadata`](BotAgeCollectionMetadata.md)

Defined in: [WAProto/index.d.ts:779](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L779)

#### Parameters

##### properties?

[`IBotAgeCollectionMetadata`](../interfaces/IBotAgeCollectionMetadata.md)

#### Returns

[`BotAgeCollectionMetadata`](BotAgeCollectionMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotAgeCollectionMetadata`](BotAgeCollectionMetadata.md)

Defined in: [WAProto/index.d.ts:781](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L781)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotAgeCollectionMetadata`](BotAgeCollectionMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:780](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L780)

#### Parameters

##### m

[`IBotAgeCollectionMetadata`](../interfaces/IBotAgeCollectionMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotAgeCollectionMetadata`](BotAgeCollectionMetadata.md)

Defined in: [WAProto/index.d.ts:782](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L782)

#### Parameters

##### d

#### Returns

[`BotAgeCollectionMetadata`](BotAgeCollectionMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:785](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L785)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:783](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L783)

#### Parameters

##### m

[`BotAgeCollectionMetadata`](BotAgeCollectionMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
