/**
 * Unwraps a `deviceSentMessage` (own message sent from another device) keeping the root `messageContextInfo`.
 *
 * The sender puts `messageContextInfo` (with the `messageSecret`) next to `deviceSentMessage`, not inside it
 * (see `messages-send.ts`). Plain unwrapping dropped it, so own messages lost their secret and later
 * encrypted addons on them (edits, poll votes, event responses) could not be decrypted.
 */
import type { proto } from '../../WAProto/index.js'

export const unwrapDeviceSentMessage = (msg: proto.IMessage): proto.IMessage => {
	const inner = msg.deviceSentMessage?.message
	const rootContext = msg.messageContextInfo
	if (inner && rootContext) {
		if (!inner.messageContextInfo) {
			inner.messageContextInfo = rootContext
		} else if (!inner.messageContextInfo.messageSecret && rootContext.messageSecret) {
			inner.messageContextInfo.messageSecret = rootContext.messageSecret
		}
	}

	return inner || msg
}
