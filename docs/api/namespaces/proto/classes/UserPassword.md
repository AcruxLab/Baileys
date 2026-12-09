# Class: UserPassword

Defined in: [WAProto/index.d.ts:11295](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11295)

## Implements

- [`IUserPassword`](../interfaces/IUserPassword.md)

## Constructors

### new UserPassword()

> **new UserPassword**(`p`?): [`UserPassword`](UserPassword.md)

Defined in: [WAProto/index.d.ts:11296](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11296)

#### Parameters

##### p?

[`IUserPassword`](../interfaces/IUserPassword.md)

#### Returns

[`UserPassword`](UserPassword.md)

## Properties

### encoding?

> `optional` **encoding**: `null` \| [`Encoding`](../namespaces/UserPassword/enumerations/Encoding.md)

Defined in: [WAProto/index.d.ts:11297](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11297)

#### Implementation of

[`IUserPassword`](../interfaces/IUserPassword.md).[`encoding`](../interfaces/IUserPassword.md#encoding)

***

### transformedData?

> `optional` **transformedData**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:11300](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11300)

#### Implementation of

[`IUserPassword`](../interfaces/IUserPassword.md).[`transformedData`](../interfaces/IUserPassword.md#transformeddata)

***

### transformer?

> `optional` **transformer**: `null` \| [`Transformer`](../namespaces/UserPassword/enumerations/Transformer.md)

Defined in: [WAProto/index.d.ts:11298](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11298)

#### Implementation of

[`IUserPassword`](../interfaces/IUserPassword.md).[`transformer`](../interfaces/IUserPassword.md#transformer)

***

### transformerArg

> **transformerArg**: [`ITransformerArg`](../namespaces/UserPassword/interfaces/ITransformerArg.md)[]

Defined in: [WAProto/index.d.ts:11299](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11299)

#### Implementation of

[`IUserPassword`](../interfaces/IUserPassword.md).[`transformerArg`](../interfaces/IUserPassword.md#transformerarg)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:11306](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11306)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`UserPassword`](UserPassword.md)

Defined in: [WAProto/index.d.ts:11301](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11301)

#### Parameters

##### properties?

[`IUserPassword`](../interfaces/IUserPassword.md)

#### Returns

[`UserPassword`](UserPassword.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`UserPassword`](UserPassword.md)

Defined in: [WAProto/index.d.ts:11303](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11303)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`UserPassword`](UserPassword.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:11302](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11302)

#### Parameters

##### m

[`IUserPassword`](../interfaces/IUserPassword.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`UserPassword`](UserPassword.md)

Defined in: [WAProto/index.d.ts:11304](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11304)

#### Parameters

##### d

#### Returns

[`UserPassword`](UserPassword.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:11307](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11307)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:11305](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11305)

#### Parameters

##### m

[`UserPassword`](UserPassword.md)

##### o?

`IConversionOptions`

#### Returns

`object`
