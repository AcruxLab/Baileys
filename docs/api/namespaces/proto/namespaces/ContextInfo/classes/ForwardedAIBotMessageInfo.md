# Class: ForwardedAIBotMessageInfo

Defined in: [WAProto/index.d.ts:2806](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2806)

## Implements

- [`IForwardedAIBotMessageInfo`](../interfaces/IForwardedAIBotMessageInfo.md)

## Constructors

### new ForwardedAIBotMessageInfo()

> **new ForwardedAIBotMessageInfo**(`p`?): [`ForwardedAIBotMessageInfo`](ForwardedAIBotMessageInfo.md)

Defined in: [WAProto/index.d.ts:2807](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2807)

#### Parameters

##### p?

[`IForwardedAIBotMessageInfo`](../interfaces/IForwardedAIBotMessageInfo.md)

#### Returns

[`ForwardedAIBotMessageInfo`](ForwardedAIBotMessageInfo.md)

## Properties

### botJid?

> `optional` **botJid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2809](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2809)

#### Implementation of

[`IForwardedAIBotMessageInfo`](../interfaces/IForwardedAIBotMessageInfo.md).[`botJid`](../interfaces/IForwardedAIBotMessageInfo.md#botjid)

***

### botName?

> `optional` **botName**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2808](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2808)

#### Implementation of

[`IForwardedAIBotMessageInfo`](../interfaces/IForwardedAIBotMessageInfo.md).[`botName`](../interfaces/IForwardedAIBotMessageInfo.md#botname)

***

### creatorName?

> `optional` **creatorName**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2810](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2810)

#### Implementation of

[`IForwardedAIBotMessageInfo`](../interfaces/IForwardedAIBotMessageInfo.md).[`creatorName`](../interfaces/IForwardedAIBotMessageInfo.md#creatorname)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:2816](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2816)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`ForwardedAIBotMessageInfo`](ForwardedAIBotMessageInfo.md)

Defined in: [WAProto/index.d.ts:2811](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2811)

#### Parameters

##### properties?

[`IForwardedAIBotMessageInfo`](../interfaces/IForwardedAIBotMessageInfo.md)

#### Returns

[`ForwardedAIBotMessageInfo`](ForwardedAIBotMessageInfo.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`ForwardedAIBotMessageInfo`](ForwardedAIBotMessageInfo.md)

Defined in: [WAProto/index.d.ts:2813](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2813)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`ForwardedAIBotMessageInfo`](ForwardedAIBotMessageInfo.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:2812](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2812)

#### Parameters

##### m

[`IForwardedAIBotMessageInfo`](../interfaces/IForwardedAIBotMessageInfo.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`ForwardedAIBotMessageInfo`](ForwardedAIBotMessageInfo.md)

Defined in: [WAProto/index.d.ts:2814](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2814)

#### Parameters

##### d

#### Returns

[`ForwardedAIBotMessageInfo`](ForwardedAIBotMessageInfo.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:2817](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2817)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:2815](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2815)

#### Parameters

##### m

[`ForwardedAIBotMessageInfo`](ForwardedAIBotMessageInfo.md)

##### o?

`IConversionOptions`

#### Returns

`object`
