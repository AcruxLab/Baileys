# Class: BotLinkedAccount

Defined in: [WAProto/index.d.ts:901](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L901)

## Implements

- [`IBotLinkedAccount`](../interfaces/IBotLinkedAccount.md)

## Constructors

### new BotLinkedAccount()

> **new BotLinkedAccount**(`p`?): [`BotLinkedAccount`](BotLinkedAccount.md)

Defined in: [WAProto/index.d.ts:902](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L902)

#### Parameters

##### p?

[`IBotLinkedAccount`](../interfaces/IBotLinkedAccount.md)

#### Returns

[`BotLinkedAccount`](BotLinkedAccount.md)

## Properties

### type?

> `optional` **type**: `null` \| [`BOT_LINKED_ACCOUNT_TYPE_1P`](../namespaces/BotLinkedAccount/enumerations/BotLinkedAccountType.md#bot_linked_account_type_1p)

Defined in: [WAProto/index.d.ts:903](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L903)

#### Implementation of

[`IBotLinkedAccount`](../interfaces/IBotLinkedAccount.md).[`type`](../interfaces/IBotLinkedAccount.md#type)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:909](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L909)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`BotLinkedAccount`](BotLinkedAccount.md)

Defined in: [WAProto/index.d.ts:904](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L904)

#### Parameters

##### properties?

[`IBotLinkedAccount`](../interfaces/IBotLinkedAccount.md)

#### Returns

[`BotLinkedAccount`](BotLinkedAccount.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`BotLinkedAccount`](BotLinkedAccount.md)

Defined in: [WAProto/index.d.ts:906](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L906)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`BotLinkedAccount`](BotLinkedAccount.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:905](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L905)

#### Parameters

##### m

[`IBotLinkedAccount`](../interfaces/IBotLinkedAccount.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`BotLinkedAccount`](BotLinkedAccount.md)

Defined in: [WAProto/index.d.ts:907](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L907)

#### Parameters

##### d

#### Returns

[`BotLinkedAccount`](BotLinkedAccount.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:910](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L910)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:908](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L908)

#### Parameters

##### m

[`BotLinkedAccount`](BotLinkedAccount.md)

##### o?

`IConversionOptions`

#### Returns

`object`
