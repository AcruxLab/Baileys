# Class: ClientHello

Defined in: [WAProto/index.d.ts:3639](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3639)

## Implements

- [`IClientHello`](../interfaces/IClientHello.md)

## Constructors

### new ClientHello()

> **new ClientHello**(`p`?): [`ClientHello`](ClientHello.md)

Defined in: [WAProto/index.d.ts:3640](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3640)

#### Parameters

##### p?

[`IClientHello`](../interfaces/IClientHello.md)

#### Returns

[`ClientHello`](ClientHello.md)

## Properties

### ephemeral?

> `optional` **ephemeral**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:3641](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3641)

#### Implementation of

[`IClientHello`](../interfaces/IClientHello.md).[`ephemeral`](../interfaces/IClientHello.md#ephemeral)

***

### payload?

> `optional` **payload**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:3643](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3643)

#### Implementation of

[`IClientHello`](../interfaces/IClientHello.md).[`payload`](../interfaces/IClientHello.md#payload)

***

### static?

> `optional` **static**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:3642](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3642)

#### Implementation of

[`IClientHello`](../interfaces/IClientHello.md).[`static`](../interfaces/IClientHello.md#static)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3649](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3649)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`ClientHello`](ClientHello.md)

Defined in: [WAProto/index.d.ts:3644](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3644)

#### Parameters

##### properties?

[`IClientHello`](../interfaces/IClientHello.md)

#### Returns

[`ClientHello`](ClientHello.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`ClientHello`](ClientHello.md)

Defined in: [WAProto/index.d.ts:3646](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3646)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`ClientHello`](ClientHello.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3645](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3645)

#### Parameters

##### m

[`IClientHello`](../interfaces/IClientHello.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`ClientHello`](ClientHello.md)

Defined in: [WAProto/index.d.ts:3647](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3647)

#### Parameters

##### d

#### Returns

[`ClientHello`](ClientHello.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3650](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3650)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3648](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3648)

#### Parameters

##### m

[`ClientHello`](ClientHello.md)

##### o?

`IConversionOptions`

#### Returns

`object`
