# Class: NuxAction

Defined in: [WAProto/index.d.ts:10499](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10499)

## Implements

- [`INuxAction`](../interfaces/INuxAction.md)

## Constructors

### new NuxAction()

> **new NuxAction**(`p`?): [`NuxAction`](NuxAction.md)

Defined in: [WAProto/index.d.ts:10500](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10500)

#### Parameters

##### p?

[`INuxAction`](../interfaces/INuxAction.md)

#### Returns

[`NuxAction`](NuxAction.md)

## Properties

### acknowledged?

> `optional` **acknowledged**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10501](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10501)

#### Implementation of

[`INuxAction`](../interfaces/INuxAction.md).[`acknowledged`](../interfaces/INuxAction.md#acknowledged)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10507](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10507)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`NuxAction`](NuxAction.md)

Defined in: [WAProto/index.d.ts:10502](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10502)

#### Parameters

##### properties?

[`INuxAction`](../interfaces/INuxAction.md)

#### Returns

[`NuxAction`](NuxAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`NuxAction`](NuxAction.md)

Defined in: [WAProto/index.d.ts:10504](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10504)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`NuxAction`](NuxAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10503](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10503)

#### Parameters

##### m

[`INuxAction`](../interfaces/INuxAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`NuxAction`](NuxAction.md)

Defined in: [WAProto/index.d.ts:10505](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10505)

#### Parameters

##### d

#### Returns

[`NuxAction`](NuxAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10508](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10508)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10506](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10506)

#### Parameters

##### m

[`NuxAction`](NuxAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
