// src/crypto/dto/encrypt-request.dto.ts
import { IsNotEmpty, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class EncryptRequestDto {
    @ApiProperty({ example: 'Hello World Secure Message', description: '0 - 2000 characters' })
    @IsString()
    @IsNotEmpty()
    @Length(0, 2000)
    payload: string;
}