# Interface: SignalRepositoryWithLIDStore

Defined in: [src/Types/Signal.ts:74](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Signal.ts#L74)

## Extends

- [`SignalRepository`](../type-aliases/SignalRepository.md)

## Properties

### lidMapping

> **lidMapping**: `LIDMappingStore`

Defined in: [src/Types/Signal.ts:75](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Signal.ts#L75)

## Methods

### decryptGroupMessage()

> **decryptGroupMessage**(`opts`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Defined in: [src/Types/Signal.ts:54](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Signal.ts#L54)

#### Parameters

##### opts

`DecryptGroupSignalOpts`

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

#### Inherited from

`SignalRepository.decryptGroupMessage`

***

### decryptMessage()

> **decryptMessage**(`opts`): `Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Defined in: [src/Types/Signal.ts:56](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Signal.ts#L56)

#### Parameters

##### opts

`DecryptSignalProtoOpts`

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBufferLike`\>\>

#### Inherited from

`SignalRepository.decryptMessage`

***

### deleteSession()

> **deleteSession**(`jids`): `Promise`\<`void`\>

Defined in: [src/Types/Signal.ts:70](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Signal.ts#L70)

#### Parameters

##### jids

`string`[]

#### Returns

`Promise`\<`void`\>

#### Inherited from

`SignalRepository.deleteSession`

***

### encryptGroupMessage()

> **encryptGroupMessage**(`opts`): `Promise`\<\{ `ciphertext`: `Uint8Array`; `senderKeyDistributionMessage`: `Uint8Array`; \}\>

Defined in: [src/Types/Signal.ts:61](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Signal.ts#L61)

#### Parameters

##### opts

`EncryptGroupMessageOpts`

#### Returns

`Promise`\<\{ `ciphertext`: `Uint8Array`; `senderKeyDistributionMessage`: `Uint8Array`; \}\>

#### Inherited from

`SignalRepository.encryptGroupMessage`

***

### encryptMessage()

> **encryptMessage**(`opts`): `Promise`\<\{ `ciphertext`: `Uint8Array`; `type`: `"msg"` \| `"pkmsg"`; \}\>

Defined in: [src/Types/Signal.ts:57](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Signal.ts#L57)

#### Parameters

##### opts

`EncryptMessageOpts`

#### Returns

`Promise`\<\{ `ciphertext`: `Uint8Array`; `type`: `"msg"` \| `"pkmsg"`; \}\>

#### Inherited from

`SignalRepository.encryptMessage`

***

### injectE2ESession()

> **injectE2ESession**(`opts`): `Promise`\<`void`\>

Defined in: [src/Types/Signal.ts:65](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Signal.ts#L65)

#### Parameters

##### opts

`E2ESessionOpts`

#### Returns

`Promise`\<`void`\>

#### Inherited from

`SignalRepository.injectE2ESession`

***

### jidToSignalProtocolAddress()

> **jidToSignalProtocolAddress**(`jid`): `string`

Defined in: [src/Types/Signal.ts:67](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Signal.ts#L67)

#### Parameters

##### jid

`string`

#### Returns

`string`

#### Inherited from

`SignalRepository.jidToSignalProtocolAddress`

***

### migrateSession()

> **migrateSession**(`fromJid`, `toJid`): `Promise`\<\{ `migrated`: `number`; `skipped`: `number`; `total`: `number`; \}\>

Defined in: [src/Types/Signal.ts:68](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Signal.ts#L68)

#### Parameters

##### fromJid

`string`

##### toJid

`string`

#### Returns

`Promise`\<\{ `migrated`: `number`; `skipped`: `number`; `total`: `number`; \}\>

#### Inherited from

`SignalRepository.migrateSession`

***

### processSenderKeyDistributionMessage()

> **processSenderKeyDistributionMessage**(`opts`): `Promise`\<`void`\>

Defined in: [src/Types/Signal.ts:55](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Signal.ts#L55)

#### Parameters

##### opts

`ProcessSenderKeyDistributionMessageOpts`

#### Returns

`Promise`\<`void`\>

#### Inherited from

`SignalRepository.processSenderKeyDistributionMessage`

***

### validateSession()

#### Call Signature

> **validateSession**(`jid`): `Promise`\<\{ `exists`: `boolean`; `reason`: `string`; \}\>

Defined in: [src/Types/Signal.ts:66](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Signal.ts#L66)

##### Parameters

###### jid

`string`

##### Returns

`Promise`\<\{ `exists`: `boolean`; `reason`: `string`; \}\>

##### Inherited from

`SignalRepository.validateSession`

#### Call Signature

> **validateSession**(`jid`): `Promise`\<\{ `exists`: `boolean`; `reason`: `string`; \}\>

Defined in: [src/Types/Signal.ts:69](https://github.com/AcruxLab/Baileys/blob/7ac99b971445fecd579d757742828ab401ed53b9/src/Types/Signal.ts#L69)

##### Parameters

###### jid

`string`

##### Returns

`Promise`\<\{ `exists`: `boolean`; `reason`: `string`; \}\>

##### Inherited from

`SignalRepository.validateSession`
