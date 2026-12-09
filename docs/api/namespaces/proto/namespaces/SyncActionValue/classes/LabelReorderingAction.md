# Class: LabelReorderingAction

Defined in: [WAProto/index.d.ts:10252](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10252)

## Implements

- [`ILabelReorderingAction`](../interfaces/ILabelReorderingAction.md)

## Constructors

### new LabelReorderingAction()

> **new LabelReorderingAction**(`p`?): [`LabelReorderingAction`](LabelReorderingAction.md)

Defined in: [WAProto/index.d.ts:10253](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10253)

#### Parameters

##### p?

[`ILabelReorderingAction`](../interfaces/ILabelReorderingAction.md)

#### Returns

[`LabelReorderingAction`](LabelReorderingAction.md)

## Properties

### sortedLabelIds

> **sortedLabelIds**: `number`[]

Defined in: [WAProto/index.d.ts:10254](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10254)

#### Implementation of

[`ILabelReorderingAction`](../interfaces/ILabelReorderingAction.md).[`sortedLabelIds`](../interfaces/ILabelReorderingAction.md#sortedlabelids)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10260](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10260)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LabelReorderingAction`](LabelReorderingAction.md)

Defined in: [WAProto/index.d.ts:10255](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10255)

#### Parameters

##### properties?

[`ILabelReorderingAction`](../interfaces/ILabelReorderingAction.md)

#### Returns

[`LabelReorderingAction`](LabelReorderingAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LabelReorderingAction`](LabelReorderingAction.md)

Defined in: [WAProto/index.d.ts:10257](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10257)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LabelReorderingAction`](LabelReorderingAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10256](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10256)

#### Parameters

##### m

[`ILabelReorderingAction`](../interfaces/ILabelReorderingAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LabelReorderingAction`](LabelReorderingAction.md)

Defined in: [WAProto/index.d.ts:10258](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10258)

#### Parameters

##### d

#### Returns

[`LabelReorderingAction`](LabelReorderingAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10261](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10261)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10259](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10259)

#### Parameters

##### m

[`LabelReorderingAction`](LabelReorderingAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
