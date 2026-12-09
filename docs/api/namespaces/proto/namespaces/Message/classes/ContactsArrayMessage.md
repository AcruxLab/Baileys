# Class: ContactsArrayMessage

Defined in: [WAProto/index.d.ts:5054](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5054)

## Implements

- [`IContactsArrayMessage`](../interfaces/IContactsArrayMessage.md)

## Constructors

### new ContactsArrayMessage()

> **new ContactsArrayMessage**(`p`?): [`ContactsArrayMessage`](ContactsArrayMessage.md)

Defined in: [WAProto/index.d.ts:5055](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5055)

#### Parameters

##### p?

[`IContactsArrayMessage`](../interfaces/IContactsArrayMessage.md)

#### Returns

[`ContactsArrayMessage`](ContactsArrayMessage.md)

## Properties

### contacts

> **contacts**: [`IContactMessage`](../interfaces/IContactMessage.md)[]

Defined in: [WAProto/index.d.ts:5057](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5057)

#### Implementation of

[`IContactsArrayMessage`](../interfaces/IContactsArrayMessage.md).[`contacts`](../interfaces/IContactsArrayMessage.md#contacts)

***

### contextInfo?

> `optional` **contextInfo**: `null` \| [`IContextInfo`](../../../interfaces/IContextInfo.md)

Defined in: [WAProto/index.d.ts:5058](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5058)

#### Implementation of

[`IContactsArrayMessage`](../interfaces/IContactsArrayMessage.md).[`contextInfo`](../interfaces/IContactsArrayMessage.md#contextinfo)

***

### displayName?

> `optional` **displayName**: `null` \| `string`

Defined in: [WAProto/index.d.ts:5056](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5056)

#### Implementation of

[`IContactsArrayMessage`](../interfaces/IContactsArrayMessage.md).[`displayName`](../interfaces/IContactsArrayMessage.md#displayname)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:5064](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5064)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`ContactsArrayMessage`](ContactsArrayMessage.md)

Defined in: [WAProto/index.d.ts:5059](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5059)

#### Parameters

##### properties?

[`IContactsArrayMessage`](../interfaces/IContactsArrayMessage.md)

#### Returns

[`ContactsArrayMessage`](ContactsArrayMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`ContactsArrayMessage`](ContactsArrayMessage.md)

Defined in: [WAProto/index.d.ts:5061](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5061)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`ContactsArrayMessage`](ContactsArrayMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:5060](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5060)

#### Parameters

##### m

[`IContactsArrayMessage`](../interfaces/IContactsArrayMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`ContactsArrayMessage`](ContactsArrayMessage.md)

Defined in: [WAProto/index.d.ts:5062](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5062)

#### Parameters

##### d

#### Returns

[`ContactsArrayMessage`](ContactsArrayMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:5065](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5065)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:5063](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L5063)

#### Parameters

##### m

[`ContactsArrayMessage`](ContactsArrayMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
