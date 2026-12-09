# Class: LocalizedName

Defined in: [WAProto/index.d.ts:4091](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4091)

## Implements

- [`ILocalizedName`](../interfaces/ILocalizedName.md)

## Constructors

### new LocalizedName()

> **new LocalizedName**(`p`?): [`LocalizedName`](LocalizedName.md)

Defined in: [WAProto/index.d.ts:4092](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4092)

#### Parameters

##### p?

[`ILocalizedName`](../interfaces/ILocalizedName.md)

#### Returns

[`LocalizedName`](LocalizedName.md)

## Properties

### lc?

> `optional` **lc**: `null` \| `string`

Defined in: [WAProto/index.d.ts:4094](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4094)

#### Implementation of

[`ILocalizedName`](../interfaces/ILocalizedName.md).[`lc`](../interfaces/ILocalizedName.md#lc)

***

### lg?

> `optional` **lg**: `null` \| `string`

Defined in: [WAProto/index.d.ts:4093](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4093)

#### Implementation of

[`ILocalizedName`](../interfaces/ILocalizedName.md).[`lg`](../interfaces/ILocalizedName.md#lg)

***

### verifiedName?

> `optional` **verifiedName**: `null` \| `string`

Defined in: [WAProto/index.d.ts:4095](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4095)

#### Implementation of

[`ILocalizedName`](../interfaces/ILocalizedName.md).[`verifiedName`](../interfaces/ILocalizedName.md#verifiedname)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4101](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4101)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LocalizedName`](LocalizedName.md)

Defined in: [WAProto/index.d.ts:4096](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4096)

#### Parameters

##### properties?

[`ILocalizedName`](../interfaces/ILocalizedName.md)

#### Returns

[`LocalizedName`](LocalizedName.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LocalizedName`](LocalizedName.md)

Defined in: [WAProto/index.d.ts:4098](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4098)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LocalizedName`](LocalizedName.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4097](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4097)

#### Parameters

##### m

[`ILocalizedName`](../interfaces/ILocalizedName.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LocalizedName`](LocalizedName.md)

Defined in: [WAProto/index.d.ts:4099](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4099)

#### Parameters

##### d

#### Returns

[`LocalizedName`](LocalizedName.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4102](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4102)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4100](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4100)

#### Parameters

##### m

[`LocalizedName`](LocalizedName.md)

##### o?

`IConversionOptions`

#### Returns

`object`
