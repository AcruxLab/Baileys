# Class: UTMInfo

Defined in: [WAProto/index.d.ts:2883](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2883)

## Implements

- [`IUTMInfo`](../interfaces/IUTMInfo.md)

## Constructors

### new UTMInfo()

> **new UTMInfo**(`p`?): [`UTMInfo`](UTMInfo.md)

Defined in: [WAProto/index.d.ts:2884](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2884)

#### Parameters

##### p?

[`IUTMInfo`](../interfaces/IUTMInfo.md)

#### Returns

[`UTMInfo`](UTMInfo.md)

## Properties

### utmCampaign?

> `optional` **utmCampaign**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2886](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2886)

#### Implementation of

[`IUTMInfo`](../interfaces/IUTMInfo.md).[`utmCampaign`](../interfaces/IUTMInfo.md#utmcampaign)

***

### utmSource?

> `optional` **utmSource**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2885](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2885)

#### Implementation of

[`IUTMInfo`](../interfaces/IUTMInfo.md).[`utmSource`](../interfaces/IUTMInfo.md#utmsource)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:2892](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2892)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`UTMInfo`](UTMInfo.md)

Defined in: [WAProto/index.d.ts:2887](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2887)

#### Parameters

##### properties?

[`IUTMInfo`](../interfaces/IUTMInfo.md)

#### Returns

[`UTMInfo`](UTMInfo.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`UTMInfo`](UTMInfo.md)

Defined in: [WAProto/index.d.ts:2889](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2889)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`UTMInfo`](UTMInfo.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:2888](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2888)

#### Parameters

##### m

[`IUTMInfo`](../interfaces/IUTMInfo.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`UTMInfo`](UTMInfo.md)

Defined in: [WAProto/index.d.ts:2890](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2890)

#### Parameters

##### d

#### Returns

[`UTMInfo`](UTMInfo.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:2893](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2893)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:2891](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2891)

#### Parameters

##### m

[`UTMInfo`](UTMInfo.md)

##### o?

`IConversionOptions`

#### Returns

`object`
