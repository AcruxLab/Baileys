# Class: BotFeedbackMessage

Defined in: [WAProto/index.d.ts:4635](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4635)

## Implements

- [`IBotFeedbackMessage`](../interfaces/IBotFeedbackMessage.md)

## Constructors

### new BotFeedbackMessage()

> **new BotFeedbackMessage**(`p`?): [`BotFeedbackMessage`](BotFeedbackMessage.md)

Defined in: [WAProto/index.d.ts:4636](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4636)

#### Parameters

##### p?

[`IBotFeedbackMessage`](../interfaces/IBotFeedbackMessage.md)

#### Returns

[`BotFeedbackMessage`](BotFeedbackMessage.md)

## Properties

### kind?

> `optional` **kind**: `null` \| [`BotFeedbackKind`](../namespaces/BotFeedbackMessage/enumerations/BotFeedbackKind.md)

Defined in: [WAProto/index.d.ts:4638](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4638)

#### Implementation of

[`IBotFeedbackMessage`](../interfaces/IBotFeedbackMessage.md).[`kind`](../interfaces/IBotFeedbackMessage.md#kind)

***

### kindNegative?

> `optional` **kindNegative**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:4640](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4640)

#### Implementation of

[`IBotFeedbackMessage`](../interfaces/IBotFeedbackMessage.md).[`kindNegative`](../interfaces/IBotFeedbackMessage.md#kindnegative)

***

### kindPositive?

> `optional` **kindPositive**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:4641](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4641)

#### Implementation of

[`IBotFeedbackMessage`](../interfaces/IBotFeedbackMessage.md).[`kindPositive`](../interfaces/IBotFeedbackMessage.md#kindpositive)

***

### kindReport?

> `optional` **kindReport**: `null` \| [`GENERIC`](../namespaces/BotFeedbackMessage/enumerations/ReportKind.md#generic)

Defined in: [WAProto/index.d.ts:4642](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4642)

#### Implementation of

[`IBotFeedbackMessage`](../interfaces/IBotFeedbackMessage.md).[`kindReport`](../interfaces/IBotFeedbackMessage.md#kindreport)

***

### messageKey?

> `optional` **messageKey**: `null` \| [`IMessageKey`](../../../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:4637](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4637)

#### Implementation of

[`IBotFeedbackMessage`](../interfaces/IBotFeedbackMessage.md).[`messageKey`](../interfaces/IBotFeedbackMessage.md#messagekey)

***

### text?

> `optional` **text**: `null` \| `string`

Defined in: [WAProto/index.d.ts:4639](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4639)

#### Implementation of

[`IBotFeedbackMessage`](../interfaces/IBotFeedbackMessage.md).[`text`](../interfaces/IBotFeedbackMessage.md#text)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4648](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4648)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotFeedbackMessage`](BotFeedbackMessage.md)

Defined in: [WAProto/index.d.ts:4643](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4643)

#### Parameters

##### properties?

[`IBotFeedbackMessage`](../interfaces/IBotFeedbackMessage.md)

#### Returns

[`BotFeedbackMessage`](BotFeedbackMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotFeedbackMessage`](BotFeedbackMessage.md)

Defined in: [WAProto/index.d.ts:4645](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4645)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotFeedbackMessage`](BotFeedbackMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4644](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4644)

#### Parameters

##### m

[`IBotFeedbackMessage`](../interfaces/IBotFeedbackMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotFeedbackMessage`](BotFeedbackMessage.md)

Defined in: [WAProto/index.d.ts:4646](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4646)

#### Parameters

##### d

#### Returns

[`BotFeedbackMessage`](BotFeedbackMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4649](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4649)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4647](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4647)

#### Parameters

##### m

[`BotFeedbackMessage`](BotFeedbackMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
