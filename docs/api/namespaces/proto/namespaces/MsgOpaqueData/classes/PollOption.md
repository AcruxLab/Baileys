# Class: PollOption

Defined in: [WAProto/index.d.ts:8407](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8407)

## Implements

- [`IPollOption`](../interfaces/IPollOption.md)

## Constructors

### new PollOption()

> **new PollOption**(`p`?): [`PollOption`](PollOption.md)

Defined in: [WAProto/index.d.ts:8408](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8408)

#### Parameters

##### p?

[`IPollOption`](../interfaces/IPollOption.md)

#### Returns

[`PollOption`](PollOption.md)

## Properties

### hash?

> `optional` **hash**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8410](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8410)

#### Implementation of

[`IPollOption`](../interfaces/IPollOption.md).[`hash`](../interfaces/IPollOption.md#hash)

***

### name?

> `optional` **name**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8409](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8409)

#### Implementation of

[`IPollOption`](../interfaces/IPollOption.md).[`name`](../interfaces/IPollOption.md#name)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:8416](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8416)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PollOption`](PollOption.md)

Defined in: [WAProto/index.d.ts:8411](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8411)

#### Parameters

##### properties?

[`IPollOption`](../interfaces/IPollOption.md)

#### Returns

[`PollOption`](PollOption.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PollOption`](PollOption.md)

Defined in: [WAProto/index.d.ts:8413](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8413)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PollOption`](PollOption.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:8412](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8412)

#### Parameters

##### m

[`IPollOption`](../interfaces/IPollOption.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PollOption`](PollOption.md)

Defined in: [WAProto/index.d.ts:8414](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8414)

#### Parameters

##### d

#### Returns

[`PollOption`](PollOption.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:8417](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8417)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:8415](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8415)

#### Parameters

##### m

[`PollOption`](PollOption.md)

##### o?

`IConversionOptions`

#### Returns

`object`
