# Class: MessageKey

Defined in: [WAProto/index.d.ts:8221](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8221)

## Implements

- [`IMessageKey`](../interfaces/IMessageKey.md)

## Constructors

### new MessageKey()

> **new MessageKey**(`p`?): [`MessageKey`](MessageKey.md)

Defined in: [WAProto/index.d.ts:8222](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8222)

#### Parameters

##### p?

[`IMessageKey`](../interfaces/IMessageKey.md)

#### Returns

[`MessageKey`](MessageKey.md)

## Properties

### fromMe?

> `optional` **fromMe**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:8224](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8224)

#### Implementation of

[`IMessageKey`](../interfaces/IMessageKey.md).[`fromMe`](../interfaces/IMessageKey.md#fromme)

***

### id?

> `optional` **id**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8225](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8225)

#### Implementation of

[`IMessageKey`](../interfaces/IMessageKey.md).[`id`](../interfaces/IMessageKey.md#id)

***

### participant?

> `optional` **participant**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8226](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8226)

#### Implementation of

[`IMessageKey`](../interfaces/IMessageKey.md).[`participant`](../interfaces/IMessageKey.md#participant)

***

### remoteJid?

> `optional` **remoteJid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:8223](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8223)

#### Implementation of

[`IMessageKey`](../interfaces/IMessageKey.md).[`remoteJid`](../interfaces/IMessageKey.md#remotejid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:8232](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8232)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`MessageKey`](MessageKey.md)

Defined in: [WAProto/index.d.ts:8227](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8227)

#### Parameters

##### properties?

[`IMessageKey`](../interfaces/IMessageKey.md)

#### Returns

[`MessageKey`](MessageKey.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`MessageKey`](MessageKey.md)

Defined in: [WAProto/index.d.ts:8229](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8229)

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

Defined in: [WAProto/index.d.ts:8228](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8228)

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

Defined in: [WAProto/index.d.ts:8230](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8230)

#### Parameters

##### d

#### Returns

[`MessageKey`](MessageKey.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:8233](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8233)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:8231](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8231)

#### Parameters

##### m

[`MessageKey`](MessageKey.md)

##### o?

`IConversionOptions`

#### Returns

`object`
