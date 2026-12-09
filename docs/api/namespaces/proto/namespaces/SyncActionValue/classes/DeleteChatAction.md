# Class: DeleteChatAction

Defined in: [WAProto/index.d.ts:10073](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10073)

## Implements

- [`IDeleteChatAction`](../interfaces/IDeleteChatAction.md)

## Constructors

### new DeleteChatAction()

> **new DeleteChatAction**(`p`?): [`DeleteChatAction`](DeleteChatAction.md)

Defined in: [WAProto/index.d.ts:10074](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10074)

#### Parameters

##### p?

[`IDeleteChatAction`](../interfaces/IDeleteChatAction.md)

#### Returns

[`DeleteChatAction`](DeleteChatAction.md)

## Properties

### messageRange?

> `optional` **messageRange**: `null` \| [`ISyncActionMessageRange`](../interfaces/ISyncActionMessageRange.md)

Defined in: [WAProto/index.d.ts:10075](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10075)

#### Implementation of

[`IDeleteChatAction`](../interfaces/IDeleteChatAction.md).[`messageRange`](../interfaces/IDeleteChatAction.md#messagerange)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10081](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10081)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`DeleteChatAction`](DeleteChatAction.md)

Defined in: [WAProto/index.d.ts:10076](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10076)

#### Parameters

##### properties?

[`IDeleteChatAction`](../interfaces/IDeleteChatAction.md)

#### Returns

[`DeleteChatAction`](DeleteChatAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`DeleteChatAction`](DeleteChatAction.md)

Defined in: [WAProto/index.d.ts:10078](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10078)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`DeleteChatAction`](DeleteChatAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10077](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10077)

#### Parameters

##### m

[`IDeleteChatAction`](../interfaces/IDeleteChatAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`DeleteChatAction`](DeleteChatAction.md)

Defined in: [WAProto/index.d.ts:10079](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10079)

#### Parameters

##### d

#### Returns

[`DeleteChatAction`](DeleteChatAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10082](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10082)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10080](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10080)

#### Parameters

##### m

[`DeleteChatAction`](DeleteChatAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
