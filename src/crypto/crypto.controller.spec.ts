import { Test, TestingModule } from '@nestjs/testing';
import { CryptoController } from './crypto.controller';
import { CryptoService } from './crypto.service';
import * as crypto from 'crypto';

describe('CryptoController', () => {
  let controller: CryptoController;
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
      controllers: [CryptoController],
      providers: [CryptoService],
    }).compile();

    controller = module.get<CryptoController>(CryptoController);
    service = module.get<CryptoService>(CryptoService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('encryptData should return encrypted data', () => {
    const payload = 'Test Payload';
    const result = controller.encryptData({ payload });
    expect(result.successful).toBe(true);
    expect(result.data).toBeDefined();
    expect(result.data.data1).toBeDefined();
    expect(result.data.data2).toBeDefined();
  });

  it('decryptData should decrypt the payload', () => {
    const payload = 'Test Payload 2';
    const encryptResult = controller.encryptData({ payload });

    const decryptResult = controller.decryptData({
      data1: encryptResult.data.data1,
      data2: encryptResult.data.data2,
    });
    expect(decryptResult.successful).toBe(true);
    expect(decryptResult.data.payload).toBe(payload);
  });
});
