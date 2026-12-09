# Class: GroupParticipant

Defined in: [WAProto/index.d.ts:3571](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3571)

## Implements

- [`IGroupParticipant`](../interfaces/IGroupParticipant.md)

## Constructors

### new GroupParticipant()

> **new GroupParticipant**(`p`?): [`GroupParticipant`](GroupParticipant.md)

Defined in: [WAProto/index.d.ts:3572](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3572)

#### Parameters

##### p?

[`IGroupParticipant`](../interfaces/IGroupParticipant.md)

#### Returns

[`GroupParticipant`](GroupParticipant.md)

## Properties

### rank?

> `optional` **rank**: `null` \| [`Rank`](../namespaces/GroupParticipant/enumerations/Rank.md)

Defined in: [WAProto/index.d.ts:3574](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3574)

#### Implementation of

[`IGroupParticipant`](../interfaces/IGroupParticipant.md).[`rank`](../interfaces/IGroupParticipant.md#rank)

***

### userJid

> **userJid**: `string`

Defined in: [WAProto/index.d.ts:3573](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3573)

#### Implementation of

[`IGroupParticipant`](../interfaces/IGroupParticipant.md).[`userJid`](../interfaces/IGroupParticipant.md#userjid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3580](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3580)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`GroupParticipant`](GroupParticipant.md)

Defined in: [WAProto/index.d.ts:3575](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3575)

#### Parameters

##### properties?

[`IGroupParticipant`](../interfaces/IGroupParticipant.md)

#### Returns

[`GroupParticipant`](GroupParticipant.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`GroupParticipant`](GroupParticipant.md)

Defined in: [WAProto/index.d.ts:3577](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3577)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`GroupParticipant`](GroupParticipant.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3576](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3576)

#### Parameters

##### m

[`IGroupParticipant`](../interfaces/IGroupParticipant.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`GroupParticipant`](GroupParticipant.md)

Defined in: [WAProto/index.d.ts:3578](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3578)

#### Parameters

##### d

#### Returns

[`GroupParticipant`](GroupParticipant.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3581](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3581)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3579](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3579)

#### Parameters

##### m

[`GroupParticipant`](GroupParticipant.md)

##### o?

`IConversionOptions`

#### Returns

`object`
