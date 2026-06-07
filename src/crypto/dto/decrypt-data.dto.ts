import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class DecryptDataDto {
  @ApiProperty({ description: 'Encrypted AES key (using private key)' })
  @IsString()
  @IsNotEmpty()
  data1: string;

  @ApiProperty({ description: 'Encrypted payload (using AES key)' })
  @IsString()
  @IsNotEmpty()
  data2: string;
}
