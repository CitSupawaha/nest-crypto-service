import { Test, TestingModule } from '@nestjs/testing';
import { CryptoService } from './crypto.service';
import * as crypto from 'crypto';

describe('CryptoService', () => {
  let service: CryptoService;

  beforeEach(async () => {
    // Generate temporary keys for testing
    const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
      modulusLength: 2048,
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    });
    process.env.RSA_PRIVATE_KEY = privateKey;
    process.env.RSA_PUBLIC_KEY = publicKey;

    const module: TestingModule = await Test.createTestingModule({
      providers: [CryptoService],
    }).compile();

    service = module.get<CryptoService>(CryptoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should successfully encrypt and decrypt data', () => {
    const payload = 'This is a secret message to encrypt with AES and RSA';

    // Encrypt
    const encryptResult = service.encryptData(payload);
    expect(encryptResult.successful).toBe(true);
    expect(encryptResult.data).toBeDefined();
    expect(encryptResult.data.data1).toBeDefined();
    expect(encryptResult.data.data2).toBeDefined();

    // Decrypt
    const decryptResult = service.decryptData(
      encryptResult.data.data1,
      encryptResult.data.data2,
    );
    expect(decryptResult.successful).toBe(true);
    expect(decryptResult.data).toBeDefined();
    expect(decryptResult.data.payload).toBe(payload);
  });
});
