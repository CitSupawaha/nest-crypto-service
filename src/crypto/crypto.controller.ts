import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CryptoService } from './crypto.service';
import { EncryptDataDto } from './dto/encrypt-data.dto';
import { DecryptDataDto } from './dto/decrypt-data.dto';

@ApiTags('crypto')
@Controller()
export class CryptoController {
  constructor(private readonly cryptoService: CryptoService) {}

  @Post('get-encrypt-data')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Encrypt payload' })
  @ApiResponse({
    status: 200,
    description: 'Successful response',
    schema: {
      example: {
        successful: true,
        error_code: null,
        data: {
          data1: 'string',
          data2: 'string',
        },
      },
    },
  })
  encryptData(@Body() encryptDataDto: EncryptDataDto) {
    return this.cryptoService.encryptData(encryptDataDto.payload);
  }

  @Post('get-decrypt-data')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Decrypt payload' })
  @ApiResponse({
    status: 200,
    description: 'Successful response',
    schema: {
      example: {
        successful: true,
        error_code: null,
        data: {
          payload: 'string',
        },
      },
    },
  })
  decryptData(@Body() decryptDataDto: DecryptDataDto) {
    return this.cryptoService.decryptData(decryptDataDto.data1, decryptDataDto.data2);
  }
}
