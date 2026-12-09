# Class: Button

Defined in: [WAProto/index.d.ts:4735](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4735)

## Implements

- [`IButton`](../interfaces/IButton.md)

## Constructors

### new Button()

> **new Button**(`p`?): [`Button`](Button.md)

Defined in: [WAProto/index.d.ts:4736](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4736)

#### Parameters

##### p?

[`IButton`](../interfaces/IButton.md)

#### Returns

[`Button`](Button.md)

## Properties

### buttonId?

> `optional` **buttonId**: `null` \| `string`

Defined in: [WAProto/index.d.ts:4737](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4737)

#### Implementation of

[`IButton`](../interfaces/IButton.md).[`buttonId`](../interfaces/IButton.md#buttonid)

***

### buttonText?

> `optional` **buttonText**: `null` \| [`IButtonText`](../namespaces/Button/interfaces/IButtonText.md)

Defined in: [WAProto/index.d.ts:4738](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4738)

#### Implementation of

[`IButton`](../interfaces/IButton.md).[`buttonText`](../interfaces/IButton.md#buttontext)

***

### nativeFlowInfo?

> `optional` **nativeFlowInfo**: `null` \| [`INativeFlowInfo`](../namespaces/Button/interfaces/INativeFlowInfo.md)

Defined in: [WAProto/index.d.ts:4740](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4740)

#### Implementation of

[`IButton`](../interfaces/IButton.md).[`nativeFlowInfo`](../interfaces/IButton.md#nativeflowinfo)

***

### type?

> `optional` **type**: `null` \| [`Type`](../namespaces/Button/enumerations/Type.md)

Defined in: [WAProto/index.d.ts:4739](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4739)

#### Implementation of

[`IButton`](../interfaces/IButton.md).[`type`](../interfaces/IButton.md#type)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4746](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4746)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Button`](Button.md)

Defined in: [WAProto/index.d.ts:4741](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4741)

#### Parameters

##### properties?

[`IButton`](../interfaces/IButton.md)

#### Returns

[`Button`](Button.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Button`](Button.md)

Defined in: [WAProto/index.d.ts:4743](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4743)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Button`](Button.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4742](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4742)

#### Parameters

##### m

[`IButton`](../interfaces/IButton.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Button`](Button.md)

Defined in: [WAProto/index.d.ts:4744](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4744)

#### Parameters

##### d

#### Returns

[`Button`](Button.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4747](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4747)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4745](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4745)

#### Parameters

##### m

[`Button`](Button.md)

##### o?

`IConversionOptions`

#### Returns

`object`
