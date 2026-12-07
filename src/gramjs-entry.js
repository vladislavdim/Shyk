import { TelegramClient, Api, sessions } from "telegram";
import { Buffer } from "buffer";

globalThis.Buffer = Buffer;

const StringSession = sessions.StringSession;

export { TelegramClient, Api, StringSession };
