# Class: InvoiceMessage

Defined in: [WAProto/index.d.ts:6062](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6062)

## Implements

- [`IInvoiceMessage`](../interfaces/IInvoiceMessage.md)

## Constructors

### new InvoiceMessage()

> **new InvoiceMessage**(`p`?): [`InvoiceMessage`](InvoiceMessage.md)

Defined in: [WAProto/index.d.ts:6063](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6063)

#### Parameters

##### p?

[`IInvoiceMessage`](../interfaces/IInvoiceMessage.md)

#### Returns

[`InvoiceMessage`](InvoiceMessage.md)

## Properties

### attachmentDirectPath?

> `optional` **attachmentDirectPath**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6072](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6072)

#### Implementation of

[`IInvoiceMessage`](../interfaces/IInvoiceMessage.md).[`attachmentDirectPath`](../interfaces/IInvoiceMessage.md#attachmentdirectpath)

***

### attachmentFileEncSha256?

> `optional` **attachmentFileEncSha256**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:6071](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6071)

#### Implementation of

[`IInvoiceMessage`](../interfaces/IInvoiceMessage.md).[`attachmentFileEncSha256`](../interfaces/IInvoiceMessage.md#attachmentfileencsha256)

***

### attachmentFileSha256?

> `optional` **attachmentFileSha256**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:6070](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6070)

#### Implementation of

[`IInvoiceMessage`](../interfaces/IInvoiceMessage.md).[`attachmentFileSha256`](../interfaces/IInvoiceMessage.md#attachmentfilesha256)

***

### attachmentJpegThumbnail?

> `optional` **attachmentJpegThumbnail**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:6073](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6073)

#### Implementation of

[`IInvoiceMessage`](../interfaces/IInvoiceMessage.md).[`attachmentJpegThumbnail`](../interfaces/IInvoiceMessage.md#attachmentjpegthumbnail)

***

### attachmentMediaKey?

> `optional` **attachmentMediaKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:6068](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6068)

#### Implementation of

[`IInvoiceMessage`](../interfaces/IInvoiceMessage.md).[`attachmentMediaKey`](../interfaces/IInvoiceMessage.md#attachmentmediakey)

***

### attachmentMediaKeyTimestamp?

> `optional` **attachmentMediaKeyTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:6069](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6069)

#### Implementation of

[`IInvoiceMessage`](../interfaces/IInvoiceMessage.md).[`attachmentMediaKeyTimestamp`](../interfaces/IInvoiceMessage.md#attachmentmediakeytimestamp)

***

### attachmentMimetype?

> `optional` **attachmentMimetype**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6067](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6067)

#### Implementation of

[`IInvoiceMessage`](../interfaces/IInvoiceMessage.md).[`attachmentMimetype`](../interfaces/IInvoiceMessage.md#attachmentmimetype)

***

### attachmentType?

> `optional` **attachmentType**: `null` \| [`AttachmentType`](../namespaces/InvoiceMessage/enumerations/AttachmentType.md)

Defined in: [WAProto/index.d.ts:6066](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6066)

#### Implementation of

[`IInvoiceMessage`](../interfaces/IInvoiceMessage.md).[`attachmentType`](../interfaces/IInvoiceMessage.md#attachmenttype)

***

### note?

> `optional` **note**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6064](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6064)

#### Implementation of

[`IInvoiceMessage`](../interfaces/IInvoiceMessage.md).[`note`](../interfaces/IInvoiceMessage.md#note)

***

### token?

> `optional` **token**: `null` \| `string`

Defined in: [WAProto/index.d.ts:6065](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6065)

#### Implementation of

[`IInvoiceMessage`](../interfaces/IInvoiceMessage.md).[`token`](../interfaces/IInvoiceMessage.md#token)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6079](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6079)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`InvoiceMessage`](InvoiceMessage.md)

Defined in: [WAProto/index.d.ts:6074](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6074)

#### Parameters

##### properties?

[`IInvoiceMessage`](../interfaces/IInvoiceMessage.md)

#### Returns

[`InvoiceMessage`](InvoiceMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`InvoiceMessage`](InvoiceMessage.md)

Defined in: [WAProto/index.d.ts:6076](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6076)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`InvoiceMessage`](InvoiceMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6075](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6075)

#### Parameters

##### m

[`IInvoiceMessage`](../interfaces/IInvoiceMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`InvoiceMessage`](InvoiceMessage.md)

Defined in: [WAProto/index.d.ts:6077](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6077)

#### Parameters

##### d

#### Returns

[`InvoiceMessage`](InvoiceMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6080](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6080)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6078](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6078)

#### Parameters

##### m

[`InvoiceMessage`](InvoiceMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
