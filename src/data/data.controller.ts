// import { Controller } from '@nestjs/common';

// @Controller('data')
// export class DataController {}


// src/crypto/crypto.controller.ts
import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { DataService } from './data.service';
import { EncryptRequestDto } from './dto/encrypt-request.dto';
import { DecryptRequestDto } from './dto/decrypt-request.dto';
import { DataResponseDto } from './dto/data-response.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Crypto Operations')
@Controller()
export class DataController {
    constructor(private readonly cryptoService: DataService) { }

    @Post('get-encrypt-data')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Encrypt payload' })
    @ApiResponse({ status: 200, type: DataResponseDto })
    encrypt(@Body() dto: EncryptRequestDto): DataResponseDto<any> {
        console.log(dto);
        const result = this.cryptoService.encryptData(dto.payload);
        return {
            successful: true,
            error_code: '',
            data: {
                data1: result.data1,
                data2: result.data2,
            },
        };
    }

    @Post('get-decrypt-data')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Decrypt payload' })
    @ApiResponse({ status: 200, type: DataResponseDto })
    decrypt(@Body() dto: DecryptRequestDto): DataResponseDto<any> {
        const decryptedPayload = this.cryptoService.decryptData(dto.data1, dto.data2);
        return {
            successful: true,
            error_code: '',
            data: {
                payload: decryptedPayload,
            },
        };
    }
}