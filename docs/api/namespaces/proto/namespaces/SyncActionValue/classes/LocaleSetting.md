# Class: LocaleSetting

Defined in: [WAProto/index.d.ts:10290](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10290)

## Implements

- [`ILocaleSetting`](../interfaces/ILocaleSetting.md)

## Constructors

### new LocaleSetting()

> **new LocaleSetting**(`p`?): [`LocaleSetting`](LocaleSetting.md)

Defined in: [WAProto/index.d.ts:10291](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10291)

#### Parameters

##### p?

[`ILocaleSetting`](../interfaces/ILocaleSetting.md)

#### Returns

[`LocaleSetting`](LocaleSetting.md)

## Properties

### locale?

> `optional` **locale**: `null` \| `string`

Defined in: [WAProto/index.d.ts:10292](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10292)

#### Implementation of

[`ILocaleSetting`](../interfaces/ILocaleSetting.md).[`locale`](../interfaces/ILocaleSetting.md#locale)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10298](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10298)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LocaleSetting`](LocaleSetting.md)

Defined in: [WAProto/index.d.ts:10293](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10293)

#### Parameters

##### properties?

[`ILocaleSetting`](../interfaces/ILocaleSetting.md)

#### Returns

[`LocaleSetting`](LocaleSetting.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LocaleSetting`](LocaleSetting.md)

Defined in: [WAProto/index.d.ts:10295](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10295)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LocaleSetting`](LocaleSetting.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10294](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10294)

#### Parameters

##### m

[`ILocaleSetting`](../interfaces/ILocaleSetting.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LocaleSetting`](LocaleSetting.md)

Defined in: [WAProto/index.d.ts:10296](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10296)

#### Parameters

##### d

#### Returns

[`LocaleSetting`](LocaleSetting.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10299](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10299)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10297](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10297)

#### Parameters

##### m

[`LocaleSetting`](LocaleSetting.md)

##### o?

`IConversionOptions`

#### Returns

`object`
