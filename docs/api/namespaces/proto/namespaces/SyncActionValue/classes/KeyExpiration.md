# Class: KeyExpiration

Defined in: [WAProto/index.d.ts:10176](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10176)

## Implements

- [`IKeyExpiration`](../interfaces/IKeyExpiration.md)

## Constructors

### new KeyExpiration()

> **new KeyExpiration**(`p`?): [`KeyExpiration`](KeyExpiration.md)

Defined in: [WAProto/index.d.ts:10177](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10177)

#### Parameters

##### p?

[`IKeyExpiration`](../interfaces/IKeyExpiration.md)

#### Returns

[`KeyExpiration`](KeyExpiration.md)

## Properties

### expiredKeyEpoch?

> `optional` **expiredKeyEpoch**: `null` \| `number`

Defined in: [WAProto/index.d.ts:10178](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10178)

#### Implementation of

[`IKeyExpiration`](../interfaces/IKeyExpiration.md).[`expiredKeyEpoch`](../interfaces/IKeyExpiration.md#expiredkeyepoch)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10184](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10184)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`KeyExpiration`](KeyExpiration.md)

Defined in: [WAProto/index.d.ts:10179](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10179)

#### Parameters

##### properties?

[`IKeyExpiration`](../interfaces/IKeyExpiration.md)

#### Returns

[`KeyExpiration`](KeyExpiration.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`KeyExpiration`](KeyExpiration.md)

Defined in: [WAProto/index.d.ts:10181](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10181)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`KeyExpiration`](KeyExpiration.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10180](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10180)

#### Parameters

##### m

[`IKeyExpiration`](../interfaces/IKeyExpiration.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`KeyExpiration`](KeyExpiration.md)

Defined in: [WAProto/index.d.ts:10182](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10182)

#### Parameters

##### d

#### Returns

[`KeyExpiration`](KeyExpiration.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10185](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10185)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10183](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10183)

#### Parameters

##### m

[`KeyExpiration`](KeyExpiration.md)

##### o?

`IConversionOptions`

#### Returns

`object`
