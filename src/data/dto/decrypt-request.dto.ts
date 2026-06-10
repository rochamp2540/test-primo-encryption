// src/crypto/dto/decrypt-request.dto.ts
import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class DecryptRequestDto {
    @ApiProperty({ description: 'Encrypted AES key (using RSA Private/Public Key)' })
    @IsString()
    @IsNotEmpty()
    data1: string;

    @ApiProperty({ description: 'Encrypted payload (using AES)' })
    @IsString()
    @IsNotEmpty()
    data2: string;
}