# Class: DeviceSentMessage

Defined in: [WAProto/index.d.ts:5090](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5090)

## Implements

- [`IDeviceSentMessage`](../interfaces/IDeviceSentMessage.md)

## Constructors

### new DeviceSentMessage()

> **new DeviceSentMessage**(`p`?): [`DeviceSentMessage`](DeviceSentMessage.md)

Defined in: [WAProto/index.d.ts:5091](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5091)

#### Parameters

##### p?

[`IDeviceSentMessage`](../interfaces/IDeviceSentMessage.md)

#### Returns

[`DeviceSentMessage`](DeviceSentMessage.md)

## Properties

### destinationJid?

> `optional` **destinationJid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:5092](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5092)

#### Implementation of

[`IDeviceSentMessage`](../interfaces/IDeviceSentMessage.md).[`destinationJid`](../interfaces/IDeviceSentMessage.md#destinationjid)

***

### message?

> `optional` **message**: `null` \| [`IMessage`](../../../interfaces/IMessage.md)

Defined in: [WAProto/index.d.ts:5093](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5093)

#### Implementation of

[`IDeviceSentMessage`](../interfaces/IDeviceSentMessage.md).[`message`](../interfaces/IDeviceSentMessage.md#message)

***

### phash?

> `optional` **phash**: `null` \| `string`

Defined in: [WAProto/index.d.ts:5094](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5094)

#### Implementation of

[`IDeviceSentMessage`](../interfaces/IDeviceSentMessage.md).[`phash`](../interfaces/IDeviceSentMessage.md#phash)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:5100](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5100)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`DeviceSentMessage`](DeviceSentMessage.md)

Defined in: [WAProto/index.d.ts:5095](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5095)

#### Parameters

##### properties?

[`IDeviceSentMessage`](../interfaces/IDeviceSentMessage.md)

#### Returns

[`DeviceSentMessage`](DeviceSentMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`DeviceSentMessage`](DeviceSentMessage.md)

Defined in: [WAProto/index.d.ts:5097](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5097)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`DeviceSentMessage`](DeviceSentMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:5096](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5096)

#### Parameters

##### m

[`IDeviceSentMessage`](../interfaces/IDeviceSentMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`DeviceSentMessage`](DeviceSentMessage.md)

Defined in: [WAProto/index.d.ts:5098](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5098)

#### Parameters

##### d

#### Returns

[`DeviceSentMessage`](DeviceSentMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:5101](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5101)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:5099](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5099)

#### Parameters

##### m

[`DeviceSentMessage`](DeviceSentMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
