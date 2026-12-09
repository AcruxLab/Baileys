# Class: LabelEditAction

Defined in: [WAProto/index.d.ts:10215](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10215)

## Implements

- [`ILabelEditAction`](../interfaces/ILabelEditAction.md)

## Constructors

### new LabelEditAction()

> **new LabelEditAction**(`p`?): [`LabelEditAction`](LabelEditAction.md)

Defined in: [WAProto/index.d.ts:10216](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10216)

#### Parameters

##### p?

[`ILabelEditAction`](../interfaces/ILabelEditAction.md)

#### Returns

[`LabelEditAction`](LabelEditAction.md)

## Properties

### color?

> `optional` **color**: `null` \| `number`

Defined in: [WAProto/index.d.ts:10218](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10218)

#### Implementation of

[`ILabelEditAction`](../interfaces/ILabelEditAction.md).[`color`](../interfaces/ILabelEditAction.md#color)

***

### deleted?

> `optional` **deleted**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10220](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10220)

#### Implementation of

[`ILabelEditAction`](../interfaces/ILabelEditAction.md).[`deleted`](../interfaces/ILabelEditAction.md#deleted)

***

### isActive?

> `optional` **isActive**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10222](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10222)

#### Implementation of

[`ILabelEditAction`](../interfaces/ILabelEditAction.md).[`isActive`](../interfaces/ILabelEditAction.md#isactive)

***

### isImmutable?

> `optional` **isImmutable**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10224](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10224)

#### Implementation of

[`ILabelEditAction`](../interfaces/ILabelEditAction.md).[`isImmutable`](../interfaces/ILabelEditAction.md#isimmutable)

***

### name?

> `optional` **name**: `null` \| `string`

Defined in: [WAProto/index.d.ts:10217](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10217)

#### Implementation of

[`ILabelEditAction`](../interfaces/ILabelEditAction.md).[`name`](../interfaces/ILabelEditAction.md#name)

***

### orderIndex?

> `optional` **orderIndex**: `null` \| `number`

Defined in: [WAProto/index.d.ts:10221](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10221)

#### Implementation of

[`ILabelEditAction`](../interfaces/ILabelEditAction.md).[`orderIndex`](../interfaces/ILabelEditAction.md#orderindex)

***

### predefinedId?

> `optional` **predefinedId**: `null` \| `number`

Defined in: [WAProto/index.d.ts:10219](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10219)

#### Implementation of

[`ILabelEditAction`](../interfaces/ILabelEditAction.md).[`predefinedId`](../interfaces/ILabelEditAction.md#predefinedid)

***

### type?

> `optional` **type**: `null` \| [`ListType`](../namespaces/LabelEditAction/enumerations/ListType.md)

Defined in: [WAProto/index.d.ts:10223](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10223)

#### Implementation of

[`ILabelEditAction`](../interfaces/ILabelEditAction.md).[`type`](../interfaces/ILabelEditAction.md#type)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10230](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10230)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LabelEditAction`](LabelEditAction.md)

Defined in: [WAProto/index.d.ts:10225](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10225)

#### Parameters

##### properties?

[`ILabelEditAction`](../interfaces/ILabelEditAction.md)

#### Returns

[`LabelEditAction`](LabelEditAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LabelEditAction`](LabelEditAction.md)

Defined in: [WAProto/index.d.ts:10227](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10227)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LabelEditAction`](LabelEditAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10226](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10226)

#### Parameters

##### m

[`ILabelEditAction`](../interfaces/ILabelEditAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LabelEditAction`](LabelEditAction.md)

Defined in: [WAProto/index.d.ts:10228](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10228)

#### Parameters

##### d

#### Returns

[`LabelEditAction`](LabelEditAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10231](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10231)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10229](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10229)

#### Parameters

##### m

[`LabelEditAction`](LabelEditAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
