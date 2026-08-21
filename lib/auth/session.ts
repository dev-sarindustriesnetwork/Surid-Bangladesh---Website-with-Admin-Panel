import { cookies } from "next/headers";

const COOKIE: string = "surid_admin_session";
const TTL: number = 60 * 60 * 8;

export interface SessionUser {
  userId: number;
  role: string;
  exp: number;
}

function secret(): string {
  return process.env.AUTH_SECRET || "HV3FwYa8XcTSwVNK3-PiTuq9YnkMKAgYqwOGqK8lJAhOuSqrYBbZRjK5_IdFA0fa";
}

function rightRotate(value: number, amount: number): number {
  return (value >>> amount) | (value << (32 - amount));
}

function sha256(ascii: string): Array<number> {
  const maxWord: number = 4294967296;
  const words: Array<number> = [];
  const asciiBitLength: number = ascii.length * 8;

  const hash: Array<number> = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];

  const k: Array<number> = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];

  let padded: string = ascii + "\x80";
  while ((padded.length % 64) !== 56) padded += "\x00";

  for (let i: number = 0; i < padded.length; i++) {
    const j: number = padded.charCodeAt(i);
    if (j > 255) return [];
    words[i >> 2] |= j << ((3 - (i % 4)) * 8);
  }
  words.push((asciiBitLength / maxWord) | 0);
  words.push(asciiBitLength | 0);

  for (let j: number = 0; j < words.length; j += 16) {
    const w: Array<number> = words.slice(j, j + 16);
    const oldHash: Array<number> = [...hash];

    for (let i: number = 0; i < 64; i++) {
      if (i >= 16) {
        const w15: number = w[i - 15];
        const w2: number = w[i - 2];
        const s0: number = rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3);
        const s1: number = rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10);
        w[i] = ((w[i - 16] + s0) | 0) + ((w[i - 7] + s1) | 0);
      }

      const s1_h: number = rightRotate(hash[4], 6) ^ rightRotate(hash[4], 11) ^ rightRotate(hash[4], 25);
      const ch: number = (hash[4] & hash[5]) ^ (~hash[4] & hash[6]);
      const temp1: number = (((((hash[7] + s1_h) | 0) + ch) | 0) + ((k[i] + w[i]) | 0)) | 0;
      const s0_h: number = rightRotate(hash[0], 2) ^ rightRotate(hash[0], 13) ^ rightRotate(hash[0], 22);
      const maj: number = (hash[0] & hash[1]) ^ (hash[0] & hash[2]) ^ (hash[1] & hash[2]);
      const temp2: number = (s0_h + maj) | 0;

      hash[7] = hash[6];
      hash[6] = hash[5];
      hash[5] = hash[4];
      hash[4] = (hash[3] + temp1) | 0;
      hash[3] = hash[2];
      hash[2] = hash[1];
      hash[1] = hash[0];
      hash[0] = (temp1 + temp2) | 0;
    }

    for (let i: number = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }

  return hash;
}

function wordsToBytes(words: Array<number>): Array<number> {
  const bytes: Array<number> = [];
  for (let i: number = 0; i < words.length; i++) {
    for (let j: number = 3; j >= 0; j--) {
      bytes.push((words[i] >>> (j * 8)) & 0xff);
    }
  }
  return bytes;
}

function bytesToString(bytes: Array<number>): string {
  let res: string = "";
  for (let i: number = 0; i < bytes.length; i++) {
    res += String.fromCharCode(bytes[i]);
  }
  return res;
}

function hmacSha256(keyStr: string, message: string): string {
  let keyBytes: Array<number> = [];
  for (let i: number = 0; i < keyStr.length; i++) keyBytes.push(keyStr.charCodeAt(i) & 0xff);

  if (keyBytes.length > 64) {
    keyBytes = wordsToBytes(sha256(keyStr));
  }
  while (keyBytes.length < 64) {
    keyBytes.push(0);
  }

  const oKeyPad: Array<number> = keyBytes.map((b: number) => b ^ 0x5c);
  const iKeyPad: Array<number> = keyBytes.map((b: number) => b ^ 0x36);

  const innerHash: Array<number> = wordsToBytes(sha256(bytesToString(iKeyPad) + message));
  const outerHash: Array<number> = wordsToBytes(sha256(bytesToString(oKeyPad) + bytesToString(innerHash)));

  let binary: string = "";
  for (let i: number = 0; i < outerHash.length; i++) {
    binary += String.fromCharCode(outerHash[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlEncode(str: string): string {
  return btoa(unescape(encodeURIComponent(str)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function base64UrlDecode(str: string): string {
  const cleaned: string = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad: string = cleaned.length % 4 ? "====".slice(cleaned.length % 4) : "";
  return decodeURIComponent(escape(atob(cleaned + pad)));
}

export function createSessionToken(userId: number, role: string): string {
  const payload: string = base64UrlEncode(
    JSON.stringify({ userId, role, exp: Math.floor(Date.now() / 1000) + TTL })
  );
  const signature: string = hmacSha256(secret(), payload);
  return `${payload}.${signature}`;
}

export function verifySessionToken(token: string | undefined): SessionUser | null {
  if (!token) return null;
  const parts: Array<string> = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, signature] = parts;
  if (!payload || !signature) return null;

  const expectedSig: string = hmacSha256(secret(), payload);
  if (signature !== expectedSig) return null;

  try {
    const data: SessionUser = JSON.parse(base64UrlDecode(payload));
    if (!data.userId || !data.exp || data.exp < Math.floor(Date.now() / 1000)) return null;
    return data;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  return verifySessionToken(store.get(COOKIE)?.value);
}

export const sessionCookieName: string = COOKIE;
export const sessionMaxAge: number = TTL;
