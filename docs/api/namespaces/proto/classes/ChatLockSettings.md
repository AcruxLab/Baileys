# Class: ChatLockSettings

Defined in: [WAProto/index.d.ts:1850](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1850)

## Implements

- [`IChatLockSettings`](../interfaces/IChatLockSettings.md)

## Constructors

### new ChatLockSettings()

> **new ChatLockSettings**(`p`?): [`ChatLockSettings`](ChatLockSettings.md)

Defined in: [WAProto/index.d.ts:1851](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1851)

#### Parameters

##### p?

[`IChatLockSettings`](../interfaces/IChatLockSettings.md)

#### Returns

[`ChatLockSettings`](ChatLockSettings.md)

## Properties

### hideLockedChats?

> `optional` **hideLockedChats**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:1852](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1852)

#### Implementation of

[`IChatLockSettings`](../interfaces/IChatLockSettings.md).[`hideLockedChats`](../interfaces/IChatLockSettings.md#hidelockedchats)

***

### secretCode?

> `optional` **secretCode**: `null` \| [`IUserPassword`](../interfaces/IUserPassword.md)

Defined in: [WAProto/index.d.ts:1853](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1853)

#### Implementation of

[`IChatLockSettings`](../interfaces/IChatLockSettings.md).[`secretCode`](../interfaces/IChatLockSettings.md#secretcode)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:1859](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1859)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`ChatLockSettings`](ChatLockSettings.md)

Defined in: [WAProto/index.d.ts:1854](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1854)

#### Parameters

##### properties?

[`IChatLockSettings`](../interfaces/IChatLockSettings.md)

#### Returns

[`ChatLockSettings`](ChatLockSettings.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`ChatLockSettings`](ChatLockSettings.md)

Defined in: [WAProto/index.d.ts:1856](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1856)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`ChatLockSettings`](ChatLockSettings.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:1855](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1855)

#### Parameters

##### m

[`IChatLockSettings`](../interfaces/IChatLockSettings.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`ChatLockSettings`](ChatLockSettings.md)

Defined in: [WAProto/index.d.ts:1857](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1857)

#### Parameters

##### d

#### Returns

[`ChatLockSettings`](ChatLockSettings.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:1860](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1860)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:1858](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L1858)

#### Parameters

##### m

[`ChatLockSettings`](ChatLockSettings.md)

##### o?

`IConversionOptions`

#### Returns

`object`
