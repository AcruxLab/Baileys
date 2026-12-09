# Class: Point

Defined in: [WAProto/index.d.ts:8925](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8925)

## Implements

- [`IPoint`](../interfaces/IPoint.md)

## Constructors

### new Point()

> **new Point**(`p`?): [`Point`](Point.md)

Defined in: [WAProto/index.d.ts:8926](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8926)

#### Parameters

##### p?

[`IPoint`](../interfaces/IPoint.md)

#### Returns

[`Point`](Point.md)

## Properties

### x?

> `optional` **x**: `null` \| `number`

Defined in: [WAProto/index.d.ts:8929](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8929)

#### Implementation of

[`IPoint`](../interfaces/IPoint.md).[`x`](../interfaces/IPoint.md#x)

***

### xDeprecated?

> `optional` **xDeprecated**: `null` \| `number`

Defined in: [WAProto/index.d.ts:8927](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8927)

#### Implementation of

[`IPoint`](../interfaces/IPoint.md).[`xDeprecated`](../interfaces/IPoint.md#xdeprecated)

***

### y?

> `optional` **y**: `null` \| `number`

Defined in: [WAProto/index.d.ts:8930](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8930)

#### Implementation of

[`IPoint`](../interfaces/IPoint.md).[`y`](../interfaces/IPoint.md#y)

***

### yDeprecated?

> `optional` **yDeprecated**: `null` \| `number`

Defined in: [WAProto/index.d.ts:8928](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8928)

#### Implementation of

[`IPoint`](../interfaces/IPoint.md).[`yDeprecated`](../interfaces/IPoint.md#ydeprecated)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:8936](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8936)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Point`](Point.md)

Defined in: [WAProto/index.d.ts:8931](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8931)

#### Parameters

##### properties?

[`IPoint`](../interfaces/IPoint.md)

#### Returns

[`Point`](Point.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Point`](Point.md)

Defined in: [WAProto/index.d.ts:8933](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8933)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Point`](Point.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:8932](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8932)

#### Parameters

##### m

[`IPoint`](../interfaces/IPoint.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Point`](Point.md)

Defined in: [WAProto/index.d.ts:8934](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8934)

#### Parameters

##### d

#### Returns

[`Point`](Point.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:8937](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8937)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:8935](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8935)

#### Parameters

##### m

[`Point`](Point.md)

##### o?

`IConversionOptions`

#### Returns

`object`
