# Type Alias: WAMediaUploadFunction()

> **WAMediaUploadFunction**: (`encFilePath`, `opts`) => `Promise`\<\{ `directPath`: `string`; `fbid`: `number`; `mediaUrl`: `string`; `meta_hmac`: `string`; `ts`: `number`; \}\>

Defined in: [src/Types/Message.ts:326](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Message.ts#L326)

## Parameters

### encFilePath

`string`

### opts

#### fileEncSha256B64

`string`

#### mediaType

[`MediaType`](MediaType.md)

#### timeoutMs?

`number`

## Returns

`Promise`\<\{ `directPath`: `string`; `fbid`: `number`; `mediaUrl`: `string`; `meta_hmac`: `string`; `ts`: `number`; \}\>
