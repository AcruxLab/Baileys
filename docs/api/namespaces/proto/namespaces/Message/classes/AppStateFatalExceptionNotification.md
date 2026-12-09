# Class: AppStateFatalExceptionNotification

Defined in: [WAProto/index.d.ts:4430](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4430)

## Implements

- [`IAppStateFatalExceptionNotification`](../interfaces/IAppStateFatalExceptionNotification.md)

## Constructors

### new AppStateFatalExceptionNotification()

> **new AppStateFatalExceptionNotification**(`p`?): [`AppStateFatalExceptionNotification`](AppStateFatalExceptionNotification.md)

Defined in: [WAProto/index.d.ts:4431](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4431)

#### Parameters

##### p?

[`IAppStateFatalExceptionNotification`](../interfaces/IAppStateFatalExceptionNotification.md)

#### Returns

[`AppStateFatalExceptionNotification`](AppStateFatalExceptionNotification.md)

## Properties

### collectionNames

> **collectionNames**: `string`[]

Defined in: [WAProto/index.d.ts:4432](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4432)

#### Implementation of

[`IAppStateFatalExceptionNotification`](../interfaces/IAppStateFatalExceptionNotification.md).[`collectionNames`](../interfaces/IAppStateFatalExceptionNotification.md#collectionnames)

***

### timestamp?

> `optional` **timestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:4433](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4433)

#### Implementation of

[`IAppStateFatalExceptionNotification`](../interfaces/IAppStateFatalExceptionNotification.md).[`timestamp`](../interfaces/IAppStateFatalExceptionNotification.md#timestamp)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:4439](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4439)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`AppStateFatalExceptionNotification`](AppStateFatalExceptionNotification.md)

Defined in: [WAProto/index.d.ts:4434](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4434)

#### Parameters

##### properties?

[`IAppStateFatalExceptionNotification`](../interfaces/IAppStateFatalExceptionNotification.md)

#### Returns

[`AppStateFatalExceptionNotification`](AppStateFatalExceptionNotification.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`AppStateFatalExceptionNotification`](AppStateFatalExceptionNotification.md)

Defined in: [WAProto/index.d.ts:4436](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4436)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`AppStateFatalExceptionNotification`](AppStateFatalExceptionNotification.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:4435](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4435)

#### Parameters

##### m

[`IAppStateFatalExceptionNotification`](../interfaces/IAppStateFatalExceptionNotification.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`AppStateFatalExceptionNotification`](AppStateFatalExceptionNotification.md)

Defined in: [WAProto/index.d.ts:4437](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4437)

#### Parameters

##### d

#### Returns

[`AppStateFatalExceptionNotification`](AppStateFatalExceptionNotification.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:4440](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4440)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:4438](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L4438)

#### Parameters

##### m

[`AppStateFatalExceptionNotification`](AppStateFatalExceptionNotification.md)

##### o?

`IConversionOptions`

#### Returns

`object`
