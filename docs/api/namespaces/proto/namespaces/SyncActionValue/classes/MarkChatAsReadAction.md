# Class: MarkChatAsReadAction

Defined in: [WAProto/index.d.ts:10323](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10323)

## Implements

- [`IMarkChatAsReadAction`](../interfaces/IMarkChatAsReadAction.md)

## Constructors

### new MarkChatAsReadAction()

> **new MarkChatAsReadAction**(`p`?): [`MarkChatAsReadAction`](MarkChatAsReadAction.md)

Defined in: [WAProto/index.d.ts:10324](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10324)

#### Parameters

##### p?

[`IMarkChatAsReadAction`](../interfaces/IMarkChatAsReadAction.md)

#### Returns

[`MarkChatAsReadAction`](MarkChatAsReadAction.md)

## Properties

### messageRange?

> `optional` **messageRange**: `null` \| [`ISyncActionMessageRange`](../interfaces/ISyncActionMessageRange.md)

Defined in: [WAProto/index.d.ts:10326](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10326)

#### Implementation of

[`IMarkChatAsReadAction`](../interfaces/IMarkChatAsReadAction.md).[`messageRange`](../interfaces/IMarkChatAsReadAction.md#messagerange)

***

### read?

> `optional` **read**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10325](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10325)

#### Implementation of

[`IMarkChatAsReadAction`](../interfaces/IMarkChatAsReadAction.md).[`read`](../interfaces/IMarkChatAsReadAction.md#read)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10332](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10332)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`MarkChatAsReadAction`](MarkChatAsReadAction.md)

Defined in: [WAProto/index.d.ts:10327](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10327)

#### Parameters

##### properties?

[`IMarkChatAsReadAction`](../interfaces/IMarkChatAsReadAction.md)

#### Returns

[`MarkChatAsReadAction`](MarkChatAsReadAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`MarkChatAsReadAction`](MarkChatAsReadAction.md)

Defined in: [WAProto/index.d.ts:10329](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10329)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`MarkChatAsReadAction`](MarkChatAsReadAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10328](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10328)

#### Parameters

##### m

[`IMarkChatAsReadAction`](../interfaces/IMarkChatAsReadAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`MarkChatAsReadAction`](MarkChatAsReadAction.md)

Defined in: [WAProto/index.d.ts:10330](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10330)

#### Parameters

##### d

#### Returns

[`MarkChatAsReadAction`](MarkChatAsReadAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10333](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10333)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10331](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10331)

#### Parameters

##### m

[`MarkChatAsReadAction`](MarkChatAsReadAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
