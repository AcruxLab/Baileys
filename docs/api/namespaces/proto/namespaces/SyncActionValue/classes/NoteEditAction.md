# Class: NoteEditAction

Defined in: [WAProto/index.d.ts:10445](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10445)

## Implements

- [`INoteEditAction`](../interfaces/INoteEditAction.md)

## Constructors

### new NoteEditAction()

> **new NoteEditAction**(`p`?): [`NoteEditAction`](NoteEditAction.md)

Defined in: [WAProto/index.d.ts:10446](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10446)

#### Parameters

##### p?

[`INoteEditAction`](../interfaces/INoteEditAction.md)

#### Returns

[`NoteEditAction`](NoteEditAction.md)

## Properties

### chatJid?

> `optional` **chatJid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:10448](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10448)

#### Implementation of

[`INoteEditAction`](../interfaces/INoteEditAction.md).[`chatJid`](../interfaces/INoteEditAction.md#chatjid)

***

### createdAt?

> `optional` **createdAt**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:10449](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10449)

#### Implementation of

[`INoteEditAction`](../interfaces/INoteEditAction.md).[`createdAt`](../interfaces/INoteEditAction.md#createdat)

***

### deleted?

> `optional` **deleted**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10450](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10450)

#### Implementation of

[`INoteEditAction`](../interfaces/INoteEditAction.md).[`deleted`](../interfaces/INoteEditAction.md#deleted)

***

### type?

> `optional` **type**: `null` \| [`NoteType`](../namespaces/NoteEditAction/enumerations/NoteType.md)

Defined in: [WAProto/index.d.ts:10447](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10447)

#### Implementation of

[`INoteEditAction`](../interfaces/INoteEditAction.md).[`type`](../interfaces/INoteEditAction.md#type)

***

### unstructuredContent?

> `optional` **unstructuredContent**: `null` \| `string`

Defined in: [WAProto/index.d.ts:10451](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10451)

#### Implementation of

[`INoteEditAction`](../interfaces/INoteEditAction.md).[`unstructuredContent`](../interfaces/INoteEditAction.md#unstructuredcontent)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10457](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10457)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`NoteEditAction`](NoteEditAction.md)

Defined in: [WAProto/index.d.ts:10452](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10452)

#### Parameters

##### properties?

[`INoteEditAction`](../interfaces/INoteEditAction.md)

#### Returns

[`NoteEditAction`](NoteEditAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`NoteEditAction`](NoteEditAction.md)

Defined in: [WAProto/index.d.ts:10454](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10454)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`NoteEditAction`](NoteEditAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10453](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10453)

#### Parameters

##### m

[`INoteEditAction`](../interfaces/INoteEditAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`NoteEditAction`](NoteEditAction.md)

Defined in: [WAProto/index.d.ts:10455](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10455)

#### Parameters

##### d

#### Returns

[`NoteEditAction`](NoteEditAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10458](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10458)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10456](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10456)

#### Parameters

##### m

[`NoteEditAction`](NoteEditAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
