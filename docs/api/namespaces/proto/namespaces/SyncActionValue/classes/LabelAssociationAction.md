# Class: LabelAssociationAction

Defined in: [WAProto/index.d.ts:10192](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10192)

## Implements

- [`ILabelAssociationAction`](../interfaces/ILabelAssociationAction.md)

## Constructors

### new LabelAssociationAction()

> **new LabelAssociationAction**(`p`?): [`LabelAssociationAction`](LabelAssociationAction.md)

Defined in: [WAProto/index.d.ts:10193](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10193)

#### Parameters

##### p?

[`ILabelAssociationAction`](../interfaces/ILabelAssociationAction.md)

#### Returns

[`LabelAssociationAction`](LabelAssociationAction.md)

## Properties

### labeled?

> `optional` **labeled**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10194](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10194)

#### Implementation of

[`ILabelAssociationAction`](../interfaces/ILabelAssociationAction.md).[`labeled`](../interfaces/ILabelAssociationAction.md#labeled)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10200](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10200)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LabelAssociationAction`](LabelAssociationAction.md)

Defined in: [WAProto/index.d.ts:10195](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10195)

#### Parameters

##### properties?

[`ILabelAssociationAction`](../interfaces/ILabelAssociationAction.md)

#### Returns

[`LabelAssociationAction`](LabelAssociationAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LabelAssociationAction`](LabelAssociationAction.md)

Defined in: [WAProto/index.d.ts:10197](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10197)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LabelAssociationAction`](LabelAssociationAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10196](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10196)

#### Parameters

##### m

[`ILabelAssociationAction`](../interfaces/ILabelAssociationAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LabelAssociationAction`](LabelAssociationAction.md)

Defined in: [WAProto/index.d.ts:10198](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10198)

#### Parameters

##### d

#### Returns

[`LabelAssociationAction`](LabelAssociationAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10201](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10201)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10199](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10199)

#### Parameters

##### m

[`LabelAssociationAction`](LabelAssociationAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
