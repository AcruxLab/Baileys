# Class: UrlTrackingMap

Defined in: [WAProto/index.d.ts:11251](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11251)

## Implements

- [`IUrlTrackingMap`](../interfaces/IUrlTrackingMap.md)

## Constructors

### new UrlTrackingMap()

> **new UrlTrackingMap**(`p`?): [`UrlTrackingMap`](UrlTrackingMap.md)

Defined in: [WAProto/index.d.ts:11252](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11252)

#### Parameters

##### p?

[`IUrlTrackingMap`](../interfaces/IUrlTrackingMap.md)

#### Returns

[`UrlTrackingMap`](UrlTrackingMap.md)

## Properties

### urlTrackingMapElements

> **urlTrackingMapElements**: [`IUrlTrackingMapElement`](../namespaces/UrlTrackingMap/interfaces/IUrlTrackingMapElement.md)[]

Defined in: [WAProto/index.d.ts:11253](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11253)

#### Implementation of

[`IUrlTrackingMap`](../interfaces/IUrlTrackingMap.md).[`urlTrackingMapElements`](../interfaces/IUrlTrackingMap.md#urltrackingmapelements)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:11259](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11259)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`UrlTrackingMap`](UrlTrackingMap.md)

Defined in: [WAProto/index.d.ts:11254](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11254)

#### Parameters

##### properties?

[`IUrlTrackingMap`](../interfaces/IUrlTrackingMap.md)

#### Returns

[`UrlTrackingMap`](UrlTrackingMap.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`UrlTrackingMap`](UrlTrackingMap.md)

Defined in: [WAProto/index.d.ts:11256](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11256)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`UrlTrackingMap`](UrlTrackingMap.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:11255](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11255)

#### Parameters

##### m

[`IUrlTrackingMap`](../interfaces/IUrlTrackingMap.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`UrlTrackingMap`](UrlTrackingMap.md)

Defined in: [WAProto/index.d.ts:11257](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11257)

#### Parameters

##### d

#### Returns

[`UrlTrackingMap`](UrlTrackingMap.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:11260](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11260)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:11258](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L11258)

#### Parameters

##### m

[`UrlTrackingMap`](UrlTrackingMap.md)

##### o?

`IConversionOptions`

#### Returns

`object`
