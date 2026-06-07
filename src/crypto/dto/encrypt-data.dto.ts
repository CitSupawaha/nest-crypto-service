import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class EncryptDataDto {
  @ApiProperty({ description: 'Payload to encrypt', maxLength: 2000 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  payload: string;
}
