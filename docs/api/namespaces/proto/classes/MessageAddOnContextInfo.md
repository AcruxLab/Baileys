# Class: MessageAddOnContextInfo

Defined in: [WAProto/index.d.ts:8110](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8110)

## Implements

- [`IMessageAddOnContextInfo`](../interfaces/IMessageAddOnContextInfo.md)

## Constructors

### new MessageAddOnContextInfo()

> **new MessageAddOnContextInfo**(`p`?): [`MessageAddOnContextInfo`](MessageAddOnContextInfo.md)

Defined in: [WAProto/index.d.ts:8111](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8111)

#### Parameters

##### p?

[`IMessageAddOnContextInfo`](../interfaces/IMessageAddOnContextInfo.md)

#### Returns

[`MessageAddOnContextInfo`](MessageAddOnContextInfo.md)

## Properties

### messageAddOnDurationInSecs?

> `optional` **messageAddOnDurationInSecs**: `null` \| `number`

Defined in: [WAProto/index.d.ts:8112](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8112)

#### Implementation of

[`IMessageAddOnContextInfo`](../interfaces/IMessageAddOnContextInfo.md).[`messageAddOnDurationInSecs`](../interfaces/IMessageAddOnContextInfo.md#messageaddondurationinsecs)

***

### messageAddOnExpiryType?

> `optional` **messageAddOnExpiryType**: `null` \| [`MessageAddonExpiryType`](../namespaces/MessageContextInfo/enumerations/MessageAddonExpiryType.md)

Defined in: [WAProto/index.d.ts:8113](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8113)

#### Implementation of

[`IMessageAddOnContextInfo`](../interfaces/IMessageAddOnContextInfo.md).[`messageAddOnExpiryType`](../interfaces/IMessageAddOnContextInfo.md#messageaddonexpirytype)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:8119](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8119)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`MessageAddOnContextInfo`](MessageAddOnContextInfo.md)

Defined in: [WAProto/index.d.ts:8114](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8114)

#### Parameters

##### properties?

[`IMessageAddOnContextInfo`](../interfaces/IMessageAddOnContextInfo.md)

#### Returns

[`MessageAddOnContextInfo`](MessageAddOnContextInfo.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`MessageAddOnContextInfo`](MessageAddOnContextInfo.md)

Defined in: [WAProto/index.d.ts:8116](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8116)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`MessageAddOnContextInfo`](MessageAddOnContextInfo.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:8115](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8115)

#### Parameters

##### m

[`IMessageAddOnContextInfo`](../interfaces/IMessageAddOnContextInfo.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`MessageAddOnContextInfo`](MessageAddOnContextInfo.md)

Defined in: [WAProto/index.d.ts:8117](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8117)

#### Parameters

##### d

#### Returns

[`MessageAddOnContextInfo`](MessageAddOnContextInfo.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:8120](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8120)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:8118](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8118)

#### Parameters

##### m

[`MessageAddOnContextInfo`](MessageAddOnContextInfo.md)

##### o?

`IConversionOptions`

#### Returns

`object`
