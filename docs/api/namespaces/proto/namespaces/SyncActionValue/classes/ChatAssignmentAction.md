# Class: ChatAssignmentAction

Defined in: [WAProto/index.d.ts:9927](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9927)

## Implements

- [`IChatAssignmentAction`](../interfaces/IChatAssignmentAction.md)

## Constructors

### new ChatAssignmentAction()

> **new ChatAssignmentAction**(`p`?): [`ChatAssignmentAction`](ChatAssignmentAction.md)

Defined in: [WAProto/index.d.ts:9928](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9928)

#### Parameters

##### p?

[`IChatAssignmentAction`](../interfaces/IChatAssignmentAction.md)

#### Returns

[`ChatAssignmentAction`](ChatAssignmentAction.md)

## Properties

### deviceAgentID?

> `optional` **deviceAgentID**: `null` \| `string`

Defined in: [WAProto/index.d.ts:9929](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9929)

#### Implementation of

[`IChatAssignmentAction`](../interfaces/IChatAssignmentAction.md).[`deviceAgentID`](../interfaces/IChatAssignmentAction.md#deviceagentid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:9935](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9935)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`ChatAssignmentAction`](ChatAssignmentAction.md)

Defined in: [WAProto/index.d.ts:9930](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9930)

#### Parameters

##### properties?

[`IChatAssignmentAction`](../interfaces/IChatAssignmentAction.md)

#### Returns

[`ChatAssignmentAction`](ChatAssignmentAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`ChatAssignmentAction`](ChatAssignmentAction.md)

Defined in: [WAProto/index.d.ts:9932](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9932)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`ChatAssignmentAction`](ChatAssignmentAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:9931](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9931)

#### Parameters

##### m

[`IChatAssignmentAction`](../interfaces/IChatAssignmentAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`ChatAssignmentAction`](ChatAssignmentAction.md)

Defined in: [WAProto/index.d.ts:9933](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9933)

#### Parameters

##### d

#### Returns

[`ChatAssignmentAction`](ChatAssignmentAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:9936](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9936)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:9934](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L9934)

#### Parameters

##### m

[`ChatAssignmentAction`](ChatAssignmentAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
