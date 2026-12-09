# Class: TapLinkAction

Defined in: [WAProto/index.d.ts:11154](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11154)

## Implements

- [`ITapLinkAction`](../interfaces/ITapLinkAction.md)

## Constructors

### new TapLinkAction()

> **new TapLinkAction**(`p`?): [`TapLinkAction`](TapLinkAction.md)

Defined in: [WAProto/index.d.ts:11155](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11155)

#### Parameters

##### p?

[`ITapLinkAction`](../interfaces/ITapLinkAction.md)

#### Returns

[`TapLinkAction`](TapLinkAction.md)

## Properties

### tapUrl?

> `optional` **tapUrl**: `null` \| `string`

Defined in: [WAProto/index.d.ts:11157](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11157)

#### Implementation of

[`ITapLinkAction`](../interfaces/ITapLinkAction.md).[`tapUrl`](../interfaces/ITapLinkAction.md#tapurl)

***

### title?

> `optional` **title**: `null` \| `string`

Defined in: [WAProto/index.d.ts:11156](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11156)

#### Implementation of

[`ITapLinkAction`](../interfaces/ITapLinkAction.md).[`title`](../interfaces/ITapLinkAction.md#title)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:11163](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11163)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`TapLinkAction`](TapLinkAction.md)

Defined in: [WAProto/index.d.ts:11158](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11158)

#### Parameters

##### properties?

[`ITapLinkAction`](../interfaces/ITapLinkAction.md)

#### Returns

[`TapLinkAction`](TapLinkAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`TapLinkAction`](TapLinkAction.md)

Defined in: [WAProto/index.d.ts:11160](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11160)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`TapLinkAction`](TapLinkAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:11159](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11159)

#### Parameters

##### m

[`ITapLinkAction`](../interfaces/ITapLinkAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`TapLinkAction`](TapLinkAction.md)

Defined in: [WAProto/index.d.ts:11161](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11161)

#### Parameters

##### d

#### Returns

[`TapLinkAction`](TapLinkAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:11164](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11164)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:11162](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11162)

#### Parameters

##### m

[`TapLinkAction`](TapLinkAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
