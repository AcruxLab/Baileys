# Class: HydratedTemplateButton

Defined in: [WAProto/index.d.ts:3765](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3765)

## Implements

- [`IHydratedTemplateButton`](../interfaces/IHydratedTemplateButton.md)

## Constructors

### new HydratedTemplateButton()

> **new HydratedTemplateButton**(`p`?): [`HydratedTemplateButton`](HydratedTemplateButton.md)

Defined in: [WAProto/index.d.ts:3766](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3766)

#### Parameters

##### p?

[`IHydratedTemplateButton`](../interfaces/IHydratedTemplateButton.md)

#### Returns

[`HydratedTemplateButton`](HydratedTemplateButton.md)

## Properties

### callButton?

> `optional` **callButton**: `null` \| [`IHydratedCallButton`](../namespaces/HydratedTemplateButton/interfaces/IHydratedCallButton.md)

Defined in: [WAProto/index.d.ts:3770](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3770)

#### Implementation of

[`IHydratedTemplateButton`](../interfaces/IHydratedTemplateButton.md).[`callButton`](../interfaces/IHydratedTemplateButton.md#callbutton)

***

### hydratedButton?

> `optional` **hydratedButton**: `"quickReplyButton"` \| `"urlButton"` \| `"callButton"`

Defined in: [WAProto/index.d.ts:3771](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3771)

***

### index?

> `optional` **index**: `null` \| `number`

Defined in: [WAProto/index.d.ts:3767](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3767)

#### Implementation of

[`IHydratedTemplateButton`](../interfaces/IHydratedTemplateButton.md).[`index`](../interfaces/IHydratedTemplateButton.md#index)

***

### quickReplyButton?

> `optional` **quickReplyButton**: `null` \| [`IHydratedQuickReplyButton`](../namespaces/HydratedTemplateButton/interfaces/IHydratedQuickReplyButton.md)

Defined in: [WAProto/index.d.ts:3768](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3768)

#### Implementation of

[`IHydratedTemplateButton`](../interfaces/IHydratedTemplateButton.md).[`quickReplyButton`](../interfaces/IHydratedTemplateButton.md#quickreplybutton)

***

### urlButton?

> `optional` **urlButton**: `null` \| [`IHydratedURLButton`](../namespaces/HydratedTemplateButton/interfaces/IHydratedURLButton.md)

Defined in: [WAProto/index.d.ts:3769](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3769)

#### Implementation of

[`IHydratedTemplateButton`](../interfaces/IHydratedTemplateButton.md).[`urlButton`](../interfaces/IHydratedTemplateButton.md#urlbutton)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3777](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3777)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`HydratedTemplateButton`](HydratedTemplateButton.md)

Defined in: [WAProto/index.d.ts:3772](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3772)

#### Parameters

##### properties?

[`IHydratedTemplateButton`](../interfaces/IHydratedTemplateButton.md)

#### Returns

[`HydratedTemplateButton`](HydratedTemplateButton.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`HydratedTemplateButton`](HydratedTemplateButton.md)

Defined in: [WAProto/index.d.ts:3774](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3774)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`HydratedTemplateButton`](HydratedTemplateButton.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3773](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3773)

#### Parameters

##### m

[`IHydratedTemplateButton`](../interfaces/IHydratedTemplateButton.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`HydratedTemplateButton`](HydratedTemplateButton.md)

Defined in: [WAProto/index.d.ts:3775](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3775)

#### Parameters

##### d

#### Returns

[`HydratedTemplateButton`](HydratedTemplateButton.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3778](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3778)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3776](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3776)

#### Parameters

##### m

[`HydratedTemplateButton`](HydratedTemplateButton.md)

##### o?

`IConversionOptions`

#### Returns

`object`
