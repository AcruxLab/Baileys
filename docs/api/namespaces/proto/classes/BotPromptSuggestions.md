# Class: BotPromptSuggestions

Defined in: [WAProto/index.d.ts:1444](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1444)

## Implements

- [`IBotPromptSuggestions`](../interfaces/IBotPromptSuggestions.md)

## Constructors

### new BotPromptSuggestions()

> **new BotPromptSuggestions**(`p`?): [`BotPromptSuggestions`](BotPromptSuggestions.md)

Defined in: [WAProto/index.d.ts:1445](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1445)

#### Parameters

##### p?

[`IBotPromptSuggestions`](../interfaces/IBotPromptSuggestions.md)

#### Returns

[`BotPromptSuggestions`](BotPromptSuggestions.md)

## Properties

### suggestions

> **suggestions**: [`IBotPromptSuggestion`](../interfaces/IBotPromptSuggestion.md)[]

Defined in: [WAProto/index.d.ts:1446](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1446)

#### Implementation of

[`IBotPromptSuggestions`](../interfaces/IBotPromptSuggestions.md).[`suggestions`](../interfaces/IBotPromptSuggestions.md#suggestions)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1452](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1452)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotPromptSuggestions`](BotPromptSuggestions.md)

Defined in: [WAProto/index.d.ts:1447](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1447)

#### Parameters

##### properties?

[`IBotPromptSuggestions`](../interfaces/IBotPromptSuggestions.md)

#### Returns

[`BotPromptSuggestions`](BotPromptSuggestions.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotPromptSuggestions`](BotPromptSuggestions.md)

Defined in: [WAProto/index.d.ts:1449](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1449)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotPromptSuggestions`](BotPromptSuggestions.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1448](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1448)

#### Parameters

##### m

[`IBotPromptSuggestions`](../interfaces/IBotPromptSuggestions.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotPromptSuggestions`](BotPromptSuggestions.md)

Defined in: [WAProto/index.d.ts:1450](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1450)

#### Parameters

##### d

#### Returns

[`BotPromptSuggestions`](BotPromptSuggestions.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1453](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1453)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1451](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1451)

#### Parameters

##### m

[`BotPromptSuggestions`](BotPromptSuggestions.md)

##### o?

`IConversionOptions`

#### Returns

`object`
