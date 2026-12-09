# Class: Field

Defined in: [WAProto/index.d.ts:3478](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3478)

## Implements

- [`IField`](../interfaces/IField.md)

## Constructors

### new Field()

> **new Field**(`p`?): [`Field`](Field.md)

Defined in: [WAProto/index.d.ts:3479](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3479)

#### Parameters

##### p?

[`IField`](../interfaces/IField.md)

#### Returns

[`Field`](Field.md)

## Properties

### isMessage?

> `optional` **isMessage**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:3483](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3483)

#### Implementation of

[`IField`](../interfaces/IField.md).[`isMessage`](../interfaces/IField.md#ismessage)

***

### maxVersion?

> `optional` **maxVersion**: `null` \| `number`

Defined in: [WAProto/index.d.ts:3481](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3481)

#### Implementation of

[`IField`](../interfaces/IField.md).[`maxVersion`](../interfaces/IField.md#maxversion)

***

### minVersion?

> `optional` **minVersion**: `null` \| `number`

Defined in: [WAProto/index.d.ts:3480](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3480)

#### Implementation of

[`IField`](../interfaces/IField.md).[`minVersion`](../interfaces/IField.md#minversion)

***

### notReportableMinVersion?

> `optional` **notReportableMinVersion**: `null` \| `number`

Defined in: [WAProto/index.d.ts:3482](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3482)

#### Implementation of

[`IField`](../interfaces/IField.md).[`notReportableMinVersion`](../interfaces/IField.md#notreportableminversion)

***

### subfield

> **subfield**: `object`

Defined in: [WAProto/index.d.ts:3484](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3484)

#### Index Signature

\[`k`: `string`\]: [`IField`](../interfaces/IField.md)

#### Implementation of

[`IField`](../interfaces/IField.md).[`subfield`](../interfaces/IField.md#subfield)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3490](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3490)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Field`](Field.md)

Defined in: [WAProto/index.d.ts:3485](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3485)

#### Parameters

##### properties?

[`IField`](../interfaces/IField.md)

#### Returns

[`Field`](Field.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Field`](Field.md)

Defined in: [WAProto/index.d.ts:3487](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3487)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Field`](Field.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3486](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3486)

#### Parameters

##### m

[`IField`](../interfaces/IField.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Field`](Field.md)

Defined in: [WAProto/index.d.ts:3488](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3488)

#### Parameters

##### d

#### Returns

[`Field`](Field.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3491](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3491)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3489](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3489)

#### Parameters

##### m

[`Field`](Field.md)

##### o?

`IConversionOptions`

#### Returns

`object`
