# Class: LockChatAction

Defined in: [WAProto/index.d.ts:10306](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10306)

## Implements

- [`ILockChatAction`](../interfaces/ILockChatAction.md)

## Constructors

### new LockChatAction()

> **new LockChatAction**(`p`?): [`LockChatAction`](LockChatAction.md)

Defined in: [WAProto/index.d.ts:10307](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10307)

#### Parameters

##### p?

[`ILockChatAction`](../interfaces/ILockChatAction.md)

#### Returns

[`LockChatAction`](LockChatAction.md)

## Properties

### locked?

> `optional` **locked**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10308](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10308)

#### Implementation of

[`ILockChatAction`](../interfaces/ILockChatAction.md).[`locked`](../interfaces/ILockChatAction.md#locked)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10314](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10314)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LockChatAction`](LockChatAction.md)

Defined in: [WAProto/index.d.ts:10309](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10309)

#### Parameters

##### properties?

[`ILockChatAction`](../interfaces/ILockChatAction.md)

#### Returns

[`LockChatAction`](LockChatAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LockChatAction`](LockChatAction.md)

Defined in: [WAProto/index.d.ts:10311](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10311)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LockChatAction`](LockChatAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10310](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10310)

#### Parameters

##### m

[`ILockChatAction`](../interfaces/ILockChatAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LockChatAction`](LockChatAction.md)

Defined in: [WAProto/index.d.ts:10312](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10312)

#### Parameters

##### d

#### Returns

[`LockChatAction`](LockChatAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10315](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10315)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10313](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10313)

#### Parameters

##### m

[`LockChatAction`](LockChatAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
