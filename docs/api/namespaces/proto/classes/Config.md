# Class: Config

Defined in: [WAProto/index.d.ts:2483](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2483)

## Implements

- [`IConfig`](../interfaces/IConfig.md)

## Constructors

### new Config()

> **new Config**(`p`?): [`Config`](Config.md)

Defined in: [WAProto/index.d.ts:2484](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2484)

#### Parameters

##### p?

[`IConfig`](../interfaces/IConfig.md)

#### Returns

[`Config`](Config.md)

## Properties

### field

> **field**: `object`

Defined in: [WAProto/index.d.ts:2485](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2485)

#### Index Signature

\[`k`: `string`\]: [`IField`](../interfaces/IField.md)

#### Implementation of

[`IConfig`](../interfaces/IConfig.md).[`field`](../interfaces/IConfig.md#field)

***

### version?

> `optional` **version**: `null` \| `number`

Defined in: [WAProto/index.d.ts:2486](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2486)

#### Implementation of

[`IConfig`](../interfaces/IConfig.md).[`version`](../interfaces/IConfig.md#version)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:2492](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2492)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Config`](Config.md)

Defined in: [WAProto/index.d.ts:2487](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2487)

#### Parameters

##### properties?

[`IConfig`](../interfaces/IConfig.md)

#### Returns

[`Config`](Config.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Config`](Config.md)

Defined in: [WAProto/index.d.ts:2489](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2489)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Config`](Config.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:2488](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2488)

#### Parameters

##### m

[`IConfig`](../interfaces/IConfig.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Config`](Config.md)

Defined in: [WAProto/index.d.ts:2490](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2490)

#### Parameters

##### d

#### Returns

[`Config`](Config.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:2493](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2493)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:2491](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2491)

#### Parameters

##### m

[`Config`](Config.md)

##### o?

`IConversionOptions`

#### Returns

`object`
