# Class: ProloguePayload

Defined in: [WAProto/index.d.ts:9129](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9129)

## Implements

- [`IProloguePayload`](../interfaces/IProloguePayload.md)

## Constructors

### new ProloguePayload()

> **new ProloguePayload**(`p`?): [`ProloguePayload`](ProloguePayload.md)

Defined in: [WAProto/index.d.ts:9130](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9130)

#### Parameters

##### p?

[`IProloguePayload`](../interfaces/IProloguePayload.md)

#### Returns

[`ProloguePayload`](ProloguePayload.md)

## Properties

### commitment?

> `optional` **commitment**: `null` \| [`ICompanionCommitment`](../interfaces/ICompanionCommitment.md)

Defined in: [WAProto/index.d.ts:9132](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9132)

#### Implementation of

[`IProloguePayload`](../interfaces/IProloguePayload.md).[`commitment`](../interfaces/IProloguePayload.md#commitment)

***

### companionEphemeralIdentity?

> `optional` **companionEphemeralIdentity**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:9131](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9131)

#### Implementation of

[`IProloguePayload`](../interfaces/IProloguePayload.md).[`companionEphemeralIdentity`](../interfaces/IProloguePayload.md#companionephemeralidentity)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:9138](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9138)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`ProloguePayload`](ProloguePayload.md)

Defined in: [WAProto/index.d.ts:9133](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9133)

#### Parameters

##### properties?

[`IProloguePayload`](../interfaces/IProloguePayload.md)

#### Returns

[`ProloguePayload`](ProloguePayload.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`ProloguePayload`](ProloguePayload.md)

Defined in: [WAProto/index.d.ts:9135](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9135)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`ProloguePayload`](ProloguePayload.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:9134](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9134)

#### Parameters

##### m

[`IProloguePayload`](../interfaces/IProloguePayload.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`ProloguePayload`](ProloguePayload.md)

Defined in: [WAProto/index.d.ts:9136](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9136)

#### Parameters

##### d

#### Returns

[`ProloguePayload`](ProloguePayload.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:9139](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9139)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:9137](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9137)

#### Parameters

##### m

[`ProloguePayload`](ProloguePayload.md)

##### o?

`IConversionOptions`

#### Returns

`object`
