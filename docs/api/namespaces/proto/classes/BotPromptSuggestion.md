# Class: BotPromptSuggestion

Defined in: [WAProto/index.d.ts:1427](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1427)

## Implements

- [`IBotPromptSuggestion`](../interfaces/IBotPromptSuggestion.md)

## Constructors

### new BotPromptSuggestion()

> **new BotPromptSuggestion**(`p`?): [`BotPromptSuggestion`](BotPromptSuggestion.md)

Defined in: [WAProto/index.d.ts:1428](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1428)

#### Parameters

##### p?

[`IBotPromptSuggestion`](../interfaces/IBotPromptSuggestion.md)

#### Returns

[`BotPromptSuggestion`](BotPromptSuggestion.md)

## Properties

### prompt?

> `optional` **prompt**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1429](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1429)

#### Implementation of

[`IBotPromptSuggestion`](../interfaces/IBotPromptSuggestion.md).[`prompt`](../interfaces/IBotPromptSuggestion.md#prompt)

***

### promptId?

> `optional` **promptId**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1430](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1430)

#### Implementation of

[`IBotPromptSuggestion`](../interfaces/IBotPromptSuggestion.md).[`promptId`](../interfaces/IBotPromptSuggestion.md#promptid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1436](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1436)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotPromptSuggestion`](BotPromptSuggestion.md)

Defined in: [WAProto/index.d.ts:1431](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1431)

#### Parameters

##### properties?

[`IBotPromptSuggestion`](../interfaces/IBotPromptSuggestion.md)

#### Returns

[`BotPromptSuggestion`](BotPromptSuggestion.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotPromptSuggestion`](BotPromptSuggestion.md)

Defined in: [WAProto/index.d.ts:1433](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1433)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotPromptSuggestion`](BotPromptSuggestion.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1432](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1432)

#### Parameters

##### m

[`IBotPromptSuggestion`](../interfaces/IBotPromptSuggestion.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotPromptSuggestion`](BotPromptSuggestion.md)

Defined in: [WAProto/index.d.ts:1434](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1434)

#### Parameters

##### d

#### Returns

[`BotPromptSuggestion`](BotPromptSuggestion.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1437](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1437)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1435](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1435)

#### Parameters

##### m

[`BotPromptSuggestion`](BotPromptSuggestion.md)

##### o?

`IConversionOptions`

#### Returns

`object`
