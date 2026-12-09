# Class: AIRichResponseMessage

Defined in: [WAProto/index.d.ts:146](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L146)

## Implements

- [`IAIRichResponseMessage`](../interfaces/IAIRichResponseMessage.md)

## Constructors

### new AIRichResponseMessage()

> **new AIRichResponseMessage**(`p`?): [`AIRichResponseMessage`](AIRichResponseMessage.md)

Defined in: [WAProto/index.d.ts:147](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L147)

#### Parameters

##### p?

[`IAIRichResponseMessage`](../interfaces/IAIRichResponseMessage.md)

#### Returns

[`AIRichResponseMessage`](AIRichResponseMessage.md)

## Properties

### messageType?

> `optional` **messageType**: `null` \| [`AIRichResponseMessageType`](../namespaces/AIRichResponseMessage/enumerations/AIRichResponseMessageType.md)

Defined in: [WAProto/index.d.ts:148](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L148)

#### Implementation of

[`IAIRichResponseMessage`](../interfaces/IAIRichResponseMessage.md).[`messageType`](../interfaces/IAIRichResponseMessage.md#messagetype)

***

### submessages

> **submessages**: [`IAIRichResponseSubMessage`](../namespaces/AIRichResponseMessage/interfaces/IAIRichResponseSubMessage.md)[]

Defined in: [WAProto/index.d.ts:149](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L149)

#### Implementation of

[`IAIRichResponseMessage`](../interfaces/IAIRichResponseMessage.md).[`submessages`](../interfaces/IAIRichResponseMessage.md#submessages)

***

### unifiedResponse?

> `optional` **unifiedResponse**: `null` \| [`IAIRichResponseUnifiedResponse`](../namespaces/AIRichResponseMessage/interfaces/IAIRichResponseUnifiedResponse.md)

Defined in: [WAProto/index.d.ts:150](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L150)

#### Implementation of

[`IAIRichResponseMessage`](../interfaces/IAIRichResponseMessage.md).[`unifiedResponse`](../interfaces/IAIRichResponseMessage.md#unifiedresponse)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:156](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L156)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseMessage`](AIRichResponseMessage.md)

Defined in: [WAProto/index.d.ts:151](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L151)

#### Parameters

##### properties?

[`IAIRichResponseMessage`](../interfaces/IAIRichResponseMessage.md)

#### Returns

[`AIRichResponseMessage`](AIRichResponseMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseMessage`](AIRichResponseMessage.md)

Defined in: [WAProto/index.d.ts:153](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L153)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseMessage`](AIRichResponseMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:152](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L152)

#### Parameters

##### m

[`IAIRichResponseMessage`](../interfaces/IAIRichResponseMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseMessage`](AIRichResponseMessage.md)

Defined in: [WAProto/index.d.ts:154](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L154)

#### Parameters

##### d

#### Returns

[`AIRichResponseMessage`](AIRichResponseMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:157](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L157)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:155](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L155)

#### Parameters

##### m

[`AIRichResponseMessage`](AIRichResponseMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
