import { TelegramClient, Api, sessions } from "telegram";
import { Buffer } from "buffer";

globalThis.Buffer = Buffer;
globalThis.GramJS = {
  TelegramClient,
  Api,
  StringSession: sessions.StringSession,
};
