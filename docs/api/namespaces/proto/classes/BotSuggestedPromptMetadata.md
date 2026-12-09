# Class: BotSuggestedPromptMetadata

Defined in: [WAProto/index.d.ts:1672](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1672)

## Implements

- [`IBotSuggestedPromptMetadata`](../interfaces/IBotSuggestedPromptMetadata.md)

## Constructors

### new BotSuggestedPromptMetadata()

> **new BotSuggestedPromptMetadata**(`p`?): [`BotSuggestedPromptMetadata`](BotSuggestedPromptMetadata.md)

Defined in: [WAProto/index.d.ts:1673](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1673)

#### Parameters

##### p?

[`IBotSuggestedPromptMetadata`](../interfaces/IBotSuggestedPromptMetadata.md)

#### Returns

[`BotSuggestedPromptMetadata`](BotSuggestedPromptMetadata.md)

## Properties

### promptSuggestions?

> `optional` **promptSuggestions**: `null` \| [`IBotPromptSuggestions`](../interfaces/IBotPromptSuggestions.md)

Defined in: [WAProto/index.d.ts:1676](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1676)

#### Implementation of

[`IBotSuggestedPromptMetadata`](../interfaces/IBotSuggestedPromptMetadata.md).[`promptSuggestions`](../interfaces/IBotSuggestedPromptMetadata.md#promptsuggestions)

***

### selectedPromptId?

> `optional` **selectedPromptId**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1677](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1677)

#### Implementation of

[`IBotSuggestedPromptMetadata`](../interfaces/IBotSuggestedPromptMetadata.md).[`selectedPromptId`](../interfaces/IBotSuggestedPromptMetadata.md#selectedpromptid)

***

### selectedPromptIndex?

> `optional` **selectedPromptIndex**: `null` \| `number`

Defined in: [WAProto/index.d.ts:1675](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1675)

#### Implementation of

[`IBotSuggestedPromptMetadata`](../interfaces/IBotSuggestedPromptMetadata.md).[`selectedPromptIndex`](../interfaces/IBotSuggestedPromptMetadata.md#selectedpromptindex)

***

### suggestedPrompts

> **suggestedPrompts**: `string`[]

Defined in: [WAProto/index.d.ts:1674](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1674)

#### Implementation of

[`IBotSuggestedPromptMetadata`](../interfaces/IBotSuggestedPromptMetadata.md).[`suggestedPrompts`](../interfaces/IBotSuggestedPromptMetadata.md#suggestedprompts)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1683](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1683)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotSuggestedPromptMetadata`](BotSuggestedPromptMetadata.md)

Defined in: [WAProto/index.d.ts:1678](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1678)

#### Parameters

##### properties?

[`IBotSuggestedPromptMetadata`](../interfaces/IBotSuggestedPromptMetadata.md)

#### Returns

[`BotSuggestedPromptMetadata`](BotSuggestedPromptMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotSuggestedPromptMetadata`](BotSuggestedPromptMetadata.md)

Defined in: [WAProto/index.d.ts:1680](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1680)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotSuggestedPromptMetadata`](BotSuggestedPromptMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1679](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1679)

#### Parameters

##### m

[`IBotSuggestedPromptMetadata`](../interfaces/IBotSuggestedPromptMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotSuggestedPromptMetadata`](BotSuggestedPromptMetadata.md)

Defined in: [WAProto/index.d.ts:1681](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1681)

#### Parameters

##### d

#### Returns

[`BotSuggestedPromptMetadata`](BotSuggestedPromptMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1684](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1684)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1682](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1682)

#### Parameters

##### m

[`BotSuggestedPromptMetadata`](BotSuggestedPromptMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
