# Class: WaffleAccountLinkStateAction

Defined in: [WAProto/index.d.ts:10949](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10949)

## Implements

- [`IWaffleAccountLinkStateAction`](../interfaces/IWaffleAccountLinkStateAction.md)

## Constructors

### new WaffleAccountLinkStateAction()

> **new WaffleAccountLinkStateAction**(`p`?): [`WaffleAccountLinkStateAction`](WaffleAccountLinkStateAction.md)

Defined in: [WAProto/index.d.ts:10950](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10950)

#### Parameters

##### p?

[`IWaffleAccountLinkStateAction`](../interfaces/IWaffleAccountLinkStateAction.md)

#### Returns

[`WaffleAccountLinkStateAction`](WaffleAccountLinkStateAction.md)

## Properties

### linkState?

> `optional` **linkState**: `null` \| [`ACTIVE`](../namespaces/WaffleAccountLinkStateAction/enumerations/AccountLinkState.md#active)

Defined in: [WAProto/index.d.ts:10951](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10951)

#### Implementation of

[`IWaffleAccountLinkStateAction`](../interfaces/IWaffleAccountLinkStateAction.md).[`linkState`](../interfaces/IWaffleAccountLinkStateAction.md#linkstate)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10957](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10957)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`WaffleAccountLinkStateAction`](WaffleAccountLinkStateAction.md)

Defined in: [WAProto/index.d.ts:10952](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10952)

#### Parameters

##### properties?

[`IWaffleAccountLinkStateAction`](../interfaces/IWaffleAccountLinkStateAction.md)

#### Returns

[`WaffleAccountLinkStateAction`](WaffleAccountLinkStateAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`WaffleAccountLinkStateAction`](WaffleAccountLinkStateAction.md)

Defined in: [WAProto/index.d.ts:10954](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10954)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`WaffleAccountLinkStateAction`](WaffleAccountLinkStateAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10953](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10953)

#### Parameters

##### m

[`IWaffleAccountLinkStateAction`](../interfaces/IWaffleAccountLinkStateAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`WaffleAccountLinkStateAction`](WaffleAccountLinkStateAction.md)

Defined in: [WAProto/index.d.ts:10955](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10955)

#### Parameters

##### d

#### Returns

[`WaffleAccountLinkStateAction`](WaffleAccountLinkStateAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10958](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10958)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10956](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10956)

#### Parameters

##### m

[`WaffleAccountLinkStateAction`](WaffleAccountLinkStateAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
