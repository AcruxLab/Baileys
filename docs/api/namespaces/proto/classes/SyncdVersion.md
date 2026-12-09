# Class: SyncdVersion

Defined in: [WAProto/index.d.ts:11137](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11137)

## Implements

- [`ISyncdVersion`](../interfaces/ISyncdVersion.md)

## Constructors

### new SyncdVersion()

> **new SyncdVersion**(`p`?): [`SyncdVersion`](SyncdVersion.md)

Defined in: [WAProto/index.d.ts:11138](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11138)

#### Parameters

##### p?

[`ISyncdVersion`](../interfaces/ISyncdVersion.md)

#### Returns

[`SyncdVersion`](SyncdVersion.md)

## Properties

### version?

> `optional` **version**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:11139](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11139)

#### Implementation of

[`ISyncdVersion`](../interfaces/ISyncdVersion.md).[`version`](../interfaces/ISyncdVersion.md#version)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:11145](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11145)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`SyncdVersion`](SyncdVersion.md)

Defined in: [WAProto/index.d.ts:11140](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11140)

#### Parameters

##### properties?

[`ISyncdVersion`](../interfaces/ISyncdVersion.md)

#### Returns

[`SyncdVersion`](SyncdVersion.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`SyncdVersion`](SyncdVersion.md)

Defined in: [WAProto/index.d.ts:11142](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11142)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`SyncdVersion`](SyncdVersion.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:11141](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11141)

#### Parameters

##### m

[`ISyncdVersion`](../interfaces/ISyncdVersion.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`SyncdVersion`](SyncdVersion.md)

Defined in: [WAProto/index.d.ts:11143](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11143)

#### Parameters

##### d

#### Returns

[`SyncdVersion`](SyncdVersion.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:11146](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11146)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:11144](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11144)

#### Parameters

##### m

[`SyncdVersion`](SyncdVersion.md)

##### o?

`IConversionOptions`

#### Returns

`object`
