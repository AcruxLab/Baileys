# Class: PlaceholderMessage

Defined in: [WAProto/index.d.ts:7067](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7067)

## Implements

- [`IPlaceholderMessage`](../interfaces/IPlaceholderMessage.md)

## Constructors

### new PlaceholderMessage()

> **new PlaceholderMessage**(`p`?): [`PlaceholderMessage`](PlaceholderMessage.md)

Defined in: [WAProto/index.d.ts:7068](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7068)

#### Parameters

##### p?

[`IPlaceholderMessage`](../interfaces/IPlaceholderMessage.md)

#### Returns

[`PlaceholderMessage`](PlaceholderMessage.md)

## Properties

### type?

> `optional` **type**: `null` \| [`MASK_LINKED_DEVICES`](../namespaces/PlaceholderMessage/enumerations/PlaceholderType.md#mask_linked_devices)

Defined in: [WAProto/index.d.ts:7069](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7069)

#### Implementation of

[`IPlaceholderMessage`](../interfaces/IPlaceholderMessage.md).[`type`](../interfaces/IPlaceholderMessage.md#type)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:7075](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7075)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PlaceholderMessage`](PlaceholderMessage.md)

Defined in: [WAProto/index.d.ts:7070](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7070)

#### Parameters

##### properties?

[`IPlaceholderMessage`](../interfaces/IPlaceholderMessage.md)

#### Returns

[`PlaceholderMessage`](PlaceholderMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PlaceholderMessage`](PlaceholderMessage.md)

Defined in: [WAProto/index.d.ts:7072](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7072)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PlaceholderMessage`](PlaceholderMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:7071](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7071)

#### Parameters

##### m

[`IPlaceholderMessage`](../interfaces/IPlaceholderMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PlaceholderMessage`](PlaceholderMessage.md)

Defined in: [WAProto/index.d.ts:7073](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7073)

#### Parameters

##### d

#### Returns

[`PlaceholderMessage`](PlaceholderMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:7076](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7076)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:7074](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L7074)

#### Parameters

##### m

[`PlaceholderMessage`](PlaceholderMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
