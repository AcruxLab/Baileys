# Class: PinAction

Defined in: [WAProto/index.d.ts:10556](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10556)

## Implements

- [`IPinAction`](../interfaces/IPinAction.md)

## Constructors

### new PinAction()

> **new PinAction**(`p`?): [`PinAction`](PinAction.md)

Defined in: [WAProto/index.d.ts:10557](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10557)

#### Parameters

##### p?

[`IPinAction`](../interfaces/IPinAction.md)

#### Returns

[`PinAction`](PinAction.md)

## Properties

### pinned?

> `optional` **pinned**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10558](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10558)

#### Implementation of

[`IPinAction`](../interfaces/IPinAction.md).[`pinned`](../interfaces/IPinAction.md#pinned)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10564](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10564)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PinAction`](PinAction.md)

Defined in: [WAProto/index.d.ts:10559](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10559)

#### Parameters

##### properties?

[`IPinAction`](../interfaces/IPinAction.md)

#### Returns

[`PinAction`](PinAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PinAction`](PinAction.md)

Defined in: [WAProto/index.d.ts:10561](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10561)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PinAction`](PinAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10560](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10560)

#### Parameters

##### m

[`IPinAction`](../interfaces/IPinAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PinAction`](PinAction.md)

Defined in: [WAProto/index.d.ts:10562](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10562)

#### Parameters

##### d

#### Returns

[`PinAction`](PinAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10565](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10565)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10563](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10563)

#### Parameters

##### m

[`PinAction`](PinAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
