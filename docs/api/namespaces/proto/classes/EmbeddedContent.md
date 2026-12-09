# Class: EmbeddedContent

Defined in: [WAProto/index.d.ts:3284](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3284)

## Implements

- [`IEmbeddedContent`](../interfaces/IEmbeddedContent.md)

## Constructors

### new EmbeddedContent()

> **new EmbeddedContent**(`p`?): [`EmbeddedContent`](EmbeddedContent.md)

Defined in: [WAProto/index.d.ts:3285](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3285)

#### Parameters

##### p?

[`IEmbeddedContent`](../interfaces/IEmbeddedContent.md)

#### Returns

[`EmbeddedContent`](EmbeddedContent.md)

## Properties

### content?

> `optional` **content**: `"embeddedMessage"` \| `"embeddedMusic"`

Defined in: [WAProto/index.d.ts:3288](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3288)

***

### embeddedMessage?

> `optional` **embeddedMessage**: `null` \| [`IEmbeddedMessage`](../interfaces/IEmbeddedMessage.md)

Defined in: [WAProto/index.d.ts:3286](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3286)

#### Implementation of

[`IEmbeddedContent`](../interfaces/IEmbeddedContent.md).[`embeddedMessage`](../interfaces/IEmbeddedContent.md#embeddedmessage)

***

### embeddedMusic?

> `optional` **embeddedMusic**: `null` \| [`IEmbeddedMusic`](../interfaces/IEmbeddedMusic.md)

Defined in: [WAProto/index.d.ts:3287](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3287)

#### Implementation of

[`IEmbeddedContent`](../interfaces/IEmbeddedContent.md).[`embeddedMusic`](../interfaces/IEmbeddedContent.md#embeddedmusic)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3294](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3294)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`EmbeddedContent`](EmbeddedContent.md)

Defined in: [WAProto/index.d.ts:3289](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3289)

#### Parameters

##### properties?

[`IEmbeddedContent`](../interfaces/IEmbeddedContent.md)

#### Returns

[`EmbeddedContent`](EmbeddedContent.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`EmbeddedContent`](EmbeddedContent.md)

Defined in: [WAProto/index.d.ts:3291](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3291)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`EmbeddedContent`](EmbeddedContent.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3290](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3290)

#### Parameters

##### m

[`IEmbeddedContent`](../interfaces/IEmbeddedContent.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`EmbeddedContent`](EmbeddedContent.md)

Defined in: [WAProto/index.d.ts:3292](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3292)

#### Parameters

##### d

#### Returns

[`EmbeddedContent`](EmbeddedContent.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3295](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3295)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3293](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3293)

#### Parameters

##### m

[`EmbeddedContent`](EmbeddedContent.md)

##### o?

`IConversionOptions`

#### Returns

`object`
