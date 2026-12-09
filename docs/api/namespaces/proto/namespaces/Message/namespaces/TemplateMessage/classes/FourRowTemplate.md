# Class: FourRowTemplate

Defined in: [WAProto/index.d.ts:7914](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7914)

## Implements

- [`IFourRowTemplate`](../interfaces/IFourRowTemplate.md)

## Constructors

### new FourRowTemplate()

> **new FourRowTemplate**(`p`?): [`FourRowTemplate`](FourRowTemplate.md)

Defined in: [WAProto/index.d.ts:7915](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7915)

#### Parameters

##### p?

[`IFourRowTemplate`](../interfaces/IFourRowTemplate.md)

#### Returns

[`FourRowTemplate`](FourRowTemplate.md)

## Properties

### buttons

> **buttons**: [`ITemplateButton`](../../../../../interfaces/ITemplateButton.md)[]

Defined in: [WAProto/index.d.ts:7918](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7918)

#### Implementation of

[`IFourRowTemplate`](../interfaces/IFourRowTemplate.md).[`buttons`](../interfaces/IFourRowTemplate.md#buttons)

***

### content?

> `optional` **content**: `null` \| [`IHighlyStructuredMessage`](../../../interfaces/IHighlyStructuredMessage.md)

Defined in: [WAProto/index.d.ts:7916](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7916)

#### Implementation of

[`IFourRowTemplate`](../interfaces/IFourRowTemplate.md).[`content`](../interfaces/IFourRowTemplate.md#content)

***

### documentMessage?

> `optional` **documentMessage**: `null` \| [`IDocumentMessage`](../../../interfaces/IDocumentMessage.md)

Defined in: [WAProto/index.d.ts:7919](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7919)

#### Implementation of

[`IFourRowTemplate`](../interfaces/IFourRowTemplate.md).[`documentMessage`](../interfaces/IFourRowTemplate.md#documentmessage)

***

### footer?

> `optional` **footer**: `null` \| [`IHighlyStructuredMessage`](../../../interfaces/IHighlyStructuredMessage.md)

Defined in: [WAProto/index.d.ts:7917](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7917)

#### Implementation of

[`IFourRowTemplate`](../interfaces/IFourRowTemplate.md).[`footer`](../interfaces/IFourRowTemplate.md#footer)

***

### highlyStructuredMessage?

> `optional` **highlyStructuredMessage**: `null` \| [`IHighlyStructuredMessage`](../../../interfaces/IHighlyStructuredMessage.md)

Defined in: [WAProto/index.d.ts:7920](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7920)

#### Implementation of

[`IFourRowTemplate`](../interfaces/IFourRowTemplate.md).[`highlyStructuredMessage`](../interfaces/IFourRowTemplate.md#highlystructuredmessage)

***

### imageMessage?

> `optional` **imageMessage**: `null` \| [`IImageMessage`](../../../interfaces/IImageMessage.md)

Defined in: [WAProto/index.d.ts:7921](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7921)

#### Implementation of

[`IFourRowTemplate`](../interfaces/IFourRowTemplate.md).[`imageMessage`](../interfaces/IFourRowTemplate.md#imagemessage)

***

### locationMessage?

> `optional` **locationMessage**: `null` \| [`ILocationMessage`](../../../interfaces/ILocationMessage.md)

Defined in: [WAProto/index.d.ts:7923](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7923)

#### Implementation of

[`IFourRowTemplate`](../interfaces/IFourRowTemplate.md).[`locationMessage`](../interfaces/IFourRowTemplate.md#locationmessage)

***

### title?

> `optional` **title**: `"imageMessage"` \| `"locationMessage"` \| `"documentMessage"` \| `"videoMessage"` \| `"highlyStructuredMessage"`

Defined in: [WAProto/index.d.ts:7924](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7924)

***

### videoMessage?

> `optional` **videoMessage**: `null` \| [`IVideoMessage`](../../../interfaces/IVideoMessage.md)

Defined in: [WAProto/index.d.ts:7922](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7922)

#### Implementation of

[`IFourRowTemplate`](../interfaces/IFourRowTemplate.md).[`videoMessage`](../interfaces/IFourRowTemplate.md#videomessage)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:7930](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7930)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`FourRowTemplate`](FourRowTemplate.md)

Defined in: [WAProto/index.d.ts:7925](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7925)

#### Parameters

##### properties?

[`IFourRowTemplate`](../interfaces/IFourRowTemplate.md)

#### Returns

[`FourRowTemplate`](FourRowTemplate.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`FourRowTemplate`](FourRowTemplate.md)

Defined in: [WAProto/index.d.ts:7927](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7927)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`FourRowTemplate`](FourRowTemplate.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:7926](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7926)

#### Parameters

##### m

[`IFourRowTemplate`](../interfaces/IFourRowTemplate.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`FourRowTemplate`](FourRowTemplate.md)

Defined in: [WAProto/index.d.ts:7928](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7928)

#### Parameters

##### d

#### Returns

[`FourRowTemplate`](FourRowTemplate.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:7931](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7931)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:7929](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7929)

#### Parameters

##### m

[`FourRowTemplate`](FourRowTemplate.md)

##### o?

`IConversionOptions`

#### Returns

`object`
