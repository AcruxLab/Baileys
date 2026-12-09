# Class: DeleteMessageForMeAction

Defined in: [WAProto/index.d.ts:10108](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10108)

## Implements

- [`IDeleteMessageForMeAction`](../interfaces/IDeleteMessageForMeAction.md)

## Constructors

### new DeleteMessageForMeAction()

> **new DeleteMessageForMeAction**(`p`?): [`DeleteMessageForMeAction`](DeleteMessageForMeAction.md)

Defined in: [WAProto/index.d.ts:10109](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10109)

#### Parameters

##### p?

[`IDeleteMessageForMeAction`](../interfaces/IDeleteMessageForMeAction.md)

#### Returns

[`DeleteMessageForMeAction`](DeleteMessageForMeAction.md)

## Properties

### deleteMedia?

> `optional` **deleteMedia**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10110](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10110)

#### Implementation of

[`IDeleteMessageForMeAction`](../interfaces/IDeleteMessageForMeAction.md).[`deleteMedia`](../interfaces/IDeleteMessageForMeAction.md#deletemedia)

***

### messageTimestamp?

> `optional` **messageTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:10111](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10111)

#### Implementation of

[`IDeleteMessageForMeAction`](../interfaces/IDeleteMessageForMeAction.md).[`messageTimestamp`](../interfaces/IDeleteMessageForMeAction.md#messagetimestamp)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10117](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10117)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`DeleteMessageForMeAction`](DeleteMessageForMeAction.md)

Defined in: [WAProto/index.d.ts:10112](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10112)

#### Parameters

##### properties?

[`IDeleteMessageForMeAction`](../interfaces/IDeleteMessageForMeAction.md)

#### Returns

[`DeleteMessageForMeAction`](DeleteMessageForMeAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`DeleteMessageForMeAction`](DeleteMessageForMeAction.md)

Defined in: [WAProto/index.d.ts:10114](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10114)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`DeleteMessageForMeAction`](DeleteMessageForMeAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10113](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10113)

#### Parameters

##### m

[`IDeleteMessageForMeAction`](../interfaces/IDeleteMessageForMeAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`DeleteMessageForMeAction`](DeleteMessageForMeAction.md)

Defined in: [WAProto/index.d.ts:10115](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10115)

#### Parameters

##### d

#### Returns

[`DeleteMessageForMeAction`](DeleteMessageForMeAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10118](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10118)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10116](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10116)

#### Parameters

##### m

[`DeleteMessageForMeAction`](DeleteMessageForMeAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
