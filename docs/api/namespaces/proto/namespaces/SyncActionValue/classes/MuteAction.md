# Class: MuteAction

Defined in: [WAProto/index.d.ts:10423](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10423)

## Implements

- [`IMuteAction`](../interfaces/IMuteAction.md)

## Constructors

### new MuteAction()

> **new MuteAction**(`p`?): [`MuteAction`](MuteAction.md)

Defined in: [WAProto/index.d.ts:10424](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10424)

#### Parameters

##### p?

[`IMuteAction`](../interfaces/IMuteAction.md)

#### Returns

[`MuteAction`](MuteAction.md)

## Properties

### autoMuted?

> `optional` **autoMuted**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10427](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10427)

#### Implementation of

[`IMuteAction`](../interfaces/IMuteAction.md).[`autoMuted`](../interfaces/IMuteAction.md#automuted)

***

### muted?

> `optional` **muted**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:10425](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10425)

#### Implementation of

[`IMuteAction`](../interfaces/IMuteAction.md).[`muted`](../interfaces/IMuteAction.md#muted)

***

### muteEndTimestamp?

> `optional` **muteEndTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:10426](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10426)

#### Implementation of

[`IMuteAction`](../interfaces/IMuteAction.md).[`muteEndTimestamp`](../interfaces/IMuteAction.md#muteendtimestamp)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:10433](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10433)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`MuteAction`](MuteAction.md)

Defined in: [WAProto/index.d.ts:10428](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10428)

#### Parameters

##### properties?

[`IMuteAction`](../interfaces/IMuteAction.md)

#### Returns

[`MuteAction`](MuteAction.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`MuteAction`](MuteAction.md)

Defined in: [WAProto/index.d.ts:10430](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10430)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`MuteAction`](MuteAction.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:10429](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10429)

#### Parameters

##### m

[`IMuteAction`](../interfaces/IMuteAction.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`MuteAction`](MuteAction.md)

Defined in: [WAProto/index.d.ts:10431](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10431)

#### Parameters

##### d

#### Returns

[`MuteAction`](MuteAction.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:10434](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10434)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:10432](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L10432)

#### Parameters

##### m

[`MuteAction`](MuteAction.md)

##### o?

`IConversionOptions`

#### Returns

`object`
