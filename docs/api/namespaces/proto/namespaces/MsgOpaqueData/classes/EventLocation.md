# Class: EventLocation

Defined in: [WAProto/index.d.ts:8379](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8379)

## Implements

- [`IEventLocation`](../interfaces/IEventLocation.md)

## Constructors

### new EventLocation()

> **new EventLocation**(`p`?): [`EventLocation`](EventLocation.md)

Defined in: [WAProto/index.d.ts:8380](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8380)

#### Parameters

##### p?

[`IEventLocation`](../interfaces/IEventLocation.md)

#### Returns

[`EventLocation`](EventLocation.md)

## Properties

### address?

> `optional` **address**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8384](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8384)

#### Implementation of

[`IEventLocation`](../interfaces/IEventLocation.md).[`address`](../interfaces/IEventLocation.md#address)

***

### degreesLatitude?

> `optional` **degreesLatitude**: `null` \| `number`

Defined in: [WAProto/index.d.ts:8381](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8381)

#### Implementation of

[`IEventLocation`](../interfaces/IEventLocation.md).[`degreesLatitude`](../interfaces/IEventLocation.md#degreeslatitude)

***

### degreesLongitude?

> `optional` **degreesLongitude**: `null` \| `number`

Defined in: [WAProto/index.d.ts:8382](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8382)

#### Implementation of

[`IEventLocation`](../interfaces/IEventLocation.md).[`degreesLongitude`](../interfaces/IEventLocation.md#degreeslongitude)

***

### jpegThumbnail?

> `optional` **jpegThumbnail**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:8386](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8386)

#### Implementation of

[`IEventLocation`](../interfaces/IEventLocation.md).[`jpegThumbnail`](../interfaces/IEventLocation.md#jpegthumbnail)

***

### name?

> `optional` **name**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8383](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8383)

#### Implementation of

[`IEventLocation`](../interfaces/IEventLocation.md).[`name`](../interfaces/IEventLocation.md#name)

***

### url?

> `optional` **url**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8385](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8385)

#### Implementation of

[`IEventLocation`](../interfaces/IEventLocation.md).[`url`](../interfaces/IEventLocation.md#url)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:8392](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8392)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`EventLocation`](EventLocation.md)

Defined in: [WAProto/index.d.ts:8387](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8387)

#### Parameters

##### properties?

[`IEventLocation`](../interfaces/IEventLocation.md)

#### Returns

[`EventLocation`](EventLocation.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`EventLocation`](EventLocation.md)

Defined in: [WAProto/index.d.ts:8389](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8389)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`EventLocation`](EventLocation.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:8388](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8388)

#### Parameters

##### m

[`IEventLocation`](../interfaces/IEventLocation.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`EventLocation`](EventLocation.md)

Defined in: [WAProto/index.d.ts:8390](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8390)

#### Parameters

##### d

#### Returns

[`EventLocation`](EventLocation.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:8393](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8393)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:8391](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8391)

#### Parameters

##### m

[`EventLocation`](EventLocation.md)

##### o?

`IConversionOptions`

#### Returns

`object`
