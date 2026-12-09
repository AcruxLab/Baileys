# Class: Conversation

Defined in: [WAProto/index.d.ts:2953](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2953)

## Implements

- [`IConversation`](../interfaces/IConversation.md)

## Constructors

### new Conversation()

> **new Conversation**(`p`?): [`Conversation`](Conversation.md)

Defined in: [WAProto/index.d.ts:2954](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2954)

#### Parameters

##### p?

[`IConversation`](../interfaces/IConversation.md)

#### Returns

[`Conversation`](Conversation.md)

## Properties

### accountLid?

> `optional` **accountLid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:3003](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3003)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`accountLid`](../interfaces/IConversation.md#accountlid)

***

### archived?

> `optional` **archived**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2970](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2970)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`archived`](../interfaces/IConversation.md#archived)

***

### capiCreatedGroup?

> `optional` **capiCreatedGroup**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:3002](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3002)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`capiCreatedGroup`](../interfaces/IConversation.md#capicreatedgroup)

***

### commentsCount?

> `optional` **commentsCount**: `null` \| `number`

Defined in: [WAProto/index.d.ts:2999](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2999)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`commentsCount`](../interfaces/IConversation.md#commentscount)

***

### contactPrimaryIdentityKey?

> `optional` **contactPrimaryIdentityKey**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:2977](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2977)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`contactPrimaryIdentityKey`](../interfaces/IConversation.md#contactprimaryidentitykey)

***

### conversationTimestamp?

> `optional` **conversationTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:2966](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2966)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`conversationTimestamp`](../interfaces/IConversation.md#conversationtimestamp)

***

### createdAt?

> `optional` **createdAt**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:2985](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2985)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`createdAt`](../interfaces/IConversation.md#createdat)

***

### createdBy?

> `optional` **createdBy**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2986](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2986)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`createdBy`](../interfaces/IConversation.md#createdby)

***

### description?

> `optional` **description**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2987](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2987)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`description`](../interfaces/IConversation.md#description)

***

### disappearingMode?

> `optional` **disappearingMode**: `null` \| [`IDisappearingMode`](../interfaces/IDisappearingMode.md)

Defined in: [WAProto/index.d.ts:2971](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2971)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`disappearingMode`](../interfaces/IConversation.md#disappearingmode)

***

### displayName?

> `optional` **displayName**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2992](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2992)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`displayName`](../interfaces/IConversation.md#displayname)

***

### endOfHistoryTransfer?

> `optional` **endOfHistoryTransfer**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2962](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2962)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`endOfHistoryTransfer`](../interfaces/IConversation.md#endofhistorytransfer)

***

### endOfHistoryTransferType?

> `optional` **endOfHistoryTransferType**: `null` \| [`EndOfHistoryTransferType`](../namespaces/Conversation/enumerations/EndOfHistoryTransferType.md)

Defined in: [WAProto/index.d.ts:2965](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2965)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`endOfHistoryTransferType`](../interfaces/IConversation.md#endofhistorytransfertype)

***

### ephemeralExpiration?

> `optional` **ephemeralExpiration**: `null` \| `number`

Defined in: [WAProto/index.d.ts:2963](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2963)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`ephemeralExpiration`](../interfaces/IConversation.md#ephemeralexpiration)

***

### ephemeralSettingTimestamp?

> `optional` **ephemeralSettingTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:2964](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2964)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`ephemeralSettingTimestamp`](../interfaces/IConversation.md#ephemeralsettingtimestamp)

***

### id

> **id**: `string`

Defined in: [WAProto/index.d.ts:2955](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2955)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`id`](../interfaces/IConversation.md#id)

***

### isDefaultSubgroup?

> `optional` **isDefaultSubgroup**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2991](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2991)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`isDefaultSubgroup`](../interfaces/IConversation.md#isdefaultsubgroup)

***

### isParentGroup?

> `optional` **isParentGroup**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2989](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2989)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`isParentGroup`](../interfaces/IConversation.md#isparentgroup)

***

### lastMsgTimestamp?

> `optional` **lastMsgTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:2959](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2959)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`lastMsgTimestamp`](../interfaces/IConversation.md#lastmsgtimestamp)

***

### lidJid?

> `optional` **lidJid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2996](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2996)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`lidJid`](../interfaces/IConversation.md#lidjid)

***

### lidOriginType?

> `optional` **lidOriginType**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2998](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2998)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`lidOriginType`](../interfaces/IConversation.md#lidorigintype)

***

### limitSharing?

> `optional` **limitSharing**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:3004](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3004)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`limitSharing`](../interfaces/IConversation.md#limitsharing)

***

### limitSharingInitiatedByMe?

> `optional` **limitSharingInitiatedByMe**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:3007](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3007)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`limitSharingInitiatedByMe`](../interfaces/IConversation.md#limitsharinginitiatedbyme)

***

### limitSharingSettingTimestamp?

> `optional` **limitSharingSettingTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:3005](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3005)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`limitSharingSettingTimestamp`](../interfaces/IConversation.md#limitsharingsettingtimestamp)

***

### limitSharingTrigger?

> `optional` **limitSharingTrigger**: `null` \| [`TriggerType`](../namespaces/LimitSharing/enumerations/TriggerType.md)

Defined in: [WAProto/index.d.ts:3006](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3006)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`limitSharingTrigger`](../interfaces/IConversation.md#limitsharingtrigger)

***

### locked?

> `optional` **locked**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:3000](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3000)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`locked`](../interfaces/IConversation.md#locked)

***

### markedAsUnread?

> `optional` **markedAsUnread**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2973](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2973)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`markedAsUnread`](../interfaces/IConversation.md#markedasunread)

***

### mediaVisibility?

> `optional` **mediaVisibility**: `null` \| [`MediaVisibility`](../enumerations/MediaVisibility.md)

Defined in: [WAProto/index.d.ts:2981](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2981)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`mediaVisibility`](../interfaces/IConversation.md#mediavisibility)

***

### messages

> **messages**: [`IHistorySyncMsg`](../interfaces/IHistorySyncMsg.md)[]

Defined in: [WAProto/index.d.ts:2956](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2956)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`messages`](../interfaces/IConversation.md#messages)

***

### muteEndTime?

> `optional` **muteEndTime**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:2979](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2979)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`muteEndTime`](../interfaces/IConversation.md#muteendtime)

***

### name?

> `optional` **name**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2967](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2967)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`name`](../interfaces/IConversation.md#name)

***

### newJid?

> `optional` **newJid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2957](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2957)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`newJid`](../interfaces/IConversation.md#newjid)

***

### notSpam?

> `optional` **notSpam**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2969](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2969)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`notSpam`](../interfaces/IConversation.md#notspam)

***

### oldJid?

> `optional` **oldJid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2958](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2958)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`oldJid`](../interfaces/IConversation.md#oldjid)

***

### parentGroupId?

> `optional` **parentGroupId**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2990](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2990)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`parentGroupId`](../interfaces/IConversation.md#parentgroupid)

***

### participant

> **participant**: [`IGroupParticipant`](../interfaces/IGroupParticipant.md)[]

Defined in: [WAProto/index.d.ts:2974](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2974)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`participant`](../interfaces/IConversation.md#participant)

***

### pHash?

> `optional` **pHash**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2968](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2968)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`pHash`](../interfaces/IConversation.md#phash)

***

### pinned?

> `optional` **pinned**: `null` \| `number`

Defined in: [WAProto/index.d.ts:2978](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2978)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`pinned`](../interfaces/IConversation.md#pinned)

***

### pnhDuplicateLidThread?

> `optional` **pnhDuplicateLidThread**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2995](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2995)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`pnhDuplicateLidThread`](../interfaces/IConversation.md#pnhduplicatelidthread)

***

### pnJid?

> `optional` **pnJid**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2993](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2993)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`pnJid`](../interfaces/IConversation.md#pnjid)

***

### readOnly?

> `optional` **readOnly**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2961](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2961)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`readOnly`](../interfaces/IConversation.md#readonly)

***

### shareOwnPn?

> `optional` **shareOwnPn**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2994](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2994)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`shareOwnPn`](../interfaces/IConversation.md#shareownpn)

***

### support?

> `optional` **support**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2988](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2988)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`support`](../interfaces/IConversation.md#support)

***

### suspended?

> `optional` **suspended**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2983](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2983)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`suspended`](../interfaces/IConversation.md#suspended)

***

### systemMessageToInsert?

> `optional` **systemMessageToInsert**: `null` \| [`PrivacySystemMessage`](../enumerations/PrivacySystemMessage.md)

Defined in: [WAProto/index.d.ts:3001](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3001)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`systemMessageToInsert`](../interfaces/IConversation.md#systemmessagetoinsert)

***

### tcToken?

> `optional` **tcToken**: `null` \| `Uint8Array`\<`ArrayBufferLike`\>

Defined in: [WAProto/index.d.ts:2975](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2975)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`tcToken`](../interfaces/IConversation.md#tctoken)

***

### tcTokenSenderTimestamp?

> `optional` **tcTokenSenderTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:2982](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2982)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`tcTokenSenderTimestamp`](../interfaces/IConversation.md#tctokensendertimestamp)

***

### tcTokenTimestamp?

> `optional` **tcTokenTimestamp**: `null` \| `number` \| `Long`

Defined in: [WAProto/index.d.ts:2976](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2976)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`tcTokenTimestamp`](../interfaces/IConversation.md#tctokentimestamp)

***

### terminated?

> `optional` **terminated**: `null` \| `boolean`

Defined in: [WAProto/index.d.ts:2984](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2984)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`terminated`](../interfaces/IConversation.md#terminated)

***

### unreadCount?

> `optional` **unreadCount**: `null` \| `number`

Defined in: [WAProto/index.d.ts:2960](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2960)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`unreadCount`](../interfaces/IConversation.md#unreadcount)

***

### unreadMentionCount?

> `optional` **unreadMentionCount**: `null` \| `number`

Defined in: [WAProto/index.d.ts:2972](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2972)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`unreadMentionCount`](../interfaces/IConversation.md#unreadmentioncount)

***

### username?

> `optional` **username**: `null` \| `string`

Defined in: [WAProto/index.d.ts:2997](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2997)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`username`](../interfaces/IConversation.md#username)

***

### wallpaper?

> `optional` **wallpaper**: `null` \| [`IWallpaperSettings`](../interfaces/IWallpaperSettings.md)

Defined in: [WAProto/index.d.ts:2980](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L2980)

#### Implementation of

[`IConversation`](../interfaces/IConversation.md).[`wallpaper`](../interfaces/IConversation.md#wallpaper)

## Methods

### toJSON()

> **toJSON**(): `object`

Defined in: [WAProto/index.d.ts:3013](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3013)

#### Returns

`object`

***

### create()

> `static` **create**(`properties`?): [`Conversation`](Conversation.md)

Defined in: [WAProto/index.d.ts:3008](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3008)

#### Parameters

##### properties?

[`IConversation`](../interfaces/IConversation.md)

#### Returns

[`Conversation`](Conversation.md)

***

### decode()

> `static` **decode**(`r`, `l`?): [`Conversation`](Conversation.md)

Defined in: [WAProto/index.d.ts:3010](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3010)

#### Parameters

##### r

`Uint8Array`\<`ArrayBufferLike`\> | `Reader`

##### l?

`number`

#### Returns

[`Conversation`](Conversation.md)

***

### encode()

> `static` **encode**(`m`, `w`?): `Writer`

Defined in: [WAProto/index.d.ts:3009](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3009)

#### Parameters

##### m

[`IConversation`](../interfaces/IConversation.md)

##### w?

`Writer`

#### Returns

`Writer`

***

### fromObject()

> `static` **fromObject**(`d`): [`Conversation`](Conversation.md)

Defined in: [WAProto/index.d.ts:3011](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3011)

#### Parameters

##### d

#### Returns

[`Conversation`](Conversation.md)

***

### getTypeUrl()

> `static` **getTypeUrl**(`typeUrlPrefix`?): `string`

Defined in: [WAProto/index.d.ts:3014](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3014)

#### Parameters

##### typeUrlPrefix?

`string`

#### Returns

`string`

***

### toObject()

> `static` **toObject**(`m`, `o`?): `object`

Defined in: [WAProto/index.d.ts:3012](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/WAProto/index.d.ts#L3012)

#### Parameters

##### m

[`Conversation`](Conversation.md)

##### o?

`IConversionOptions`

#### Returns

`object`
