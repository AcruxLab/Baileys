# Class: EventResponse

Defined in: [WAProto/index.d.ts:3411](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3411)

## Implements

- [`IEventResponse`](../interfaces/IEventResponse.md)

## Constructors

### new EventResponse()

> **new EventResponse**(`p`?): [`EventResponse`](EventResponse.md)

Defined in: [WAProto/index.d.ts:3412](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3412)

#### Parameters

##### p?

[`IEventResponse`](../interfaces/IEventResponse.md)

#### Returns

[`EventResponse`](EventResponse.md)

## Properties

### eventResponseMessage?

> `optional` **eventResponseMessage**: `null` \| [`IEventResponseMessage`](../namespaces/Message/interfaces/IEventResponseMessage.md)

Defined in: [WAProto/index.d.ts:3415](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3415)

#### Implementation of

[`IEventResponse`](../interfaces/IEventResponse.md).[`eventResponseMessage`](../interfaces/IEventResponse.md#eventresponsemessage)

***

### eventResponseMessageKey?

> `optional` **eventResponseMessageKey**: `null` \| [`IMessageKey`](../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:3413](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3413)

#### Implementation of

[`IEventResponse`](../interfaces/IEventResponse.md).[`eventResponseMessageKey`](../interfaces/IEventResponse.md#eventresponsemessagekey)

***

### timestampMs?

> `optional` **timestampMs**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:3414](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3414)

#### Implementation of

[`IEventResponse`](../interfaces/IEventResponse.md).[`timestampMs`](../interfaces/IEventResponse.md#timestampms)

***

### unread?

> `optional` **unread**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:3416](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3416)

#### Implementation of

[`IEventResponse`](../interfaces/IEventResponse.md).[`unread`](../interfaces/IEventResponse.md#unread)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3422](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3422)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`EventResponse`](EventResponse.md)

Defined in: [WAProto/index.d.ts:3417](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3417)

#### Parameters

##### properties?

[`IEventResponse`](../interfaces/IEventResponse.md)

#### Returns

[`EventResponse`](EventResponse.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`EventResponse`](EventResponse.md)

Defined in: [WAProto/index.d.ts:3419](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3419)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`EventResponse`](EventResponse.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3418](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3418)

#### Parameters

##### m

[`IEventResponse`](../interfaces/IEventResponse.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`EventResponse`](EventResponse.md)

Defined in: [WAProto/index.d.ts:3420](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3420)

#### Parameters

##### d

#### Returns

[`EventResponse`](EventResponse.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3423](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3423)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3421](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3421)

#### Parameters

##### m

[`EventResponse`](EventResponse.md)

##### o?

`IConversionOptions`

#### Returns

`object`
