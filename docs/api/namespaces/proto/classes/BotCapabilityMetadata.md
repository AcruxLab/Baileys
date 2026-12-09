# Class: BotCapabilityMetadata

Defined in: [WAProto/index.d.ts:816](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L816)

## Implements

- [`IBotCapabilityMetadata`](../interfaces/IBotCapabilityMetadata.md)

## Constructors

### new BotCapabilityMetadata()

> **new BotCapabilityMetadata**(`p`?): [`BotCapabilityMetadata`](BotCapabilityMetadata.md)

Defined in: [WAProto/index.d.ts:817](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L817)

#### Parameters

##### p?

[`IBotCapabilityMetadata`](../interfaces/IBotCapabilityMetadata.md)

#### Returns

[`BotCapabilityMetadata`](BotCapabilityMetadata.md)

## Properties

### capabilities

> **capabilities**: [`BotCapabilityType`](../namespaces/BotCapabilityMetadata/enumerations/BotCapabilityType.md)[]

Defined in: [WAProto/index.d.ts:818](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L818)

#### Implementation of

[`IBotCapabilityMetadata`](../interfaces/IBotCapabilityMetadata.md).[`capabilities`](../interfaces/IBotCapabilityMetadata.md#capabilities)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:824](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L824)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotCapabilityMetadata`](BotCapabilityMetadata.md)

Defined in: [WAProto/index.d.ts:819](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L819)

#### Parameters

##### properties?

[`IBotCapabilityMetadata`](../interfaces/IBotCapabilityMetadata.md)

#### Returns

[`BotCapabilityMetadata`](BotCapabilityMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotCapabilityMetadata`](BotCapabilityMetadata.md)

Defined in: [WAProto/index.d.ts:821](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L821)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotCapabilityMetadata`](BotCapabilityMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:820](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L820)

#### Parameters

##### m

[`IBotCapabilityMetadata`](../interfaces/IBotCapabilityMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotCapabilityMetadata`](BotCapabilityMetadata.md)

Defined in: [WAProto/index.d.ts:822](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L822)

#### Parameters

##### d

#### Returns

[`BotCapabilityMetadata`](BotCapabilityMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:825](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L825)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:823](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L823)

#### Parameters

##### m

[`BotCapabilityMetadata`](BotCapabilityMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
