// Service layer. Everything the screens need from a server goes through here,
// so the real backend can replace these demo functions without touching the screens.
// Each function is marked with what the real version must do.
import { CHAT, NOTICES, PEOPLE, SESSIONS, SPLIT, TONIGHT, ME } from './mock';
import type { Message, Notice, Person, Session, Split } from './types';

const wait = (ms = 350) => new Promise((r) => setTimeout(r, ms));
const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x));

export const api = {
  // ---- Sign in (real: SMS provider, e.g. Unifonic or Twilio, via your backend)
  async sendOtp(phone: string): Promise<{ ok: true; to: string }> {
    await wait(); return { ok: true, to: phone };
  },
  // Demo: any 4 digits work. `existing` tells the login flow the account already exists.
  async verifyOtp(_phone: string, code: string): Promise<{ ok: boolean; existing: boolean }> {
    await wait(); return { ok: /^\d{4}$/.test(code), existing: true };
  },

  // ---- Safety selfie (real: upload to private storage, queue for the safety team)
  async submitSelfie(_uri: string, _gender: 'male' | 'female'): Promise<{ ok: true }> {
    await wait(600); return { ok: true };
  },

  // ---- Data
  async me(): Promise<Person> { await wait(120); return clone(ME); },
  async people(): Promise<Person[]> { await wait(120); return clone(PEOPLE); },
  async sessions(): Promise<Session[]> { await wait(150); return clone(SESSIONS); },
  async tonight() { await wait(120); return clone(TONIGHT); },
  async chat(_sessionId: string): Promise<Message[]> { await wait(150); return clone(CHAT); },
  async split(): Promise<Split> { await wait(120); return clone(SPLIT); },
  async notices(): Promise<Notice[]> { await wait(120); return clone(NOTICES); },
  async findByCode(code: string): Promise<Person | null> {
    await wait(400);
    if (!/^\d{4}$/.test(code)) return null;
    return clone(PEOPLE[Number(code) % PEOPLE.length]);
  },

  // ---- Changes (the store applies them right away)
  async joinSession(_id: string) { await wait(250); return { ok: true }; },
  async leaveSession(_id: string) { await wait(250); return { ok: true }; },
  async createSession(s: Session) { await wait(400); return { ok: true, id: s.id }; },
  async sendMessage(_sessionId: string, _text: string) { await wait(150); return { ok: true }; },
  async claimSplitShare(_splitId: string) { await wait(400); return { ok: true }; },

  // ---- Safety (real: save the report, hide the member server-side, alert the safety team)
  async reportMember(_id: string, _reason: string, _note: string) { await wait(500); return { ok: true }; },
  async blockMember(_id: string) { await wait(200); return { ok: true }; },
  async unblockMember(_id: string) { await wait(200); return { ok: true }; },

  // ---- Account (real: delete profile, selfie, sessions and messages on the server)
  async deleteAccount() { await wait(600); return { ok: true }; },
};
