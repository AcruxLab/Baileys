# Class: Details

Defined in: [WAProto/index.d.ts:1827](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1827)

## Implements

- [`IDetails`](../interfaces/IDetails.md)

## Constructors

### new Details()

> **new Details**(`p`?): [`Details`](Details.md)

Defined in: [WAProto/index.d.ts:1828](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1828)

#### Parameters

##### p?

[`IDetails`](../interfaces/IDetails.md)

#### Returns

[`Details`](Details.md)

## Properties

### issuerSerial?

> `optional` **issuerSerial**: `null` \| `number`

Defined in: [WAProto/index.d.ts:1830](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1830)

#### Implementation of

[`IDetails`](../interfaces/IDetails.md).[`issuerSerial`](../interfaces/IDetails.md#issuerserial)

***

### key?

> `optional` **key**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:1831](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1831)

#### Implementation of

[`IDetails`](../interfaces/IDetails.md).[`key`](../interfaces/IDetails.md#key)

***

### notAfter?

> `optional` **notAfter**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:1833](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1833)

#### Implementation of

[`IDetails`](../interfaces/IDetails.md).[`notAfter`](../interfaces/IDetails.md#notafter)

***

### notBefore?

> `optional` **notBefore**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:1832](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1832)

#### Implementation of

[`IDetails`](../interfaces/IDetails.md).[`notBefore`](../interfaces/IDetails.md#notbefore)

***

### serial?

> `optional` **serial**: `null` \| `number`

Defined in: [WAProto/index.d.ts:1829](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1829)

#### Implementation of

[`IDetails`](../interfaces/IDetails.md).[`serial`](../interfaces/IDetails.md#serial)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1839](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1839)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Details`](Details.md)

Defined in: [WAProto/index.d.ts:1834](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1834)

#### Parameters

##### properties?

[`IDetails`](../interfaces/IDetails.md)

#### Returns

[`Details`](Details.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Details`](Details.md)

Defined in: [WAProto/index.d.ts:1836](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1836)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Details`](Details.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1835](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1835)

#### Parameters

##### m

[`IDetails`](../interfaces/IDetails.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Details`](Details.md)

Defined in: [WAProto/index.d.ts:1837](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1837)

#### Parameters

##### d

#### Returns

[`Details`](Details.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1840](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1840)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1838](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1838)

#### Parameters

##### m

[`Details`](Details.md)

##### o?

`IConversionOptions`

#### Returns

`object`
