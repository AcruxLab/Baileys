/**
 * Audio sticker support while WAProto lacks these fields (protobuf drops unknown fields on decode):
 *   Message.audioStickerMessage = 134 (FutureProofMessage { message = 1 })
 *   Message.StickerMessage.audioMessage = 26 (AudioMessage)
 * Remove this file once upstream WAProto includes them.
 */
import $protobuf from 'protobufjs/minimal.js'
import { proto } from '../../WAProto/index.js'

const STICKER_MESSAGE_FIELD = 26
const STICKER_AUDIO_FIELD = 26
const AUDIO_STICKER_MESSAGE_FIELD = 134
const FUTURE_PROOF_MESSAGE_FIELD = 1
const LENGTH_DELIMITED = 2

type MessageWithAudioSticker = proto.Message & { audioStickerMessage?: { message: MessageWithAudioSticker } }

/** toObject only walks known fields (nested ones too, via toObject not toJSON): own toJSON adds the extra ones */
function toJSONWithAudioSticker(this: MessageWithAudioSticker) {
	const opts = $protobuf.util.toJSONOptions
	const out: { [k: string]: any } = proto.Message.toObject(this, opts)
	const audio = (this.stickerMessage as { audioMessage?: proto.Message.AudioMessage } | null)?.audioMessage
	if (audio) {
		out.stickerMessage.audioMessage = proto.Message.AudioMessage.toObject(audio, opts)
	}

	if (this.audioStickerMessage) {
		out.audioStickerMessage = { message: this.audioStickerMessage.message.toJSON() }
	}

	return out
}

/** bytes of the first length-delimited `field` in `buf` */
const readField = (buf: Uint8Array, field: number) => {
	const reader = $protobuf.Reader.create(buf)
	let out: Uint8Array | undefined
	while (!out && reader.pos < reader.len) {
		const tag = reader.uint32()
		if (tag >>> 3 === field && (tag & 7) === LENGTH_DELIMITED) {
			out = reader.bytes()
		} else {
			reader.skipType(tag & 7)
		}
	}

	return out
}

/** proto.Message.decode plus the audio sticker fields */
export const decodeMessageWithAudioSticker = (buf: Uint8Array): MessageWithAudioSticker => {
	const msg: MessageWithAudioSticker = proto.Message.decode(buf)
	const sticker = msg.stickerMessage && readField(buf, STICKER_MESSAGE_FIELD)
	const audio = sticker && readField(sticker, STICKER_AUDIO_FIELD)
	if (audio) {
		Object.assign(msg.stickerMessage!, { audioMessage: proto.Message.AudioMessage.decode(audio) })
		msg.toJSON = toJSONWithAudioSticker
	}

	const futureProof = readField(buf, AUDIO_STICKER_MESSAGE_FIELD)
	const inner = futureProof && readField(futureProof, FUTURE_PROOF_MESSAGE_FIELD)
	if (inner) {
		msg.audioStickerMessage = { message: decodeMessageWithAudioSticker(inner) }
		msg.toJSON = toJSONWithAudioSticker
	}

	return msg
}
