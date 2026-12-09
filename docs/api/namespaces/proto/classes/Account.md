# Class: Account

Defined in: [WAProto/index.d.ts:594](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L594)

## Implements

- [`IAccount`](../interfaces/IAccount.md)

## Constructors

### new Account()

> **new Account**(`p`?): [`Account`](Account.md)

Defined in: [WAProto/index.d.ts:595](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L595)

#### Parameters

##### p?

[`IAccount`](../interfaces/IAccount.md)

#### Returns

[`Account`](Account.md)

## Properties

### countryCode?

> `optional` **countryCode**: `null` \| `string`

Defined in: [WAProto/index.d.ts:598](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L598)

#### Implementation of

[`IAccount`](../interfaces/IAccount.md).[`countryCode`](../interfaces/IAccount.md#countrycode)

***

### isUsernameDeleted?

> `optional` **isUsernameDeleted**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:599](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L599)

#### Implementation of

[`IAccount`](../interfaces/IAccount.md).[`isUsernameDeleted`](../interfaces/IAccount.md#isusernamedeleted)

***

### lid?

> `optional` **lid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:596](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L596)

#### Implementation of

[`IAccount`](../interfaces/IAccount.md).[`lid`](../interfaces/IAccount.md#lid)

***

### username?

> `optional` **username**: `null` \| `string`

Defined in: [WAProto/index.d.ts:597](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L597)

#### Implementation of

[`IAccount`](../interfaces/IAccount.md).[`username`](../interfaces/IAccount.md#username)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:605](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L605)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Account`](Account.md)

Defined in: [WAProto/index.d.ts:600](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L600)

#### Parameters

##### properties?

[`IAccount`](../interfaces/IAccount.md)

#### Returns

[`Account`](Account.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Account`](Account.md)

Defined in: [WAProto/index.d.ts:602](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L602)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Account`](Account.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:601](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L601)

#### Parameters

##### m

[`IAccount`](../interfaces/IAccount.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Account`](Account.md)

Defined in: [WAProto/index.d.ts:603](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L603)

#### Parameters

##### d

#### Returns

[`Account`](Account.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:606](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L606)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:604](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L604)

#### Parameters

##### m

[`Account`](Account.md)

##### o?

`IConversionOptions`

#### Returns

`object`
