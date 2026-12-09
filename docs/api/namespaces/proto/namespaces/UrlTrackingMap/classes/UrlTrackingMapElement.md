# Class: UrlTrackingMapElement

Defined in: [WAProto/index.d.ts:11272](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11272)

## Implements

- [`IUrlTrackingMapElement`](../interfaces/IUrlTrackingMapElement.md)

## Constructors

### new UrlTrackingMapElement()

> **new UrlTrackingMapElement**(`p`?): [`UrlTrackingMapElement`](UrlTrackingMapElement.md)

Defined in: [WAProto/index.d.ts:11273](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11273)

#### Parameters

##### p?

[`IUrlTrackingMapElement`](../interfaces/IUrlTrackingMapElement.md)

#### Returns

[`UrlTrackingMapElement`](UrlTrackingMapElement.md)

## Properties

### cardIndex?

> `optional` **cardIndex**: `null` \| `number`

Defined in: [WAProto/index.d.ts:11277](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11277)

#### Implementation of

[`IUrlTrackingMapElement`](../interfaces/IUrlTrackingMapElement.md).[`cardIndex`](../interfaces/IUrlTrackingMapElement.md#cardindex)

***

### consentedUsersUrl?

> `optional` **consentedUsersUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:11276](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11276)

#### Implementation of

[`IUrlTrackingMapElement`](../interfaces/IUrlTrackingMapElement.md).[`consentedUsersUrl`](../interfaces/IUrlTrackingMapElement.md#consentedusersurl)

***

### originalUrl?

> `optional` **originalUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:11274](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11274)

#### Implementation of

[`IUrlTrackingMapElement`](../interfaces/IUrlTrackingMapElement.md).[`originalUrl`](../interfaces/IUrlTrackingMapElement.md#originalurl)

***

### unconsentedUsersUrl?

> `optional` **unconsentedUsersUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:11275](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11275)

#### Implementation of

[`IUrlTrackingMapElement`](../interfaces/IUrlTrackingMapElement.md).[`unconsentedUsersUrl`](../interfaces/IUrlTrackingMapElement.md#unconsentedusersurl)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:11283](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11283)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`UrlTrackingMapElement`](UrlTrackingMapElement.md)

Defined in: [WAProto/index.d.ts:11278](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11278)

#### Parameters

##### properties?

[`IUrlTrackingMapElement`](../interfaces/IUrlTrackingMapElement.md)

#### Returns

[`UrlTrackingMapElement`](UrlTrackingMapElement.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`UrlTrackingMapElement`](UrlTrackingMapElement.md)

Defined in: [WAProto/index.d.ts:11280](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11280)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`UrlTrackingMapElement`](UrlTrackingMapElement.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:11279](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11279)

#### Parameters

##### m

[`IUrlTrackingMapElement`](../interfaces/IUrlTrackingMapElement.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`UrlTrackingMapElement`](UrlTrackingMapElement.md)

Defined in: [WAProto/index.d.ts:11281](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11281)

#### Parameters

##### d

#### Returns

[`UrlTrackingMapElement`](UrlTrackingMapElement.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:11284](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11284)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:11282](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11282)

#### Parameters

##### m

[`UrlTrackingMapElement`](UrlTrackingMapElement.md)

##### o?

`IConversionOptions`

#### Returns

`object`
