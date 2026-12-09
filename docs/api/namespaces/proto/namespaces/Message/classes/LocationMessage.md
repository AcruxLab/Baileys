# Class: LocationMessage

Defined in: [WAProto/index.d.ts:6377](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6377)

## Implements

- [`ILocationMessage`](../interfaces/ILocationMessage.md)

## Constructors

### new LocationMessage()

> **new LocationMessage**(`p`?): [`LocationMessage`](LocationMessage.md)

Defined in: [WAProto/index.d.ts:6378](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6378)

#### Parameters

##### p?

[`ILocationMessage`](../interfaces/ILocationMessage.md)

#### Returns

[`LocationMessage`](LocationMessage.md)

## Properties

### accuracyInMeters?

> `optional` **accuracyInMeters**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6385](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6385)

#### Implementation of

[`ILocationMessage`](../interfaces/ILocationMessage.md).[`accuracyInMeters`](../interfaces/ILocationMessage.md#accuracyinmeters)

***

### address?

> `optional` **address**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6382](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6382)

#### Implementation of

[`ILocationMessage`](../interfaces/ILocationMessage.md).[`address`](../interfaces/ILocationMessage.md#address)

***

### comment?

> `optional` **comment**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6388](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6388)

#### Implementation of

[`ILocationMessage`](../interfaces/ILocationMessage.md).[`comment`](../interfaces/ILocationMessage.md#comment)

***

### contextInfo?

> `optional` **contextInfo**: `null` \| [`IContextInfo`](../../../interfaces/IContextInfo.md)

Defined in: [WAProto/index.d.ts:6390](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6390)

#### Implementation of

[`ILocationMessage`](../interfaces/ILocationMessage.md).[`contextInfo`](../interfaces/ILocationMessage.md#contextinfo)

***

### degreesClockwiseFromMagneticNorth?

> `optional` **degreesClockwiseFromMagneticNorth**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6387](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6387)

#### Implementation of

[`ILocationMessage`](../interfaces/ILocationMessage.md).[`degreesClockwiseFromMagneticNorth`](../interfaces/ILocationMessage.md#degreesclockwisefrommagneticnorth)

***

### degreesLatitude?

> `optional` **degreesLatitude**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6379](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6379)

#### Implementation of

[`ILocationMessage`](../interfaces/ILocationMessage.md).[`degreesLatitude`](../interfaces/ILocationMessage.md#degreeslatitude)

***

### degreesLongitude?

> `optional` **degreesLongitude**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6380](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6380)

#### Implementation of

[`ILocationMessage`](../interfaces/ILocationMessage.md).[`degreesLongitude`](../interfaces/ILocationMessage.md#degreeslongitude)

***

### isLive?

> `optional` **isLive**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:6384](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6384)

#### Implementation of

[`ILocationMessage`](../interfaces/ILocationMessage.md).[`isLive`](../interfaces/ILocationMessage.md#islive)

***

### jpegThumbnail?

> `optional` **jpegThumbnail**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:6389](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6389)

#### Implementation of

[`ILocationMessage`](../interfaces/ILocationMessage.md).[`jpegThumbnail`](../interfaces/ILocationMessage.md#jpegthumbnail)

***

### name?

> `optional` **name**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6381](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6381)

#### Implementation of

[`ILocationMessage`](../interfaces/ILocationMessage.md).[`name`](../interfaces/ILocationMessage.md#name)

***

### speedInMps?

> `optional` **speedInMps**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6386](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6386)

#### Implementation of

[`ILocationMessage`](../interfaces/ILocationMessage.md).[`speedInMps`](../interfaces/ILocationMessage.md#speedinmps)

***

### url?

> `optional` **url**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6383](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6383)

#### Implementation of

[`ILocationMessage`](../interfaces/ILocationMessage.md).[`url`](../interfaces/ILocationMessage.md#url)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6396](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6396)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LocationMessage`](LocationMessage.md)

Defined in: [WAProto/index.d.ts:6391](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6391)

#### Parameters

##### properties?

[`ILocationMessage`](../interfaces/ILocationMessage.md)

#### Returns

[`LocationMessage`](LocationMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LocationMessage`](LocationMessage.md)

Defined in: [WAProto/index.d.ts:6393](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6393)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LocationMessage`](LocationMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6392](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6392)

#### Parameters

##### m

[`ILocationMessage`](../interfaces/ILocationMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LocationMessage`](LocationMessage.md)

Defined in: [WAProto/index.d.ts:6394](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6394)

#### Parameters

##### d

#### Returns

[`LocationMessage`](LocationMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6397](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6397)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6395](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6395)

#### Parameters

##### m

[`LocationMessage`](LocationMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
