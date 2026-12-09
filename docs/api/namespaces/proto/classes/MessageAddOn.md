# Class: MessageAddOn

Defined in: [WAProto/index.d.ts:8075](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8075)

## Implements

- [`IMessageAddOn`](../interfaces/IMessageAddOn.md)

## Constructors

### new MessageAddOn()

> **new MessageAddOn**(`p`?): [`MessageAddOn`](MessageAddOn.md)

Defined in: [WAProto/index.d.ts:8076](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8076)

#### Parameters

##### p?

[`IMessageAddOn`](../interfaces/IMessageAddOn.md)

#### Returns

[`MessageAddOn`](MessageAddOn.md)

## Properties

### addOnContextInfo?

> `optional` **addOnContextInfo**: `null` \| [`IMessageAddOnContextInfo`](../interfaces/IMessageAddOnContextInfo.md)

Defined in: [WAProto/index.d.ts:8082](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8082)

#### Implementation of

[`IMessageAddOn`](../interfaces/IMessageAddOn.md).[`addOnContextInfo`](../interfaces/IMessageAddOn.md#addoncontextinfo)

***

### legacyMessage?

> `optional` **legacyMessage**: `null` \| [`ILegacyMessage`](../interfaces/ILegacyMessage.md)

Defined in: [WAProto/index.d.ts:8084](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8084)

#### Implementation of

[`IMessageAddOn`](../interfaces/IMessageAddOn.md).[`legacyMessage`](../interfaces/IMessageAddOn.md#legacymessage)

***

### messageAddOn?

> `optional` **messageAddOn**: `null` \| [`IMessage`](../interfaces/IMessage.md)

Defined in: [WAProto/index.d.ts:8078](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8078)

#### Implementation of

[`IMessageAddOn`](../interfaces/IMessageAddOn.md).[`messageAddOn`](../interfaces/IMessageAddOn.md#messageaddon)

***

### messageAddOnKey?

> `optional` **messageAddOnKey**: `null` \| [`IMessageKey`](../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:8083](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8083)

#### Implementation of

[`IMessageAddOn`](../interfaces/IMessageAddOn.md).[`messageAddOnKey`](../interfaces/IMessageAddOn.md#messageaddonkey)

***

### messageAddOnType?

> `optional` **messageAddOnType**: `null` \| [`MessageAddOnType`](../namespaces/MessageAddOn/enumerations/MessageAddOnType.md)

Defined in: [WAProto/index.d.ts:8077](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8077)

#### Implementation of

[`IMessageAddOn`](../interfaces/IMessageAddOn.md).[`messageAddOnType`](../interfaces/IMessageAddOn.md#messageaddontype)

***

### senderTimestampMs?

> `optional` **senderTimestampMs**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:8079](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8079)

#### Implementation of

[`IMessageAddOn`](../interfaces/IMessageAddOn.md).[`senderTimestampMs`](../interfaces/IMessageAddOn.md#sendertimestampms)

***

### serverTimestampMs?

> `optional` **serverTimestampMs**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:8080](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8080)

#### Implementation of

[`IMessageAddOn`](../interfaces/IMessageAddOn.md).[`serverTimestampMs`](../interfaces/IMessageAddOn.md#servertimestampms)

***

### status?

> `optional` **status**: `null` \| [`Status`](../namespaces/WebMessageInfo/enumerations/Status.md)

Defined in: [WAProto/index.d.ts:8081](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8081)

#### Implementation of

[`IMessageAddOn`](../interfaces/IMessageAddOn.md).[`status`](../interfaces/IMessageAddOn.md#status)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:8090](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8090)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`MessageAddOn`](MessageAddOn.md)

Defined in: [WAProto/index.d.ts:8085](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8085)

#### Parameters

##### properties?

[`IMessageAddOn`](../interfaces/IMessageAddOn.md)

#### Returns

[`MessageAddOn`](MessageAddOn.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`MessageAddOn`](MessageAddOn.md)

Defined in: [WAProto/index.d.ts:8087](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8087)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`MessageAddOn`](MessageAddOn.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:8086](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8086)

#### Parameters

##### m

[`IMessageAddOn`](../interfaces/IMessageAddOn.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`MessageAddOn`](MessageAddOn.md)

Defined in: [WAProto/index.d.ts:8088](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8088)

#### Parameters

##### d

#### Returns

[`MessageAddOn`](MessageAddOn.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:8091](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8091)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:8089](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8089)

#### Parameters

##### m

[`MessageAddOn`](MessageAddOn.md)

##### o?

`IConversionOptions`

#### Returns

`object`
