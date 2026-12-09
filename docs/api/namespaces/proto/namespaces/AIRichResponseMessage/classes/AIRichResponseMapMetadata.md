# Class: AIRichResponseMapMetadata

Defined in: [WAProto/index.d.ts:437](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L437)

## Implements

- [`IAIRichResponseMapMetadata`](../interfaces/IAIRichResponseMapMetadata.md)

## Constructors

### new AIRichResponseMapMetadata()

> **new AIRichResponseMapMetadata**(`p`?): [`AIRichResponseMapMetadata`](AIRichResponseMapMetadata.md)

Defined in: [WAProto/index.d.ts:438](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L438)

#### Parameters

##### p?

[`IAIRichResponseMapMetadata`](../interfaces/IAIRichResponseMapMetadata.md)

#### Returns

[`AIRichResponseMapMetadata`](AIRichResponseMapMetadata.md)

## Properties

### annotations

> **annotations**: [`IAIRichResponseMapAnnotation`](../namespaces/AIRichResponseMapMetadata/interfaces/IAIRichResponseMapAnnotation.md)[]

Defined in: [WAProto/index.d.ts:443](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L443)

#### Implementation of

[`IAIRichResponseMapMetadata`](../interfaces/IAIRichResponseMapMetadata.md).[`annotations`](../interfaces/IAIRichResponseMapMetadata.md#annotations)

***

### centerLatitude?

> `optional` **centerLatitude**: `null` \| `number`

Defined in: [WAProto/index.d.ts:439](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L439)

#### Implementation of

[`IAIRichResponseMapMetadata`](../interfaces/IAIRichResponseMapMetadata.md).[`centerLatitude`](../interfaces/IAIRichResponseMapMetadata.md#centerlatitude)

***

### centerLongitude?

> `optional` **centerLongitude**: `null` \| `number`

Defined in: [WAProto/index.d.ts:440](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L440)

#### Implementation of

[`IAIRichResponseMapMetadata`](../interfaces/IAIRichResponseMapMetadata.md).[`centerLongitude`](../interfaces/IAIRichResponseMapMetadata.md#centerlongitude)

***

### latitudeDelta?

> `optional` **latitudeDelta**: `null` \| `number`

Defined in: [WAProto/index.d.ts:441](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L441)

#### Implementation of

[`IAIRichResponseMapMetadata`](../interfaces/IAIRichResponseMapMetadata.md).[`latitudeDelta`](../interfaces/IAIRichResponseMapMetadata.md#latitudedelta)

***

### longitudeDelta?

> `optional` **longitudeDelta**: `null` \| `number`

Defined in: [WAProto/index.d.ts:442](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L442)

#### Implementation of

[`IAIRichResponseMapMetadata`](../interfaces/IAIRichResponseMapMetadata.md).[`longitudeDelta`](../interfaces/IAIRichResponseMapMetadata.md#longitudedelta)

***

### showInfoList?

> `optional` **showInfoList**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:444](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L444)

#### Implementation of

[`IAIRichResponseMapMetadata`](../interfaces/IAIRichResponseMapMetadata.md).[`showInfoList`](../interfaces/IAIRichResponseMapMetadata.md#showinfolist)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:450](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L450)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AIRichResponseMapMetadata`](AIRichResponseMapMetadata.md)

Defined in: [WAProto/index.d.ts:445](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L445)

#### Parameters

##### properties?

[`IAIRichResponseMapMetadata`](../interfaces/IAIRichResponseMapMetadata.md)

#### Returns

[`AIRichResponseMapMetadata`](AIRichResponseMapMetadata.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AIRichResponseMapMetadata`](AIRichResponseMapMetadata.md)

Defined in: [WAProto/index.d.ts:447](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L447)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AIRichResponseMapMetadata`](AIRichResponseMapMetadata.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:446](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L446)

#### Parameters

##### m

[`IAIRichResponseMapMetadata`](../interfaces/IAIRichResponseMapMetadata.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AIRichResponseMapMetadata`](AIRichResponseMapMetadata.md)

Defined in: [WAProto/index.d.ts:448](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L448)

#### Parameters

##### d

#### Returns

[`AIRichResponseMapMetadata`](AIRichResponseMapMetadata.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:451](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L451)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:449](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L449)

#### Parameters

##### m

[`AIRichResponseMapMetadata`](AIRichResponseMapMetadata.md)

##### o?

`IConversionOptions`

#### Returns

`object`
