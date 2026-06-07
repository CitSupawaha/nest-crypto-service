import { Injectable } from '@nestjs/common';
import * as crypto from 'crypto';

@Injectable()
export class CryptoService {
  private getPrivateKey() {
    let key = process.env.RSA_PRIVATE_KEY;
    if (!key) throw new Error('RSA_PRIVATE_KEY is not set');
    key = key.replace(/\\n/g, '\n');
    return key;
  }

  private getPublicKey() {
    let key = process.env.RSA_PUBLIC_KEY;
    if (!key) throw new Error('RSA_PUBLIC_KEY is not set');
    key = key.replace(/\\n/g, '\n');
    return key;
  }

  encryptData(payload: string) {
    try {
      // 1. Create AES key by Generate random string
      const aesKeyBuffer = crypto.randomBytes(32);
      const iv = crypto.randomBytes(16);

      // 2. For data2, encrypt payload with AES key
      const cipher = crypto.createCipheriv('aes-256-cbc', aesKeyBuffer, iv);
      let encrypted = cipher.update(payload, 'utf8', 'base64');
      encrypted += cipher.final('base64');
      const data2 = iv.toString('base64') + ':' + encrypted;

      // 3. For data1, encrypt key with private key
      const data1Buffer = crypto.privateEncrypt(
        {
          key: this.getPrivateKey(),
          padding: crypto.constants.RSA_PKCS1_PADDING,
        },
        aesKeyBuffer,
      );
      const data1 = data1Buffer.toString('base64');

      return {
        successful: true,
        error_code: null,
        data: {
          data1,
          data2,
        },
      };
    } catch (error) {
      console.error(error);
      return {
        successful: false,
        error_code: 'ENCRYPTION_FAILED',
        data: null,
      };
    }
  }

  decryptData(data1: string, data2: string) {
    try {
      // 1. Get AES Key, Decrypt data1 with public key
      const aesKeyBuffer = crypto.publicDecrypt(
        {
          key: this.getPublicKey(),
          padding: crypto.constants.RSA_PKCS1_PADDING,
        },
        Buffer.from(data1, 'base64'),
      );

      // 2. Get Payload, Decrypt data2 with AES key
      const parts = data2.split(':');
      if (parts.length !== 2) throw new Error('Invalid data2 format');
      const iv = Buffer.from(parts[0], 'base64');
      const encryptedText = parts[1];

      const decipher = crypto.createDecipheriv('aes-256-cbc', aesKeyBuffer, iv);
      let decrypted = decipher.update(encryptedText, 'base64', 'utf8');
      decrypted += decipher.final('utf8');

      return {
        successful: true,
        error_code: null,
        data: {
          payload: decrypted,
        },
      };
    } catch (error) {
      console.error(error);
      return {
        successful: false,
        error_code: 'DECRYPTION_FAILED',
        data: null,
      };
    }
  }
}
