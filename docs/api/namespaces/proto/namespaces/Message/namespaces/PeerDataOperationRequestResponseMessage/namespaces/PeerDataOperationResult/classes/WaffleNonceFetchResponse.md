# Class: WaffleNonceFetchResponse

Defined in: [WAProto/index.d.ts:7007](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7007)

## Implements

- [`IWaffleNonceFetchResponse`](../interfaces/IWaffleNonceFetchResponse.md)

## Constructors

### new WaffleNonceFetchResponse()

> **new WaffleNonceFetchResponse**(`p`?): [`WaffleNonceFetchResponse`](WaffleNonceFetchResponse.md)

Defined in: [WAProto/index.d.ts:7008](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7008)

#### Parameters

##### p?

[`IWaffleNonceFetchResponse`](../interfaces/IWaffleNonceFetchResponse.md)

#### Returns

[`WaffleNonceFetchResponse`](WaffleNonceFetchResponse.md)

## Properties

### nonce?

> `optional` **nonce**: `null` \| `string`

Defined in: [WAProto/index.d.ts:7009](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7009)

#### Implementation of

[`IWaffleNonceFetchResponse`](../interfaces/IWaffleNonceFetchResponse.md).[`nonce`](../interfaces/IWaffleNonceFetchResponse.md#nonce)

***

### waEntFbid?

> `optional` **waEntFbid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:7010](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7010)

#### Implementation of

[`IWaffleNonceFetchResponse`](../interfaces/IWaffleNonceFetchResponse.md).[`waEntFbid`](../interfaces/IWaffleNonceFetchResponse.md#waentfbid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:7016](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7016)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`WaffleNonceFetchResponse`](WaffleNonceFetchResponse.md)

Defined in: [WAProto/index.d.ts:7011](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7011)

#### Parameters

##### properties?

[`IWaffleNonceFetchResponse`](../interfaces/IWaffleNonceFetchResponse.md)

#### Returns

[`WaffleNonceFetchResponse`](WaffleNonceFetchResponse.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`WaffleNonceFetchResponse`](WaffleNonceFetchResponse.md)

Defined in: [WAProto/index.d.ts:7013](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7013)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`WaffleNonceFetchResponse`](WaffleNonceFetchResponse.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:7012](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7012)

#### Parameters

##### m

[`IWaffleNonceFetchResponse`](../interfaces/IWaffleNonceFetchResponse.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`WaffleNonceFetchResponse`](WaffleNonceFetchResponse.md)

Defined in: [WAProto/index.d.ts:7014](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7014)

#### Parameters

##### d

#### Returns

[`WaffleNonceFetchResponse`](WaffleNonceFetchResponse.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:7017](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7017)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:7015](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7015)

#### Parameters

##### m

[`WaffleNonceFetchResponse`](WaffleNonceFetchResponse.md)

##### o?

`IConversionOptions`

#### Returns

`object`
