# Class: AppStateSyncKeyId

Defined in: [WAProto/index.d.ts:4505](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4505)

## Implements

- [`IAppStateSyncKeyId`](../interfaces/IAppStateSyncKeyId.md)

## Constructors

### new AppStateSyncKeyId()

> **new AppStateSyncKeyId**(`p`?): [`AppStateSyncKeyId`](AppStateSyncKeyId.md)

Defined in: [WAProto/index.d.ts:4506](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4506)

#### Parameters

##### p?

[`IAppStateSyncKeyId`](../interfaces/IAppStateSyncKeyId.md)

#### Returns

[`AppStateSyncKeyId`](AppStateSyncKeyId.md)

## Properties

### keyId?

> `optional` **keyId**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:4507](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4507)

#### Implementation of

[`IAppStateSyncKeyId`](../interfaces/IAppStateSyncKeyId.md).[`keyId`](../interfaces/IAppStateSyncKeyId.md#keyid)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4513](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4513)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AppStateSyncKeyId`](AppStateSyncKeyId.md)

Defined in: [WAProto/index.d.ts:4508](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4508)

#### Parameters

##### properties?

[`IAppStateSyncKeyId`](../interfaces/IAppStateSyncKeyId.md)

#### Returns

[`AppStateSyncKeyId`](AppStateSyncKeyId.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AppStateSyncKeyId`](AppStateSyncKeyId.md)

Defined in: [WAProto/index.d.ts:4510](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4510)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AppStateSyncKeyId`](AppStateSyncKeyId.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4509](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4509)

#### Parameters

##### m

[`IAppStateSyncKeyId`](../interfaces/IAppStateSyncKeyId.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AppStateSyncKeyId`](AppStateSyncKeyId.md)

Defined in: [WAProto/index.d.ts:4511](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4511)

#### Parameters

##### d

#### Returns

[`AppStateSyncKeyId`](AppStateSyncKeyId.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4514](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4514)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4512](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4512)

#### Parameters

##### m

[`AppStateSyncKeyId`](AppStateSyncKeyId.md)

##### o?

`IConversionOptions`

#### Returns

`object`
