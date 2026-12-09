# Class: MessageAssociation

Defined in: [WAProto/index.d.ts:8129](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8129)

## Implements

- [`IMessageAssociation`](../interfaces/IMessageAssociation.md)

## Constructors

### new MessageAssociation()

> **new MessageAssociation**(`p`?): [`MessageAssociation`](MessageAssociation.md)

Defined in: [WAProto/index.d.ts:8130](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8130)

#### Parameters

##### p?

[`IMessageAssociation`](../interfaces/IMessageAssociation.md)

#### Returns

[`MessageAssociation`](MessageAssociation.md)

## Properties

### associationType?

> `optional` **associationType**: `null` \| [`AssociationType`](../namespaces/MessageAssociation/enumerations/AssociationType.md)

Defined in: [WAProto/index.d.ts:8131](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8131)

#### Implementation of

[`IMessageAssociation`](../interfaces/IMessageAssociation.md).[`associationType`](../interfaces/IMessageAssociation.md#associationtype)

***

### messageIndex?

> `optional` **messageIndex**: `null` \| `number`

Defined in: [WAProto/index.d.ts:8133](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8133)

#### Implementation of

[`IMessageAssociation`](../interfaces/IMessageAssociation.md).[`messageIndex`](../interfaces/IMessageAssociation.md#messageindex)

***

### parentMessageKey?

> `optional` **parentMessageKey**: `null` \| [`IMessageKey`](../interfaces/IMessageKey.md)

Defined in: [WAProto/index.d.ts:8132](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8132)

#### Implementation of

[`IMessageAssociation`](../interfaces/IMessageAssociation.md).[`parentMessageKey`](../interfaces/IMessageAssociation.md#parentmessagekey)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:8139](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8139)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`MessageAssociation`](MessageAssociation.md)

Defined in: [WAProto/index.d.ts:8134](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8134)

#### Parameters

##### properties?

[`IMessageAssociation`](../interfaces/IMessageAssociation.md)

#### Returns

[`MessageAssociation`](MessageAssociation.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`MessageAssociation`](MessageAssociation.md)

Defined in: [WAProto/index.d.ts:8136](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8136)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`MessageAssociation`](MessageAssociation.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:8135](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8135)

#### Parameters

##### m

[`IMessageAssociation`](../interfaces/IMessageAssociation.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`MessageAssociation`](MessageAssociation.md)

Defined in: [WAProto/index.d.ts:8137](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8137)

#### Parameters

##### d

#### Returns

[`MessageAssociation`](MessageAssociation.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:8140](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8140)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:8138](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L8138)

#### Parameters

##### m

[`MessageAssociation`](MessageAssociation.md)

##### o?

`IConversionOptions`

#### Returns

`object`
