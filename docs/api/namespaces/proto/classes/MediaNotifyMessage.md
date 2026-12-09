# Class: MediaNotifyMessage

Defined in: [WAProto/index.d.ts:4147](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4147)

## Implements

- [`IMediaNotifyMessage`](../interfaces/IMediaNotifyMessage.md)

## Constructors

### new MediaNotifyMessage()

> **new MediaNotifyMessage**(`p`?): [`MediaNotifyMessage`](MediaNotifyMessage.md)

Defined in: [WAProto/index.d.ts:4148](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4148)

#### Parameters

##### p?

[`IMediaNotifyMessage`](../interfaces/IMediaNotifyMessage.md)

#### Returns

[`MediaNotifyMessage`](MediaNotifyMessage.md)

## Properties

### expressPathUrl?

> `optional` **expressPathUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:4149](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4149)

#### Implementation of

[`IMediaNotifyMessage`](../interfaces/IMediaNotifyMessage.md).[`expressPathUrl`](../interfaces/IMediaNotifyMessage.md#expresspathurl)

***

### fileEncSha256?

> `optional` **fileEncSha256**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:4150](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4150)

#### Implementation of

[`IMediaNotifyMessage`](../interfaces/IMediaNotifyMessage.md).[`fileEncSha256`](../interfaces/IMediaNotifyMessage.md#fileencsha256)

***

### fileLength?

> `optional` **fileLength**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:4151](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4151)

#### Implementation of

[`IMediaNotifyMessage`](../interfaces/IMediaNotifyMessage.md).[`fileLength`](../interfaces/IMediaNotifyMessage.md#filelength)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4157](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4157)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`MediaNotifyMessage`](MediaNotifyMessage.md)

Defined in: [WAProto/index.d.ts:4152](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4152)

#### Parameters

##### properties?

[`IMediaNotifyMessage`](../interfaces/IMediaNotifyMessage.md)

#### Returns

[`MediaNotifyMessage`](MediaNotifyMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`MediaNotifyMessage`](MediaNotifyMessage.md)

Defined in: [WAProto/index.d.ts:4154](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4154)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`MediaNotifyMessage`](MediaNotifyMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4153](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4153)

#### Parameters

##### m

[`IMediaNotifyMessage`](../interfaces/IMediaNotifyMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`MediaNotifyMessage`](MediaNotifyMessage.md)

Defined in: [WAProto/index.d.ts:4155](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4155)

#### Parameters

##### d

#### Returns

[`MediaNotifyMessage`](MediaNotifyMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4158](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4158)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4156](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4156)

#### Parameters

##### m

[`MediaNotifyMessage`](MediaNotifyMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
