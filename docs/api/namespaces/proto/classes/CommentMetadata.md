# Class: CommentMetadata

Defined in: [WAProto/index.d.ts:2429](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2429)

## Implements

- [`ICommentMetadata`](../interfaces/ICommentMetadata.md)

## Constructors

### new CommentMetadata()

> **new CommentMetadata**(`p`?): [`CommentMetadata`](CommentMetadata.md)

Defined in: [WAProto/index.d.ts:2430](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2430)

#### Parameters

##### p?

[`ICommentMetadata`](../interfaces/ICommentMetadata.md)

#### Returns

[`CommentMetadata`](CommentMetadata.md)

## Properties

### commentParentKey?

> `optional` **commentParentKey**: `null` \| [`IMessageKey`](../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:2431](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2431)

#### Implementation of

[`ICommentMetadata`](../interfaces/ICommentMetadata.md).[`commentParentKey`](../interfaces/ICommentMetadata.md#commentparentkey)

***

### replyCount?

> `optional` **replyCount**: `null` \| `number`

Defined in: [WAProto/index.d.ts:2432](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2432)

#### Implementation of

[`ICommentMetadata`](../interfaces/ICommentMetadata.md).[`replyCount`](../interfaces/ICommentMetadata.md#replycount)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:2438](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2438)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`CommentMetadata`](CommentMetadata.md)

Defined in: [WAProto/index.d.ts:2433](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2433)

#### Parameters

##### properties?

[`ICommentMetadata`](../interfaces/ICommentMetadata.md)

#### Returns

[`CommentMetadata`](CommentMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`CommentMetadata`](CommentMetadata.md)

Defined in: [WAProto/index.d.ts:2435](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2435)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`CommentMetadata`](CommentMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:2434](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2434)

#### Parameters

##### m

[`ICommentMetadata`](../interfaces/ICommentMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`CommentMetadata`](CommentMetadata.md)

Defined in: [WAProto/index.d.ts:2436](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2436)

#### Parameters

##### d

#### Returns

[`CommentMetadata`](CommentMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:2439](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2439)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:2437](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2437)

#### Parameters

##### m

[`CommentMetadata`](CommentMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
