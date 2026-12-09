# Class: BotModeSelectionMetadata

Defined in: [WAProto/index.d.ts:1151](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1151)

## Implements

- [`IBotModeSelectionMetadata`](../interfaces/IBotModeSelectionMetadata.md)

## Constructors

### new BotModeSelectionMetadata()

> **new BotModeSelectionMetadata**(`p`?): [`BotModeSelectionMetadata`](BotModeSelectionMetadata.md)

Defined in: [WAProto/index.d.ts:1152](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1152)

#### Parameters

##### p?

[`IBotModeSelectionMetadata`](../interfaces/IBotModeSelectionMetadata.md)

#### Returns

[`BotModeSelectionMetadata`](BotModeSelectionMetadata.md)

## Properties

### mode

> **mode**: [`BotUserSelectionMode`](../namespaces/BotModeSelectionMetadata/enumerations/BotUserSelectionMode.md)[]

Defined in: [WAProto/index.d.ts:1153](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1153)

#### Implementation of

[`IBotModeSelectionMetadata`](../interfaces/IBotModeSelectionMetadata.md).[`mode`](../interfaces/IBotModeSelectionMetadata.md#mode)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1159](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1159)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotModeSelectionMetadata`](BotModeSelectionMetadata.md)

Defined in: [WAProto/index.d.ts:1154](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1154)

#### Parameters

##### properties?

[`IBotModeSelectionMetadata`](../interfaces/IBotModeSelectionMetadata.md)

#### Returns

[`BotModeSelectionMetadata`](BotModeSelectionMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotModeSelectionMetadata`](BotModeSelectionMetadata.md)

Defined in: [WAProto/index.d.ts:1156](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1156)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotModeSelectionMetadata`](BotModeSelectionMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1155](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1155)

#### Parameters

##### m

[`IBotModeSelectionMetadata`](../interfaces/IBotModeSelectionMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotModeSelectionMetadata`](BotModeSelectionMetadata.md)

Defined in: [WAProto/index.d.ts:1157](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1157)

#### Parameters

##### d

#### Returns

[`BotModeSelectionMetadata`](BotModeSelectionMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1160](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1160)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1158](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1158)

#### Parameters

##### m

[`BotModeSelectionMetadata`](BotModeSelectionMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
