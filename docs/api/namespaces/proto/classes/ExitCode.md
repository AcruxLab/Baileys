# Class: ExitCode

Defined in: [WAProto/index.d.ts:3431](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3431)

## Implements

- [`IExitCode`](../interfaces/IExitCode.md)

## Constructors

### new ExitCode()

> **new ExitCode**(`p`?): [`ExitCode`](ExitCode.md)

Defined in: [WAProto/index.d.ts:3432](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3432)

#### Parameters

##### p?

[`IExitCode`](../interfaces/IExitCode.md)

#### Returns

[`ExitCode`](ExitCode.md)

## Properties

### code?

> `optional` **code**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:3433](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3433)

#### Implementation of

[`IExitCode`](../interfaces/IExitCode.md).[`code`](../interfaces/IExitCode.md#code)

***

### text?

> `optional` **text**: `null` \| `string`

Defined in: [WAProto/index.d.ts:3434](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3434)

#### Implementation of

[`IExitCode`](../interfaces/IExitCode.md).[`text`](../interfaces/IExitCode.md#text)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3440](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3440)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`ExitCode`](ExitCode.md)

Defined in: [WAProto/index.d.ts:3435](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3435)

#### Parameters

##### properties?

[`IExitCode`](../interfaces/IExitCode.md)

#### Returns

[`ExitCode`](ExitCode.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`ExitCode`](ExitCode.md)

Defined in: [WAProto/index.d.ts:3437](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3437)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`ExitCode`](ExitCode.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3436](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3436)

#### Parameters

##### m

[`IExitCode`](../interfaces/IExitCode.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`ExitCode`](ExitCode.md)

Defined in: [WAProto/index.d.ts:3438](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3438)

#### Parameters

##### d

#### Returns

[`ExitCode`](ExitCode.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3441](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3441)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3439](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3439)

#### Parameters

##### m

[`ExitCode`](ExitCode.md)

##### o?

`IConversionOptions`

#### Returns

`object`
