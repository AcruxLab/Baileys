# Class: Parameters

Defined in: [WAProto/index.d.ts:2683](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2683)

## Implements

- [`IParameters`](../interfaces/IParameters.md)

## Constructors

### new Parameters()

> **new Parameters**(`p`?): [`Parameters`](Parameters.md)

Defined in: [WAProto/index.d.ts:2684](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2684)

#### Parameters

##### p?

[`IParameters`](../interfaces/IParameters.md)

#### Returns

[`Parameters`](Parameters.md)

## Properties

### contents?

> `optional` **contents**: `null` \| [`IParameters`](../interfaces/IParameters.md)

Defined in: [WAProto/index.d.ts:2689](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2689)

#### Implementation of

[`IParameters`](../interfaces/IParameters.md).[`contents`](../interfaces/IParameters.md#contents)

***

### floatData?

> `optional` **floatData**: `null` \| `number`

Defined in: [WAProto/index.d.ts:2688](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2688)

#### Implementation of

[`IParameters`](../interfaces/IParameters.md).[`floatData`](../interfaces/IParameters.md#floatdata)

***

### intData?

> `optional` **intData**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:2687](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2687)

#### Implementation of

[`IParameters`](../interfaces/IParameters.md).[`intData`](../interfaces/IParameters.md#intdata)

***

### key?

> `optional` **key**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2685](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2685)

#### Implementation of

[`IParameters`](../interfaces/IParameters.md).[`key`](../interfaces/IParameters.md#key)

***

### stringData?

> `optional` **stringData**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2686](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2686)

#### Implementation of

[`IParameters`](../interfaces/IParameters.md).[`stringData`](../interfaces/IParameters.md#stringdata)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:2695](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2695)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Parameters`](Parameters.md)

Defined in: [WAProto/index.d.ts:2690](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2690)

#### Parameters

##### properties?

[`IParameters`](../interfaces/IParameters.md)

#### Returns

[`Parameters`](Parameters.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Parameters`](Parameters.md)

Defined in: [WAProto/index.d.ts:2692](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2692)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Parameters`](Parameters.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:2691](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2691)

#### Parameters

##### m

[`IParameters`](../interfaces/IParameters.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Parameters`](Parameters.md)

Defined in: [WAProto/index.d.ts:2693](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2693)

#### Parameters

##### d

#### Returns

[`Parameters`](Parameters.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:2696](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2696)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:2694](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2694)

#### Parameters

##### m

[`Parameters`](Parameters.md)

##### o?

`IConversionOptions`

#### Returns

`object`
