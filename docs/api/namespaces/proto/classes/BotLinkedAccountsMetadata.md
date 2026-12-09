# Class: BotLinkedAccountsMetadata

Defined in: [WAProto/index.d.ts:926](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L926)

## Implements

- [`IBotLinkedAccountsMetadata`](../interfaces/IBotLinkedAccountsMetadata.md)

## Constructors

### new BotLinkedAccountsMetadata()

> **new BotLinkedAccountsMetadata**(`p`?): [`BotLinkedAccountsMetadata`](BotLinkedAccountsMetadata.md)

Defined in: [WAProto/index.d.ts:927](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L927)

#### Parameters

##### p?

[`IBotLinkedAccountsMetadata`](../interfaces/IBotLinkedAccountsMetadata.md)

#### Returns

[`BotLinkedAccountsMetadata`](BotLinkedAccountsMetadata.md)

## Properties

### acAuthTokens?

> `optional` **acAuthTokens**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:929](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L929)

#### Implementation of

[`IBotLinkedAccountsMetadata`](../interfaces/IBotLinkedAccountsMetadata.md).[`acAuthTokens`](../interfaces/IBotLinkedAccountsMetadata.md#acauthtokens)

***

### accounts

> **accounts**: [`IBotLinkedAccount`](../interfaces/IBotLinkedAccount.md)[]

Defined in: [WAProto/index.d.ts:928](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L928)

#### Implementation of

[`IBotLinkedAccountsMetadata`](../interfaces/IBotLinkedAccountsMetadata.md).[`accounts`](../interfaces/IBotLinkedAccountsMetadata.md#accounts)

***

### acErrorCode?

> `optional` **acErrorCode**: `null` \| `number`

Defined in: [WAProto/index.d.ts:930](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L930)

#### Implementation of

[`IBotLinkedAccountsMetadata`](../interfaces/IBotLinkedAccountsMetadata.md).[`acErrorCode`](../interfaces/IBotLinkedAccountsMetadata.md#acerrorcode)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:936](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L936)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotLinkedAccountsMetadata`](BotLinkedAccountsMetadata.md)

Defined in: [WAProto/index.d.ts:931](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L931)

#### Parameters

##### properties?

[`IBotLinkedAccountsMetadata`](../interfaces/IBotLinkedAccountsMetadata.md)

#### Returns

[`BotLinkedAccountsMetadata`](BotLinkedAccountsMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotLinkedAccountsMetadata`](BotLinkedAccountsMetadata.md)

Defined in: [WAProto/index.d.ts:933](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L933)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotLinkedAccountsMetadata`](BotLinkedAccountsMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:932](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L932)

#### Parameters

##### m

[`IBotLinkedAccountsMetadata`](../interfaces/IBotLinkedAccountsMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotLinkedAccountsMetadata`](BotLinkedAccountsMetadata.md)

Defined in: [WAProto/index.d.ts:934](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L934)

#### Parameters

##### d

#### Returns

[`BotLinkedAccountsMetadata`](BotLinkedAccountsMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:937](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L937)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:935](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L935)

#### Parameters

##### m

[`BotLinkedAccountsMetadata`](BotLinkedAccountsMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
