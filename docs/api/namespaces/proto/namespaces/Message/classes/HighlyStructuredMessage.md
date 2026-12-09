# Class: HighlyStructuredMessage

Defined in: [WAProto/index.d.ts:5466](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5466)

## Implements

- [`IHighlyStructuredMessage`](../interfaces/IHighlyStructuredMessage.md)

## Constructors

### new HighlyStructuredMessage()

> **new HighlyStructuredMessage**(`p`?): [`HighlyStructuredMessage`](HighlyStructuredMessage.md)

Defined in: [WAProto/index.d.ts:5467](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5467)

#### Parameters

##### p?

[`IHighlyStructuredMessage`](../interfaces/IHighlyStructuredMessage.md)

#### Returns

[`HighlyStructuredMessage`](HighlyStructuredMessage.md)

## Properties

### deterministicLc?

> `optional` **deterministicLc**: `null` \| `string`

Defined in: [WAProto/index.d.ts:5475](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5475)

#### Implementation of

[`IHighlyStructuredMessage`](../interfaces/IHighlyStructuredMessage.md).[`deterministicLc`](../interfaces/IHighlyStructuredMessage.md#deterministiclc)

***

### deterministicLg?

> `optional` **deterministicLg**: `null` \| `string`

Defined in: [WAProto/index.d.ts:5474](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5474)

#### Implementation of

[`IHighlyStructuredMessage`](../interfaces/IHighlyStructuredMessage.md).[`deterministicLg`](../interfaces/IHighlyStructuredMessage.md#deterministiclg)

***

### elementName?

> `optional` **elementName**: `null` \| `string`

Defined in: [WAProto/index.d.ts:5469](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5469)

#### Implementation of

[`IHighlyStructuredMessage`](../interfaces/IHighlyStructuredMessage.md).[`elementName`](../interfaces/IHighlyStructuredMessage.md#elementname)

***

### fallbackLc?

> `optional` **fallbackLc**: `null` \| `string`

Defined in: [WAProto/index.d.ts:5472](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5472)

#### Implementation of

[`IHighlyStructuredMessage`](../interfaces/IHighlyStructuredMessage.md).[`fallbackLc`](../interfaces/IHighlyStructuredMessage.md#fallbacklc)

***

### fallbackLg?

> `optional` **fallbackLg**: `null` \| `string`

Defined in: [WAProto/index.d.ts:5471](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5471)

#### Implementation of

[`IHighlyStructuredMessage`](../interfaces/IHighlyStructuredMessage.md).[`fallbackLg`](../interfaces/IHighlyStructuredMessage.md#fallbacklg)

***

### hydratedHsm?

> `optional` **hydratedHsm**: `null` \| [`ITemplateMessage`](../interfaces/ITemplateMessage.md)

Defined in: [WAProto/index.d.ts:5476](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5476)

#### Implementation of

[`IHighlyStructuredMessage`](../interfaces/IHighlyStructuredMessage.md).[`hydratedHsm`](../interfaces/IHighlyStructuredMessage.md#hydratedhsm)

***

### localizableParams

> **localizableParams**: [`IHSMLocalizableParameter`](../namespaces/HighlyStructuredMessage/interfaces/IHSMLocalizableParameter.md)[]

Defined in: [WAProto/index.d.ts:5473](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5473)

#### Implementation of

[`IHighlyStructuredMessage`](../interfaces/IHighlyStructuredMessage.md).[`localizableParams`](../interfaces/IHighlyStructuredMessage.md#localizableparams)

***

### namespace?

> `optional` **namespace**: `null` \| `string`

Defined in: [WAProto/index.d.ts:5468](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5468)

#### Implementation of

[`IHighlyStructuredMessage`](../interfaces/IHighlyStructuredMessage.md).[`namespace`](../interfaces/IHighlyStructuredMessage.md#namespace)

***

### params

> **params**: `string`[]

Defined in: [WAProto/index.d.ts:5470](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5470)

#### Implementation of

[`IHighlyStructuredMessage`](../interfaces/IHighlyStructuredMessage.md).[`params`](../interfaces/IHighlyStructuredMessage.md#params)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:5482](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5482)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`HighlyStructuredMessage`](HighlyStructuredMessage.md)

Defined in: [WAProto/index.d.ts:5477](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5477)

#### Parameters

##### properties?

[`IHighlyStructuredMessage`](../interfaces/IHighlyStructuredMessage.md)

#### Returns

[`HighlyStructuredMessage`](HighlyStructuredMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`HighlyStructuredMessage`](HighlyStructuredMessage.md)

Defined in: [WAProto/index.d.ts:5479](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5479)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`HighlyStructuredMessage`](HighlyStructuredMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:5478](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5478)

#### Parameters

##### m

[`IHighlyStructuredMessage`](../interfaces/IHighlyStructuredMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`HighlyStructuredMessage`](HighlyStructuredMessage.md)

Defined in: [WAProto/index.d.ts:5480](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5480)

#### Parameters

##### d

#### Returns

[`HighlyStructuredMessage`](HighlyStructuredMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:5483](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5483)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:5481](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5481)

#### Parameters

##### m

[`HighlyStructuredMessage`](HighlyStructuredMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
