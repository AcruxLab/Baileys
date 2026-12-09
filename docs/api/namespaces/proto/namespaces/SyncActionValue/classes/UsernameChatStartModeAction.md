# Class: UsernameChatStartModeAction

Defined in: [WAProto/index.d.ts:10925](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10925)

## Implements

- [`IUsernameChatStartModeAction`](../interfaces/IUsernameChatStartModeAction.md)

## Constructors

### new UsernameChatStartModeAction()

> **new UsernameChatStartModeAction**(`p`?): [`UsernameChatStartModeAction`](UsernameChatStartModeAction.md)

Defined in: [WAProto/index.d.ts:10926](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10926)

#### Parameters

##### p?

[`IUsernameChatStartModeAction`](../interfaces/IUsernameChatStartModeAction.md)

#### Returns

[`UsernameChatStartModeAction`](UsernameChatStartModeAction.md)

## Properties

### chatStartMode?

> `optional` **chatStartMode**: `null` \| [`ChatStartMode`](../namespaces/UsernameChatStartModeAction/enumerations/ChatStartMode.md)

Defined in: [WAProto/index.d.ts:10927](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10927)

#### Implementation of

[`IUsernameChatStartModeAction`](../interfaces/IUsernameChatStartModeAction.md).[`chatStartMode`](../interfaces/IUsernameChatStartModeAction.md#chatstartmode)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10933](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10933)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`UsernameChatStartModeAction`](UsernameChatStartModeAction.md)

Defined in: [WAProto/index.d.ts:10928](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10928)

#### Parameters

##### properties?

[`IUsernameChatStartModeAction`](../interfaces/IUsernameChatStartModeAction.md)

#### Returns

[`UsernameChatStartModeAction`](UsernameChatStartModeAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`UsernameChatStartModeAction`](UsernameChatStartModeAction.md)

Defined in: [WAProto/index.d.ts:10930](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10930)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`UsernameChatStartModeAction`](UsernameChatStartModeAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10929](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10929)

#### Parameters

##### m

[`IUsernameChatStartModeAction`](../interfaces/IUsernameChatStartModeAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`UsernameChatStartModeAction`](UsernameChatStartModeAction.md)

Defined in: [WAProto/index.d.ts:10931](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10931)

#### Parameters

##### d

#### Returns

[`UsernameChatStartModeAction`](UsernameChatStartModeAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10934](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10934)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10932](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10932)

#### Parameters

##### m

[`UsernameChatStartModeAction`](UsernameChatStartModeAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
