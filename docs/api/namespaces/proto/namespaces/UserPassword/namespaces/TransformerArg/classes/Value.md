# Class: Value

Defined in: [WAProto/index.d.ts:11348](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11348)

## Implements

- [`IValue`](../interfaces/IValue.md)

## Constructors

### new Value()

> **new Value**(`p`?): [`Value`](Value.md)

Defined in: [WAProto/index.d.ts:11349](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11349)

#### Parameters

##### p?

[`IValue`](../interfaces/IValue.md)

#### Returns

[`Value`](Value.md)

## Properties

### asBlob?

> `optional` **asBlob**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:11350](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11350)

#### Implementation of

[`IValue`](../interfaces/IValue.md).[`asBlob`](../interfaces/IValue.md#asblob)

***

### asUnsignedInteger?

> `optional` **asUnsignedInteger**: `null` \| `number`

Defined in: [WAProto/index.d.ts:11351](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11351)

#### Implementation of

[`IValue`](../interfaces/IValue.md).[`asUnsignedInteger`](../interfaces/IValue.md#asunsignedinteger)

***

### value?

> `optional` **value**: `"asBlob"` \| `"asUnsignedInteger"`

Defined in: [WAProto/index.d.ts:11352](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11352)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:11358](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11358)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Value`](Value.md)

Defined in: [WAProto/index.d.ts:11353](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11353)

#### Parameters

##### properties?

[`IValue`](../interfaces/IValue.md)

#### Returns

[`Value`](Value.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Value`](Value.md)

Defined in: [WAProto/index.d.ts:11355](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11355)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Value`](Value.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:11354](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11354)

#### Parameters

##### m

[`IValue`](../interfaces/IValue.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Value`](Value.md)

Defined in: [WAProto/index.d.ts:11356](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11356)

#### Parameters

##### d

#### Returns

[`Value`](Value.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:11359](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11359)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:11357](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11357)

#### Parameters

##### m

[`Value`](Value.md)

##### o?

`IConversionOptions`

#### Returns

`object`
