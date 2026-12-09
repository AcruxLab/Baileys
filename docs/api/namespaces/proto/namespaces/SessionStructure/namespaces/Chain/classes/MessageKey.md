# Class: MessageKey

Defined in: [WAProto/index.d.ts:9502](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9502)

## Implements

- [`IMessageKey`](../interfaces/IMessageKey.md)

## Constructors

### new MessageKey()

> **new MessageKey**(`p`?): [`MessageKey`](MessageKey.md)

Defined in: [WAProto/index.d.ts:9503](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9503)

#### Parameters

##### p?

[`IMessageKey`](../interfaces/IMessageKey.md)

#### Returns

[`MessageKey`](MessageKey.md)

## Properties

### cipherKey?

> `optional` **cipherKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:9505](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9505)

#### Implementation of

[`IMessageKey`](../interfaces/IMessageKey.md).[`cipherKey`](../interfaces/IMessageKey.md#cipherkey)

***

### index?

> `optional` **index**: `null` \| `number`

Defined in: [WAProto/index.d.ts:9504](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9504)

#### Implementation of

[`IMessageKey`](../interfaces/IMessageKey.md).[`index`](../interfaces/IMessageKey.md#index)

***

### iv?

> `optional` **iv**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:9507](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9507)

#### Implementation of

[`IMessageKey`](../interfaces/IMessageKey.md).[`iv`](../interfaces/IMessageKey.md#iv)

***

### macKey?

> `optional` **macKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:9506](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9506)

#### Implementation of

[`IMessageKey`](../interfaces/IMessageKey.md).[`macKey`](../interfaces/IMessageKey.md#mackey)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:9513](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9513)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`MessageKey`](MessageKey.md)

Defined in: [WAProto/index.d.ts:9508](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9508)

#### Parameters

##### properties?

[`IMessageKey`](../interfaces/IMessageKey.md)

#### Returns

[`MessageKey`](MessageKey.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`MessageKey`](MessageKey.md)

Defined in: [WAProto/index.d.ts:9510](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9510)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`MessageKey`](MessageKey.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:9509](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9509)

#### Parameters

##### m

[`IMessageKey`](../interfaces/IMessageKey.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`MessageKey`](MessageKey.md)

Defined in: [WAProto/index.d.ts:9511](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9511)

#### Parameters

##### d

#### Returns

[`MessageKey`](MessageKey.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:9514](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9514)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:9512](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9512)

#### Parameters

##### m

[`MessageKey`](MessageKey.md)

##### o?

`IConversionOptions`

#### Returns

`object`
