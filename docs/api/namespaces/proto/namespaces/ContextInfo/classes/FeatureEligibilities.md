# Class: FeatureEligibilities

Defined in: [WAProto/index.d.ts:2785](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2785)

## Implements

- [`IFeatureEligibilities`](../interfaces/IFeatureEligibilities.md)

## Constructors

### new FeatureEligibilities()

> **new FeatureEligibilities**(`p`?): [`FeatureEligibilities`](FeatureEligibilities.md)

Defined in: [WAProto/index.d.ts:2786](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2786)

#### Parameters

##### p?

[`IFeatureEligibilities`](../interfaces/IFeatureEligibilities.md)

#### Returns

[`FeatureEligibilities`](FeatureEligibilities.md)

## Properties

### canBeReshared?

> `optional` **canBeReshared**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2790](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2790)

#### Implementation of

[`IFeatureEligibilities`](../interfaces/IFeatureEligibilities.md).[`canBeReshared`](../interfaces/IFeatureEligibilities.md#canbereshared)

***

### cannotBeRanked?

> `optional` **cannotBeRanked**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2788](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2788)

#### Implementation of

[`IFeatureEligibilities`](../interfaces/IFeatureEligibilities.md).[`cannotBeRanked`](../interfaces/IFeatureEligibilities.md#cannotberanked)

***

### cannotBeReactedTo?

> `optional` **cannotBeReactedTo**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2787](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2787)

#### Implementation of

[`IFeatureEligibilities`](../interfaces/IFeatureEligibilities.md).[`cannotBeReactedTo`](../interfaces/IFeatureEligibilities.md#cannotbereactedto)

***

### canRequestFeedback?

> `optional` **canRequestFeedback**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2789](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2789)

#### Implementation of

[`IFeatureEligibilities`](../interfaces/IFeatureEligibilities.md).[`canRequestFeedback`](../interfaces/IFeatureEligibilities.md#canrequestfeedback)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:2796](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2796)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`FeatureEligibilities`](FeatureEligibilities.md)

Defined in: [WAProto/index.d.ts:2791](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2791)

#### Parameters

##### properties?

[`IFeatureEligibilities`](../interfaces/IFeatureEligibilities.md)

#### Returns

[`FeatureEligibilities`](FeatureEligibilities.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`FeatureEligibilities`](FeatureEligibilities.md)

Defined in: [WAProto/index.d.ts:2793](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2793)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`FeatureEligibilities`](FeatureEligibilities.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:2792](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2792)

#### Parameters

##### m

[`IFeatureEligibilities`](../interfaces/IFeatureEligibilities.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`FeatureEligibilities`](FeatureEligibilities.md)

Defined in: [WAProto/index.d.ts:2794](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2794)

#### Parameters

##### d

#### Returns

[`FeatureEligibilities`](FeatureEligibilities.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:2797](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2797)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:2795](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2795)

#### Parameters

##### m

[`FeatureEligibilities`](FeatureEligibilities.md)

##### o?

`IConversionOptions`

#### Returns

`object`
