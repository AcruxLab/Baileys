# Class: AIQueryFanout

Defined in: [WAProto/index.d.ts:126](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L126)

## Implements

- [`IAIQueryFanout`](../interfaces/IAIQueryFanout.md)

## Constructors

### new AIQueryFanout()

> **new AIQueryFanout**(`p`?): [`AIQueryFanout`](AIQueryFanout.md)

Defined in: [WAProto/index.d.ts:127](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L127)

#### Parameters

##### p?

[`IAIQueryFanout`](../interfaces/IAIQueryFanout.md)

#### Returns

[`AIQueryFanout`](AIQueryFanout.md)

## Properties

### message?

> `optional` **message**: `null` \| [`IMessage`](../interfaces/IMessage.md)

Defined in: [WAProto/index.d.ts:129](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L129)

#### Implementation of

[`IAIQueryFanout`](../interfaces/IAIQueryFanout.md).[`message`](../interfaces/IAIQueryFanout.md#message)

***

### messageKey?

> `optional` **messageKey**: `null` \| [`IMessageKey`](../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:128](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L128)

#### Implementation of

[`IAIQueryFanout`](../interfaces/IAIQueryFanout.md).[`messageKey`](../interfaces/IAIQueryFanout.md#messagekey)

***

### timestamp?

> `optional` **timestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:130](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L130)

#### Implementation of

[`IAIQueryFanout`](../interfaces/IAIQueryFanout.md).[`timestamp`](../interfaces/IAIQueryFanout.md#timestamp)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:136](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L136)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIQueryFanout`](AIQueryFanout.md)

Defined in: [WAProto/index.d.ts:131](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L131)

#### Parameters

##### properties?

[`IAIQueryFanout`](../interfaces/IAIQueryFanout.md)

#### Returns

[`AIQueryFanout`](AIQueryFanout.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIQueryFanout`](AIQueryFanout.md)

Defined in: [WAProto/index.d.ts:133](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L133)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIQueryFanout`](AIQueryFanout.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:132](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L132)

#### Parameters

##### m

[`IAIQueryFanout`](../interfaces/IAIQueryFanout.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIQueryFanout`](AIQueryFanout.md)

Defined in: [WAProto/index.d.ts:134](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L134)

#### Parameters

##### d

#### Returns

[`AIQueryFanout`](AIQueryFanout.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:137](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L137)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:135](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L135)

#### Parameters

##### m

[`AIQueryFanout`](AIQueryFanout.md)

##### o?

`IConversionOptions`

#### Returns

`object`
