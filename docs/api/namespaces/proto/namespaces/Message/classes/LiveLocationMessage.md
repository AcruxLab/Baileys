# Class: LiveLocationMessage

Defined in: [WAProto/index.d.ts:6341](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6341)

## Implements

- [`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md)

## Constructors

### new LiveLocationMessage()

> **new LiveLocationMessage**(`p`?): [`LiveLocationMessage`](LiveLocationMessage.md)

Defined in: [WAProto/index.d.ts:6342](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6342)

#### Parameters

##### p?

[`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md)

#### Returns

[`LiveLocationMessage`](LiveLocationMessage.md)

## Properties

### accuracyInMeters?

> `optional` **accuracyInMeters**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6345](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6345)

#### Implementation of

[`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md).[`accuracyInMeters`](../interfaces/ILiveLocationMessage.md#accuracyinmeters)

***

### caption?

> `optional` **caption**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6348](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6348)

#### Implementation of

[`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md).[`caption`](../interfaces/ILiveLocationMessage.md#caption)

***

### contextInfo?

> `optional` **contextInfo**: `null` \| [`IContextInfo`](../../../interfaces/IContextInfo.md)

Defined in: [WAProto/index.d.ts:6352](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6352)

#### Implementation of

[`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md).[`contextInfo`](../interfaces/ILiveLocationMessage.md#contextinfo)

***

### degreesClockwiseFromMagneticNorth?

> `optional` **degreesClockwiseFromMagneticNorth**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6347](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6347)

#### Implementation of

[`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md).[`degreesClockwiseFromMagneticNorth`](../interfaces/ILiveLocationMessage.md#degreesclockwisefrommagneticnorth)

***

### degreesLatitude?

> `optional` **degreesLatitude**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6343](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6343)

#### Implementation of

[`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md).[`degreesLatitude`](../interfaces/ILiveLocationMessage.md#degreeslatitude)

***

### degreesLongitude?

> `optional` **degreesLongitude**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6344](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6344)

#### Implementation of

[`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md).[`degreesLongitude`](../interfaces/ILiveLocationMessage.md#degreeslongitude)

***

### jpegThumbnail?

> `optional` **jpegThumbnail**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:6351](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6351)

#### Implementation of

[`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md).[`jpegThumbnail`](../interfaces/ILiveLocationMessage.md#jpegthumbnail)

***

### sequenceNumber?

> `optional` **sequenceNumber**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:6349](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6349)

#### Implementation of

[`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md).[`sequenceNumber`](../interfaces/ILiveLocationMessage.md#sequencenumber)

***

### speedInMps?

> `optional` **speedInMps**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6346](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6346)

#### Implementation of

[`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md).[`speedInMps`](../interfaces/ILiveLocationMessage.md#speedinmps)

***

### timeOffset?

> `optional` **timeOffset**: `null` \| `number`

Defined in: [WAProto/index.d.ts:6350](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6350)

#### Implementation of

[`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md).[`timeOffset`](../interfaces/ILiveLocationMessage.md#timeoffset)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6358](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6358)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LiveLocationMessage`](LiveLocationMessage.md)

Defined in: [WAProto/index.d.ts:6353](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6353)

#### Parameters

##### properties?

[`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md)

#### Returns

[`LiveLocationMessage`](LiveLocationMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LiveLocationMessage`](LiveLocationMessage.md)

Defined in: [WAProto/index.d.ts:6355](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6355)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LiveLocationMessage`](LiveLocationMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6354](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6354)

#### Parameters

##### m

[`ILiveLocationMessage`](../interfaces/ILiveLocationMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LiveLocationMessage`](LiveLocationMessage.md)

Defined in: [WAProto/index.d.ts:6356](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6356)

#### Parameters

##### d

#### Returns

[`LiveLocationMessage`](LiveLocationMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6359](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6359)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6357](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6357)

#### Parameters

##### m

[`LiveLocationMessage`](LiveLocationMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
