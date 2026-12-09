# Class: CertChain

Defined in: [WAProto/index.d.ts:1784](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1784)

## Implements

- [`ICertChain`](../interfaces/ICertChain.md)

## Constructors

### new CertChain()

> **new CertChain**(`p`?): [`CertChain`](CertChain.md)

Defined in: [WAProto/index.d.ts:1785](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1785)

#### Parameters

##### p?

[`ICertChain`](../interfaces/ICertChain.md)

#### Returns

[`CertChain`](CertChain.md)

## Properties

### intermediate?

> `optional` **intermediate**: `null` \| [`INoiseCertificate`](../namespaces/CertChain/interfaces/INoiseCertificate.md)

Defined in: [WAProto/index.d.ts:1787](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1787)

#### Implementation of

[`ICertChain`](../interfaces/ICertChain.md).[`intermediate`](../interfaces/ICertChain.md#intermediate)

***

### leaf?

> `optional` **leaf**: `null` \| [`INoiseCertificate`](../namespaces/CertChain/interfaces/INoiseCertificate.md)

Defined in: [WAProto/index.d.ts:1786](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1786)

#### Implementation of

[`ICertChain`](../interfaces/ICertChain.md).[`leaf`](../interfaces/ICertChain.md#leaf)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1793](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1793)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`CertChain`](CertChain.md)

Defined in: [WAProto/index.d.ts:1788](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1788)

#### Parameters

##### properties?

[`ICertChain`](../interfaces/ICertChain.md)

#### Returns

[`CertChain`](CertChain.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`CertChain`](CertChain.md)

Defined in: [WAProto/index.d.ts:1790](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1790)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`CertChain`](CertChain.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1789](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1789)

#### Parameters

##### m

[`ICertChain`](../interfaces/ICertChain.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`CertChain`](CertChain.md)

Defined in: [WAProto/index.d.ts:1791](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1791)

#### Parameters

##### d

#### Returns

[`CertChain`](CertChain.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1794](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1794)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1792](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1792)

#### Parameters

##### m

[`CertChain`](CertChain.md)

##### o?

`IConversionOptions`

#### Returns

`object`
