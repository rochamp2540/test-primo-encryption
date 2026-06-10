// src/crypto/dto/crypto-response.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class DataResponseDto<T> {
    @ApiProperty()
    successful: boolean;

    @ApiProperty()
    error_code: string;

    @ApiProperty({ nullable: true })
    data: T | null;
}