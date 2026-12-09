# Class: PeerDataOperationRequestMessage

Defined in: [WAProto/index.d.ts:6678](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6678)

## Implements

- [`IPeerDataOperationRequestMessage`](../interfaces/IPeerDataOperationRequestMessage.md)

## Constructors

### new PeerDataOperationRequestMessage()

> **new PeerDataOperationRequestMessage**(`p`?): [`PeerDataOperationRequestMessage`](PeerDataOperationRequestMessage.md)

Defined in: [WAProto/index.d.ts:6679](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6679)

#### Parameters

##### p?

[`IPeerDataOperationRequestMessage`](../interfaces/IPeerDataOperationRequestMessage.md)

#### Returns

[`PeerDataOperationRequestMessage`](PeerDataOperationRequestMessage.md)

## Properties

### fullHistorySyncOnDemandRequest?

> `optional` **fullHistorySyncOnDemandRequest**: `null` \| [`IFullHistorySyncOnDemandRequest`](../namespaces/PeerDataOperationRequestMessage/interfaces/IFullHistorySyncOnDemandRequest.md)

Defined in: [WAProto/index.d.ts:6685](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6685)

#### Implementation of

[`IPeerDataOperationRequestMessage`](../interfaces/IPeerDataOperationRequestMessage.md).[`fullHistorySyncOnDemandRequest`](../interfaces/IPeerDataOperationRequestMessage.md#fullhistorysyncondemandrequest)

***

### historySyncOnDemandRequest?

> `optional` **historySyncOnDemandRequest**: `null` \| [`IHistorySyncOnDemandRequest`](../namespaces/PeerDataOperationRequestMessage/interfaces/IHistorySyncOnDemandRequest.md)

Defined in: [WAProto/index.d.ts:6683](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6683)

#### Implementation of

[`IPeerDataOperationRequestMessage`](../interfaces/IPeerDataOperationRequestMessage.md).[`historySyncOnDemandRequest`](../interfaces/IPeerDataOperationRequestMessage.md#historysyncondemandrequest)

***

### peerDataOperationRequestType?

> `optional` **peerDataOperationRequestType**: `null` \| [`PeerDataOperationRequestType`](../enumerations/PeerDataOperationRequestType.md)

Defined in: [WAProto/index.d.ts:6680](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6680)

#### Implementation of

[`IPeerDataOperationRequestMessage`](../interfaces/IPeerDataOperationRequestMessage.md).[`peerDataOperationRequestType`](../interfaces/IPeerDataOperationRequestMessage.md#peerdataoperationrequesttype)

***

### placeholderMessageResendRequest

> **placeholderMessageResendRequest**: [`IPlaceholderMessageResendRequest`](../namespaces/PeerDataOperationRequestMessage/interfaces/IPlaceholderMessageResendRequest.md)[]

Defined in: [WAProto/index.d.ts:6684](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6684)

#### Implementation of

[`IPeerDataOperationRequestMessage`](../interfaces/IPeerDataOperationRequestMessage.md).[`placeholderMessageResendRequest`](../interfaces/IPeerDataOperationRequestMessage.md#placeholdermessageresendrequest)

***

### requestStickerReupload

> **requestStickerReupload**: [`IRequestStickerReupload`](../namespaces/PeerDataOperationRequestMessage/interfaces/IRequestStickerReupload.md)[]

Defined in: [WAProto/index.d.ts:6681](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6681)

#### Implementation of

[`IPeerDataOperationRequestMessage`](../interfaces/IPeerDataOperationRequestMessage.md).[`requestStickerReupload`](../interfaces/IPeerDataOperationRequestMessage.md#requeststickerreupload)

***

### requestUrlPreview

> **requestUrlPreview**: [`IRequestUrlPreview`](../namespaces/PeerDataOperationRequestMessage/interfaces/IRequestUrlPreview.md)[]

Defined in: [WAProto/index.d.ts:6682](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6682)

#### Implementation of

[`IPeerDataOperationRequestMessage`](../interfaces/IPeerDataOperationRequestMessage.md).[`requestUrlPreview`](../interfaces/IPeerDataOperationRequestMessage.md#requesturlpreview)

***

### syncdCollectionFatalRecoveryRequest?

> `optional` **syncdCollectionFatalRecoveryRequest**: `null` \| [`ISyncDCollectionFatalRecoveryRequest`](../namespaces/PeerDataOperationRequestMessage/interfaces/ISyncDCollectionFatalRecoveryRequest.md)

Defined in: [WAProto/index.d.ts:6686](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6686)

#### Implementation of

[`IPeerDataOperationRequestMessage`](../interfaces/IPeerDataOperationRequestMessage.md).[`syncdCollectionFatalRecoveryRequest`](../interfaces/IPeerDataOperationRequestMessage.md#syncdcollectionfatalrecoveryrequest)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:6692](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6692)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`PeerDataOperationRequestMessage`](PeerDataOperationRequestMessage.md)

Defined in: [WAProto/index.d.ts:6687](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6687)

#### Parameters

##### properties?

[`IPeerDataOperationRequestMessage`](../interfaces/IPeerDataOperationRequestMessage.md)

#### Returns

[`PeerDataOperationRequestMessage`](PeerDataOperationRequestMessage.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`PeerDataOperationRequestMessage`](PeerDataOperationRequestMessage.md)

Defined in: [WAProto/index.d.ts:6689](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6689)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`PeerDataOperationRequestMessage`](PeerDataOperationRequestMessage.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:6688](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6688)

#### Parameters

##### m

[`IPeerDataOperationRequestMessage`](../interfaces/IPeerDataOperationRequestMessage.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`PeerDataOperationRequestMessage`](PeerDataOperationRequestMessage.md)

Defined in: [WAProto/index.d.ts:6690](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6690)

#### Parameters

##### d

#### Returns

[`PeerDataOperationRequestMessage`](PeerDataOperationRequestMessage.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:6693](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6693)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:6691](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L6691)

#### Parameters

##### m

[`PeerDataOperationRequestMessage`](PeerDataOperationRequestMessage.md)

##### o?

`IConversionOptions`

#### Returns

`object`
