# Class: EventResponseMessage

Defined in: [WAProto/index.d.ts:5260](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5260)

## Implements

- [`IEventResponseMessage`](../interfaces/IEventResponseMessage.md)

## Constructors

### new EventResponseMessage()

> **new EventResponseMessage**(`p`?): [`EventResponseMessage`](EventResponseMessage.md)

Defined in: [WAProto/index.d.ts:5261](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5261)

#### Parameters

##### p?

[`IEventResponseMessage`](../interfaces/IEventResponseMessage.md)

#### Returns

[`EventResponseMessage`](EventResponseMessage.md)

## Properties

### extraGuestCount?

> `optional` **extraGuestCount**: `null` \| `number`

Defined in: [WAProto/index.d.ts:5264](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5264)

#### Implementation of

[`IEventResponseMessage`](../interfaces/IEventResponseMessage.md).[`extraGuestCount`](../interfaces/IEventResponseMessage.md#extraguestcount)

***

### response?

> `optional` **response**: `null` \| [`EventResponseType`](../namespaces/EventResponseMessage/enumerations/EventResponseType.md)

Defined in: [WAProto/index.d.ts:5262](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5262)

#### Implementation of

[`IEventResponseMessage`](../interfaces/IEventResponseMessage.md).[`response`](../interfaces/IEventResponseMessage.md#response)

***

### timestampMs?

> `optional` **timestampMs**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:5263](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5263)

#### Implementation of

[`IEventResponseMessage`](../interfaces/IEventResponseMessage.md).[`timestampMs`](../interfaces/IEventResponseMessage.md#timestampms)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:5270](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5270)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`EventResponseMessage`](EventResponseMessage.md)

Defined in: [WAProto/index.d.ts:5265](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5265)

#### Parameters

##### properties?

[`IEventResponseMessage`](../interfaces/IEventResponseMessage.md)

#### Returns

[`EventResponseMessage`](EventResponseMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`EventResponseMessage`](EventResponseMessage.md)

Defined in: [WAProto/index.d.ts:5267](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5267)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`EventResponseMessage`](EventResponseMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:5266](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5266)

#### Parameters

##### m

[`IEventResponseMessage`](../interfaces/IEventResponseMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`EventResponseMessage`](EventResponseMessage.md)

Defined in: [WAProto/index.d.ts:5268](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5268)

#### Parameters

##### d

#### Returns

[`EventResponseMessage`](EventResponseMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:5271](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5271)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:5269](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5269)

#### Parameters

##### m

[`EventResponseMessage`](EventResponseMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
