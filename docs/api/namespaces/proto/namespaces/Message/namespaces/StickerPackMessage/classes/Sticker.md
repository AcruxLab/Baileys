# Class: Sticker

Defined in: [WAProto/index.d.ts:7806](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7806)

## Implements

- [`ISticker`](../interfaces/ISticker.md)

## Constructors

### new Sticker()

> **new Sticker**(`p`?): [`Sticker`](Sticker.md)

Defined in: [WAProto/index.d.ts:7807](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7807)

#### Parameters

##### p?

[`ISticker`](../interfaces/ISticker.md)

#### Returns

[`Sticker`](Sticker.md)

## Properties

### accessibilityLabel?

> `optional` **accessibilityLabel**: `null` \| `string`

Defined in: [WAProto/index.d.ts:7811](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7811)

#### Implementation of

[`ISticker`](../interfaces/ISticker.md).[`accessibilityLabel`](../interfaces/ISticker.md#accessibilitylabel)

***

### emojis

> **emojis**: `string`[]

Defined in: [WAProto/index.d.ts:7810](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7810)

#### Implementation of

[`ISticker`](../interfaces/ISticker.md).[`emojis`](../interfaces/ISticker.md#emojis)

***

### fileName?

> `optional` **fileName**: `null` \| `string`

Defined in: [WAProto/index.d.ts:7808](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7808)

#### Implementation of

[`ISticker`](../interfaces/ISticker.md).[`fileName`](../interfaces/ISticker.md#filename)

***

### isAnimated?

> `optional` **isAnimated**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:7809](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7809)

#### Implementation of

[`ISticker`](../interfaces/ISticker.md).[`isAnimated`](../interfaces/ISticker.md#isanimated)

***

### isLottie?

> `optional` **isLottie**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:7812](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7812)

#### Implementation of

[`ISticker`](../interfaces/ISticker.md).[`isLottie`](../interfaces/ISticker.md#islottie)

***

### mimetype?

> `optional` **mimetype**: `null` \| `string`

Defined in: [WAProto/index.d.ts:7813](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7813)

#### Implementation of

[`ISticker`](../interfaces/ISticker.md).[`mimetype`](../interfaces/ISticker.md#mimetype)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:7819](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7819)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Sticker`](Sticker.md)

Defined in: [WAProto/index.d.ts:7814](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7814)

#### Parameters

##### properties?

[`ISticker`](../interfaces/ISticker.md)

#### Returns

[`Sticker`](Sticker.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Sticker`](Sticker.md)

Defined in: [WAProto/index.d.ts:7816](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7816)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Sticker`](Sticker.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:7815](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7815)

#### Parameters

##### m

[`ISticker`](../interfaces/ISticker.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Sticker`](Sticker.md)

Defined in: [WAProto/index.d.ts:7817](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7817)

#### Parameters

##### d

#### Returns

[`Sticker`](Sticker.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:7820](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7820)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:7818](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7818)

#### Parameters

##### m

[`Sticker`](Sticker.md)

##### o?

`IConversionOptions`

#### Returns

`object`
