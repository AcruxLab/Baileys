# Class: CallButton

Defined in: [WAProto/index.d.ts:11197](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11197)

## Implements

- [`ICallButton`](../interfaces/ICallButton.md)

## Constructors

### new CallButton()

> **new CallButton**(`p`?): [`CallButton`](CallButton.md)

Defined in: [WAProto/index.d.ts:11198](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11198)

#### Parameters

##### p?

[`ICallButton`](../interfaces/ICallButton.md)

#### Returns

[`CallButton`](CallButton.md)

## Properties

### displayText?

> `optional` **displayText**: `null` \| [`IHighlyStructuredMessage`](../../Message/interfaces/IHighlyStructuredMessage.md)

Defined in: [WAProto/index.d.ts:11199](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11199)

#### Implementation of

[`ICallButton`](../interfaces/ICallButton.md).[`displayText`](../interfaces/ICallButton.md#displaytext)

***

### phoneNumber?

> `optional` **phoneNumber**: `null` \| [`IHighlyStructuredMessage`](../../Message/interfaces/IHighlyStructuredMessage.md)

Defined in: [WAProto/index.d.ts:11200](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11200)

#### Implementation of

[`ICallButton`](../interfaces/ICallButton.md).[`phoneNumber`](../interfaces/ICallButton.md#phonenumber)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:11206](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11206)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`CallButton`](CallButton.md)

Defined in: [WAProto/index.d.ts:11201](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11201)

#### Parameters

##### properties?

[`ICallButton`](../interfaces/ICallButton.md)

#### Returns

[`CallButton`](CallButton.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`CallButton`](CallButton.md)

Defined in: [WAProto/index.d.ts:11203](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11203)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`CallButton`](CallButton.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:11202](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11202)

#### Parameters

##### m

[`ICallButton`](../interfaces/ICallButton.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`CallButton`](CallButton.md)

Defined in: [WAProto/index.d.ts:11204](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11204)

#### Parameters

##### d

#### Returns

[`CallButton`](CallButton.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:11207](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11207)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:11205](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11205)

#### Parameters

##### m

[`CallButton`](CallButton.md)

##### o?

`IConversionOptions`

#### Returns

`object`
