# Class: LidContactAction

Defined in: [WAProto/index.d.ts:10271](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10271)

## Implements

- [`ILidContactAction`](../interfaces/ILidContactAction.md)

## Constructors

### new LidContactAction()

> **new LidContactAction**(`p`?): [`LidContactAction`](LidContactAction.md)

Defined in: [WAProto/index.d.ts:10272](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10272)

#### Parameters

##### p?

[`ILidContactAction`](../interfaces/ILidContactAction.md)

#### Returns

[`LidContactAction`](LidContactAction.md)

## Properties

### firstName?

> `optional` **firstName**: `null` \| `string`

Defined in: [WAProto/index.d.ts:10274](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10274)

#### Implementation of

[`ILidContactAction`](../interfaces/ILidContactAction.md).[`firstName`](../interfaces/ILidContactAction.md#firstname)

***

### fullName?

> `optional` **fullName**: `null` \| `string`

Defined in: [WAProto/index.d.ts:10273](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10273)

#### Implementation of

[`ILidContactAction`](../interfaces/ILidContactAction.md).[`fullName`](../interfaces/ILidContactAction.md#fullname)

***

### saveOnPrimaryAddressbook?

> `optional` **saveOnPrimaryAddressbook**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10276](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10276)

#### Implementation of

[`ILidContactAction`](../interfaces/ILidContactAction.md).[`saveOnPrimaryAddressbook`](../interfaces/ILidContactAction.md#saveonprimaryaddressbook)

***

### username?

> `optional` **username**: `null` \| `string`

Defined in: [WAProto/index.d.ts:10275](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10275)

#### Implementation of

[`ILidContactAction`](../interfaces/ILidContactAction.md).[`username`](../interfaces/ILidContactAction.md#username)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10282](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10282)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`LidContactAction`](LidContactAction.md)

Defined in: [WAProto/index.d.ts:10277](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10277)

#### Parameters

##### properties?

[`ILidContactAction`](../interfaces/ILidContactAction.md)

#### Returns

[`LidContactAction`](LidContactAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`LidContactAction`](LidContactAction.md)

Defined in: [WAProto/index.d.ts:10279](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10279)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`LidContactAction`](LidContactAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10278](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10278)

#### Parameters

##### m

[`ILidContactAction`](../interfaces/ILidContactAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`LidContactAction`](LidContactAction.md)

Defined in: [WAProto/index.d.ts:10280](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10280)

#### Parameters

##### d

#### Returns

[`LidContactAction`](LidContactAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10283](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10283)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10281](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10281)

#### Parameters

##### m

[`LidContactAction`](LidContactAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
