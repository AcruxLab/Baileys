# Class: Citation

Defined in: [WAProto/index.d.ts:1985](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1985)

## Implements

- [`ICitation`](../interfaces/ICitation.md)

## Constructors

### new Citation()

> **new Citation**(`p`?): [`Citation`](Citation.md)

Defined in: [WAProto/index.d.ts:1986](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1986)

#### Parameters

##### p?

[`ICitation`](../interfaces/ICitation.md)

#### Returns

[`Citation`](Citation.md)

## Properties

### cmsId

> **cmsId**: `string`

Defined in: [WAProto/index.d.ts:1989](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1989)

#### Implementation of

[`ICitation`](../interfaces/ICitation.md).[`cmsId`](../interfaces/ICitation.md#cmsid)

***

### imageUrl

> **imageUrl**: `string`

Defined in: [WAProto/index.d.ts:1990](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1990)

#### Implementation of

[`ICitation`](../interfaces/ICitation.md).[`imageUrl`](../interfaces/ICitation.md#imageurl)

***

### subtitle

> **subtitle**: `string`

Defined in: [WAProto/index.d.ts:1988](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1988)

#### Implementation of

[`ICitation`](../interfaces/ICitation.md).[`subtitle`](../interfaces/ICitation.md#subtitle)

***

### title

> **title**: `string`

Defined in: [WAProto/index.d.ts:1987](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1987)

#### Implementation of

[`ICitation`](../interfaces/ICitation.md).[`title`](../interfaces/ICitation.md#title)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1996](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1996)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Citation`](Citation.md)

Defined in: [WAProto/index.d.ts:1991](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1991)

#### Parameters

##### properties?

[`ICitation`](../interfaces/ICitation.md)

#### Returns

[`Citation`](Citation.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Citation`](Citation.md)

Defined in: [WAProto/index.d.ts:1993](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1993)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Citation`](Citation.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1992](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1992)

#### Parameters

##### m

[`ICitation`](../interfaces/ICitation.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Citation`](Citation.md)

Defined in: [WAProto/index.d.ts:1994](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1994)

#### Parameters

##### d

#### Returns

[`Citation`](Citation.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1997](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1997)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1995](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1995)

#### Parameters

##### m

[`Citation`](Citation.md)

##### o?

`IConversionOptions`

#### Returns

`object`
