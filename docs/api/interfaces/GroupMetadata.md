# Interface: GroupMetadata

Defined in: [src/Types/GroupMetadata.ts:16](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L16)

## Properties

### addressingMode?

> `optional` **addressingMode**: [`WAMessageAddressingMode`](../enumerations/WAMessageAddressingMode.md)

Defined in: [src/Types/GroupMetadata.ts:20](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L20)

group uses 'lid' or 'pn' to send messages

***

### announce?

> `optional` **announce**: `boolean`

Defined in: [src/Types/GroupMetadata.ts:41](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L41)

is set when the group only allows admins to write messages

***

### author?

> `optional` **author**: `string`

Defined in: [src/Types/GroupMetadata.ts:57](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L57)

the person who added you to group or changed some setting in group

***

### authorPn?

> `optional` **authorPn**: `string`

Defined in: [src/Types/GroupMetadata.ts:58](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L58)

***

### creation?

> `optional` **creation**: `number`

Defined in: [src/Types/GroupMetadata.ts:30](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L30)

***

### desc?

> `optional` **desc**: `string`

Defined in: [src/Types/GroupMetadata.ts:31](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L31)

***

### descId?

> `optional` **descId**: `string`

Defined in: [src/Types/GroupMetadata.ts:34](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L34)

***

### descOwner?

> `optional` **descOwner**: `string`

Defined in: [src/Types/GroupMetadata.ts:32](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L32)

***

### descOwnerPn?

> `optional` **descOwnerPn**: `string`

Defined in: [src/Types/GroupMetadata.ts:33](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L33)

***

### descTime?

> `optional` **descTime**: `number`

Defined in: [src/Types/GroupMetadata.ts:35](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L35)

***

### ephemeralDuration?

> `optional` **ephemeralDuration**: `number`

Defined in: [src/Types/GroupMetadata.ts:54](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L54)

***

### id

> **id**: `string`

Defined in: [src/Types/GroupMetadata.ts:17](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L17)

***

### inviteCode?

> `optional` **inviteCode**: `string`

Defined in: [src/Types/GroupMetadata.ts:55](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L55)

***

### isCommunity?

> `optional` **isCommunity**: `boolean`

Defined in: [src/Types/GroupMetadata.ts:47](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L47)

is this a community

***

### isCommunityAnnounce?

> `optional` **isCommunityAnnounce**: `boolean`

Defined in: [src/Types/GroupMetadata.ts:49](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L49)

is this the announce of a community

***

### joinApprovalMode?

> `optional` **joinApprovalMode**: `boolean`

Defined in: [src/Types/GroupMetadata.ts:45](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L45)

Request approval to join the group

***

### linkedParent?

> `optional` **linkedParent**: `string`

Defined in: [src/Types/GroupMetadata.ts:37](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L37)

if this group is part of a community, it returns the jid of the community to which it belongs

***

### memberAddMode?

> `optional` **memberAddMode**: `boolean`

Defined in: [src/Types/GroupMetadata.ts:43](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L43)

is set when the group also allows members to add participants

***

### notify?

> `optional` **notify**: `string`

Defined in: [src/Types/GroupMetadata.ts:18](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L18)

***

### owner

> **owner**: `undefined` \| `string`

Defined in: [src/Types/GroupMetadata.ts:21](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L21)

***

### owner\_country\_code?

> `optional` **owner\_country\_code**: `string`

Defined in: [src/Types/GroupMetadata.ts:23](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L23)

***

### ownerPn?

> `optional` **ownerPn**: `string`

Defined in: [src/Types/GroupMetadata.ts:22](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L22)

***

### participants

> **participants**: [`GroupParticipant`](../type-aliases/GroupParticipant.md)[]

Defined in: [src/Types/GroupMetadata.ts:53](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L53)

***

### restrict?

> `optional` **restrict**: `boolean`

Defined in: [src/Types/GroupMetadata.ts:39](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L39)

is set when the group only allows admins to change group settings

***

### size?

> `optional` **size**: `number`

Defined in: [src/Types/GroupMetadata.ts:51](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L51)

number of group participants

***

### subject

> **subject**: `string`

Defined in: [src/Types/GroupMetadata.ts:24](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L24)

***

### subjectOwner?

> `optional` **subjectOwner**: `string`

Defined in: [src/Types/GroupMetadata.ts:26](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L26)

group subject owner

***

### subjectOwnerPn?

> `optional` **subjectOwnerPn**: `string`

Defined in: [src/Types/GroupMetadata.ts:27](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L27)

***

### subjectTime?

> `optional` **subjectTime**: `number`

Defined in: [src/Types/GroupMetadata.ts:29](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/GroupMetadata.ts#L29)

group subject modification date
