# Class: TransformerArg

Defined in: [WAProto/index.d.ts:11328](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11328)

## Implements

- [`ITransformerArg`](../interfaces/ITransformerArg.md)

## Constructors

### new TransformerArg()

> **new TransformerArg**(`p`?): [`TransformerArg`](TransformerArg.md)

Defined in: [WAProto/index.d.ts:11329](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11329)

#### Parameters

##### p?

[`ITransformerArg`](../interfaces/ITransformerArg.md)

#### Returns

[`TransformerArg`](TransformerArg.md)

## Properties

### key?

> `optional` **key**: `null` \| `string`

Defined in: [WAProto/index.d.ts:11330](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11330)

#### Implementation of

[`ITransformerArg`](../interfaces/ITransformerArg.md).[`key`](../interfaces/ITransformerArg.md#key)

***

### value?

> `optional` **value**: `null` \| [`IValue`](../namespaces/TransformerArg/interfaces/IValue.md)

Defined in: [WAProto/index.d.ts:11331](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11331)

#### Implementation of

[`ITransformerArg`](../interfaces/ITransformerArg.md).[`value`](../interfaces/ITransformerArg.md#value)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:11337](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11337)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`TransformerArg`](TransformerArg.md)

Defined in: [WAProto/index.d.ts:11332](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11332)

#### Parameters

##### properties?

[`ITransformerArg`](../interfaces/ITransformerArg.md)

#### Returns

[`TransformerArg`](TransformerArg.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`TransformerArg`](TransformerArg.md)

Defined in: [WAProto/index.d.ts:11334](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11334)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`TransformerArg`](TransformerArg.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:11333](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11333)

#### Parameters

##### m

[`ITransformerArg`](../interfaces/ITransformerArg.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`TransformerArg`](TransformerArg.md)

Defined in: [WAProto/index.d.ts:11335](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11335)

#### Parameters

##### d

#### Returns

[`TransformerArg`](TransformerArg.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:11338](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11338)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:11336](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11336)

#### Parameters

##### m

[`TransformerArg`](TransformerArg.md)

##### o?

`IConversionOptions`

#### Returns

`object`
