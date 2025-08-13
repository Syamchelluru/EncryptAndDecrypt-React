import CryptoJS from "crypto-js";

const secretKey = "my secret key"; // Change if needed

export function encryptText(text) {
  return CryptoJS.AES.encrypt(text, secretKey).toString();
}

export function decryptText(cipher) {
  try {
    const bytes = CryptoJS.AES.decrypt(cipher, secretKey);
    const original = bytes.toString(CryptoJS.enc.Utf8);
    return original || "Invalid key or data!";
  } catch {
    return "Invalid key or data!";
  }
}
