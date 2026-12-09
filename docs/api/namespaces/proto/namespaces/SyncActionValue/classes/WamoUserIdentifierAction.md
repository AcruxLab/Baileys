# Class: WamoUserIdentifierAction

Defined in: [WAProto/index.d.ts:10972](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10972)

## Implements

- [`IWamoUserIdentifierAction`](../interfaces/IWamoUserIdentifierAction.md)

## Constructors

### new WamoUserIdentifierAction()

> **new WamoUserIdentifierAction**(`p`?): [`WamoUserIdentifierAction`](WamoUserIdentifierAction.md)

Defined in: [WAProto/index.d.ts:10973](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10973)

#### Parameters

##### p?

[`IWamoUserIdentifierAction`](../interfaces/IWamoUserIdentifierAction.md)

#### Returns

[`WamoUserIdentifierAction`](WamoUserIdentifierAction.md)

## Properties

### identifier?

> `optional` **identifier**: `null` \| `string`

Defined in: [WAProto/index.d.ts:10974](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10974)

#### Implementation of

[`IWamoUserIdentifierAction`](../interfaces/IWamoUserIdentifierAction.md).[`identifier`](../interfaces/IWamoUserIdentifierAction.md#identifier)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10980](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10980)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`WamoUserIdentifierAction`](WamoUserIdentifierAction.md)

Defined in: [WAProto/index.d.ts:10975](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10975)

#### Parameters

##### properties?

[`IWamoUserIdentifierAction`](../interfaces/IWamoUserIdentifierAction.md)

#### Returns

[`WamoUserIdentifierAction`](WamoUserIdentifierAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`WamoUserIdentifierAction`](WamoUserIdentifierAction.md)

Defined in: [WAProto/index.d.ts:10977](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10977)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`WamoUserIdentifierAction`](WamoUserIdentifierAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10976](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10976)

#### Parameters

##### m

[`IWamoUserIdentifierAction`](../interfaces/IWamoUserIdentifierAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`WamoUserIdentifierAction`](WamoUserIdentifierAction.md)

Defined in: [WAProto/index.d.ts:10978](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10978)

#### Parameters

##### d

#### Returns

[`WamoUserIdentifierAction`](WamoUserIdentifierAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10981](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10981)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10979](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10979)

#### Parameters

##### m

[`WamoUserIdentifierAction`](WamoUserIdentifierAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
