# Class: StatusPrivacyAction

Defined in: [WAProto/index.d.ts:10757](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10757)

## Implements

- [`IStatusPrivacyAction`](../interfaces/IStatusPrivacyAction.md)

## Constructors

### new StatusPrivacyAction()

> **new StatusPrivacyAction**(`p`?): [`StatusPrivacyAction`](StatusPrivacyAction.md)

Defined in: [WAProto/index.d.ts:10758](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10758)

#### Parameters

##### p?

[`IStatusPrivacyAction`](../interfaces/IStatusPrivacyAction.md)

#### Returns

[`StatusPrivacyAction`](StatusPrivacyAction.md)

## Properties

### mode?

> `optional` **mode**: `null` \| [`StatusDistributionMode`](../namespaces/StatusPrivacyAction/enumerations/StatusDistributionMode.md)

Defined in: [WAProto/index.d.ts:10759](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10759)

#### Implementation of

[`IStatusPrivacyAction`](../interfaces/IStatusPrivacyAction.md).[`mode`](../interfaces/IStatusPrivacyAction.md#mode)

***

### userJid

> **userJid**: `string`[]

Defined in: [WAProto/index.d.ts:10760](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10760)

#### Implementation of

[`IStatusPrivacyAction`](../interfaces/IStatusPrivacyAction.md).[`userJid`](../interfaces/IStatusPrivacyAction.md#userjid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10766](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10766)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`StatusPrivacyAction`](StatusPrivacyAction.md)

Defined in: [WAProto/index.d.ts:10761](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10761)

#### Parameters

##### properties?

[`IStatusPrivacyAction`](../interfaces/IStatusPrivacyAction.md)

#### Returns

[`StatusPrivacyAction`](StatusPrivacyAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`StatusPrivacyAction`](StatusPrivacyAction.md)

Defined in: [WAProto/index.d.ts:10763](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10763)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`StatusPrivacyAction`](StatusPrivacyAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10762](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10762)

#### Parameters

##### m

[`IStatusPrivacyAction`](../interfaces/IStatusPrivacyAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`StatusPrivacyAction`](StatusPrivacyAction.md)

Defined in: [WAProto/index.d.ts:10764](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10764)

#### Parameters

##### d

#### Returns

[`StatusPrivacyAction`](StatusPrivacyAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10767](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10767)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10765](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10765)

#### Parameters

##### m

[`StatusPrivacyAction`](StatusPrivacyAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
