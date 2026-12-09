# Class: Keyword

Defined in: [WAProto/index.d.ts:1568](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1568)

## Implements

- [`IKeyword`](../interfaces/IKeyword.md)

## Constructors

### new Keyword()

> **new Keyword**(`p`?): [`Keyword`](Keyword.md)

Defined in: [WAProto/index.d.ts:1569](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1569)

#### Parameters

##### p?

[`IKeyword`](../interfaces/IKeyword.md)

#### Returns

[`Keyword`](Keyword.md)

## Properties

### associatedPrompts

> **associatedPrompts**: `string`[]

Defined in: [WAProto/index.d.ts:1571](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1571)

#### Implementation of

[`IKeyword`](../interfaces/IKeyword.md).[`associatedPrompts`](../interfaces/IKeyword.md#associatedprompts)

***

### value?

> `optional` **value**: `null` \| `string`

Defined in: [WAProto/index.d.ts:1570](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1570)

#### Implementation of

[`IKeyword`](../interfaces/IKeyword.md).[`value`](../interfaces/IKeyword.md#value)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1577](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1577)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Keyword`](Keyword.md)

Defined in: [WAProto/index.d.ts:1572](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1572)

#### Parameters

##### properties?

[`IKeyword`](../interfaces/IKeyword.md)

#### Returns

[`Keyword`](Keyword.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Keyword`](Keyword.md)

Defined in: [WAProto/index.d.ts:1574](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1574)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Keyword`](Keyword.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1573](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1573)

#### Parameters

##### m

[`IKeyword`](../interfaces/IKeyword.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Keyword`](Keyword.md)

Defined in: [WAProto/index.d.ts:1575](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1575)

#### Parameters

##### d

#### Returns

[`Keyword`](Keyword.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1578](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1578)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1576](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1576)

#### Parameters

##### m

[`Keyword`](Keyword.md)

##### o?

`IConversionOptions`

#### Returns

`object`
