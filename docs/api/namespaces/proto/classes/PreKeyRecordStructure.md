# Class: PreKeyRecordStructure

Defined in: [WAProto/index.d.ts:9004](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9004)

## Implements

- [`IPreKeyRecordStructure`](../interfaces/IPreKeyRecordStructure.md)

## Constructors

### new PreKeyRecordStructure()

> **new PreKeyRecordStructure**(`p`?): [`PreKeyRecordStructure`](PreKeyRecordStructure.md)

Defined in: [WAProto/index.d.ts:9005](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9005)

#### Parameters

##### p?

[`IPreKeyRecordStructure`](../interfaces/IPreKeyRecordStructure.md)

#### Returns

[`PreKeyRecordStructure`](PreKeyRecordStructure.md)

## Properties

### id?

> `optional` **id**: `null` \| `number`

Defined in: [WAProto/index.d.ts:9006](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9006)

#### Implementation of

[`IPreKeyRecordStructure`](../interfaces/IPreKeyRecordStructure.md).[`id`](../interfaces/IPreKeyRecordStructure.md#id)

***

### privateKey?

> `optional` **privateKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:9008](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9008)

#### Implementation of

[`IPreKeyRecordStructure`](../interfaces/IPreKeyRecordStructure.md).[`privateKey`](../interfaces/IPreKeyRecordStructure.md#privatekey)

***

### publicKey?

> `optional` **publicKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:9007](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9007)

#### Implementation of

[`IPreKeyRecordStructure`](../interfaces/IPreKeyRecordStructure.md).[`publicKey`](../interfaces/IPreKeyRecordStructure.md#publickey)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:9014](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9014)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PreKeyRecordStructure`](PreKeyRecordStructure.md)

Defined in: [WAProto/index.d.ts:9009](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9009)

#### Parameters

##### properties?

[`IPreKeyRecordStructure`](../interfaces/IPreKeyRecordStructure.md)

#### Returns

[`PreKeyRecordStructure`](PreKeyRecordStructure.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PreKeyRecordStructure`](PreKeyRecordStructure.md)

Defined in: [WAProto/index.d.ts:9011](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9011)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PreKeyRecordStructure`](PreKeyRecordStructure.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:9010](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9010)

#### Parameters

##### m

[`IPreKeyRecordStructure`](../interfaces/IPreKeyRecordStructure.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PreKeyRecordStructure`](PreKeyRecordStructure.md)

Defined in: [WAProto/index.d.ts:9012](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9012)

#### Parameters

##### d

#### Returns

[`PreKeyRecordStructure`](PreKeyRecordStructure.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:9015](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9015)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:9013](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9013)

#### Parameters

##### m

[`PreKeyRecordStructure`](PreKeyRecordStructure.md)

##### o?

`IConversionOptions`

#### Returns

`object`
