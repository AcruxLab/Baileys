# Class: MessageRetryManager

Defined in: [src/Utils/message-retry-manager.ts:42](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Utils/message-retry-manager.ts#L42)

## Constructors

### new MessageRetryManager()

> **new MessageRetryManager**(`logger`, `maxMsgRetryCount`): [`MessageRetryManager`](MessageRetryManager.md)

Defined in: [src/Utils/message-retry-manager.ts:66](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Utils/message-retry-manager.ts#L66)

#### Parameters

##### logger

`ILogger`

##### maxMsgRetryCount

`number`

#### Returns

[`MessageRetryManager`](MessageRetryManager.md)

## Methods

### addRecentMessage()

> **addRecentMessage**(`to`, `id`, `message`): `void`

Defined in: [src/Utils/message-retry-manager.ts:76](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Utils/message-retry-manager.ts#L76)

Add a recent message to the cache for retry handling

#### Parameters

##### to

`string`

##### id

`string`

##### message

[`IMessage`](../namespaces/proto/interfaces/IMessage.md)

#### Returns

`void`

***

### cancelPendingPhoneRequest()

> **cancelPendingPhoneRequest**(`messageId`): `void`

Defined in: [src/Utils/message-retry-manager.ts:193](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Utils/message-retry-manager.ts#L193)

Cancel pending phone request

#### Parameters

##### messageId

`string`

#### Returns

`void`

***

### getRecentMessage()

> **getRecentMessage**(`to`, `id`): `undefined` \| [`RecentMessage`](../interfaces/RecentMessage.md)

Defined in: [src/Utils/message-retry-manager.ts:92](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Utils/message-retry-manager.ts#L92)

Get a recent message from the cache

#### Parameters

##### to

`string`

##### id

`string`

#### Returns

`undefined` \| [`RecentMessage`](../interfaces/RecentMessage.md)

***

### getRetryCount()

> **getRetryCount**(`messageId`): `number`

Defined in: [src/Utils/message-retry-manager.ts:145](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Utils/message-retry-manager.ts#L145)

Get retry count for a message

#### Parameters

##### messageId

`string`

#### Returns

`number`

***

### hasExceededMaxRetries()

> **hasExceededMaxRetries**(`messageId`): `boolean`

Defined in: [src/Utils/message-retry-manager.ts:152](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Utils/message-retry-manager.ts#L152)

Check if message has exceeded maximum retry attempts

#### Parameters

##### messageId

`string`

#### Returns

`boolean`

***

### incrementRetryCount()

> **incrementRetryCount**(`messageId`): `number`

Defined in: [src/Utils/message-retry-manager.ts:136](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Utils/message-retry-manager.ts#L136)

Increment retry counter for a message

#### Parameters

##### messageId

`string`

#### Returns

`number`

***

### markRetryFailed()

> **markRetryFailed**(`messageId`): `void`

Defined in: [src/Utils/message-retry-manager.ts:169](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Utils/message-retry-manager.ts#L169)

Mark retry as failed

#### Parameters

##### messageId

`string`

#### Returns

`void`

***

### markRetrySuccess()

> **markRetrySuccess**(`messageId`): `void`

Defined in: [src/Utils/message-retry-manager.ts:159](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Utils/message-retry-manager.ts#L159)

Mark retry as successful

#### Parameters

##### messageId

`string`

#### Returns

`void`

***

### schedulePhoneRequest()

> **schedulePhoneRequest**(`messageId`, `callback`, `delay`): `void`

Defined in: [src/Utils/message-retry-manager.ts:177](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Utils/message-retry-manager.ts#L177)

Schedule a phone request with delay

#### Parameters

##### messageId

`string`

##### callback

() => `void`

##### delay

`number` = `PHONE_REQUEST_DELAY`

#### Returns

`void`

***

### shouldRecreateSession()

> **shouldRecreateSession**(`jid`, `retryCount`, `hasSession`): `object`

Defined in: [src/Utils/message-retry-manager.ts:101](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Utils/message-retry-manager.ts#L101)

Check if a session should be recreated based on retry count and history

#### Parameters

##### jid

`string`

##### retryCount

`number`

##### hasSession

`boolean`

#### Returns

`object`

##### reason

> **reason**: `string`

##### recreate

> **recreate**: `boolean`
