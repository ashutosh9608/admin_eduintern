// src/feature/auth/utils/jwt.ts

export interface DecodedToken {
  sub?: string;
  id?: string;
  email?: string;
  role?: string;
  name?: string;
  fullName?: string;
  exp?: number;
  [key: string]: any;
}

function base64Decode(str: string): string {
  // Replace base64url chars
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4 !== 0) {
    base64 += "=";
  }

  // Use global atob if available
  if (typeof globalThis.atob === "function") {
    try {
      return globalThis.atob(base64);
    } catch {
      // Fallback to manual decode
    }
  }

  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
  let output = "";
  for (let i = 0; i < base64.length; i += 4) {
    const enc1 = chars.indexOf(base64.charAt(i));
    const enc2 = chars.indexOf(base64.charAt(i + 1));
    const enc3 = chars.indexOf(base64.charAt(i + 2));
    const enc4 = chars.indexOf(base64.charAt(i + 3));

    if (enc1 === -1 || enc2 === -1) break;

    const chr1 = (enc1 << 2) | (enc2 >> 4);
    const chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
    const chr3 = ((enc3 & 3) << 6) | enc4;

    output += String.fromCharCode(chr1);
    if (enc3 !== 64 && enc3 !== -1) output += String.fromCharCode(chr2);
    if (enc4 !== 64 && enc4 !== -1) output += String.fromCharCode(chr3);
  }

  return output;
}

export function decodeJwt(token: string): DecodedToken | null {
  try {
    if (!token || typeof token !== "string") return null;

    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const rawDecoded = base64Decode(parts[1]);

    // Attempt direct parse first
    try {
      return JSON.parse(rawDecoded);
    } catch {
      // Try UTF-8 decode
      const utf8Str = decodeURIComponent(
        rawDecoded
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );
      return JSON.parse(utf8Str);
    }
  } catch (err) {
    console.error("JWT Decode error:", err);
    return null;
  }
}

export function isTokenValid(token: string): boolean {
  try {
    const decoded = decodeJwt(token);
    if (!decoded) return false;
    if (!decoded.exp) return true; // If no exp specified, consider valid
    // Give 30 second grace window
    return decoded.exp * 1000 > Date.now() - 30000;
  } catch {
    return false;
  }
}
