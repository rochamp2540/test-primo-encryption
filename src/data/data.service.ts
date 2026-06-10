import { Injectable as NestInjectable, BadRequestException } from '@nestjs/common';
import * as crypto from 'crypto';

@NestInjectable()
export class DataService {
    private readonly privateKey = process.env.PRIVATE_KEY || `-----BEGIN RSA PRIVATE KEY-----
MIICWwIBAAKBgH4wphcwpfpZ2uj9oyClED73qn6TOi2GHakU2/cvt41qXqkbPxcb
Keq9BoNZ6cNHZZ49q9BGYUeh1qc7CC6m0xPNnxxH3L+Gl79qHMaBWsAPO0jXb+ZM
KkFB8JYiqgFvWXe8AbpfWEE1rEjS7WdDuglrPk/FjYrymC5MwfjEuEXBAgMBAAEC
gYA5KOQzIPAuBMGqRCm+QcaoHxt1lk8GC/gnfLFeuJiWUBZs11CusLk+AT2QBgxj
TlXzZdAL2bV68w3+VjkQmLSHXVYo8z/q2OekDAHfXWjCt4gvZkvFfEyvmpD81C/8
Vwn3FkaHSK4eO+FAHrp8yefT3qUV/4Vg3xHyHtHlrD+igQJBAOoEUx1Jz5hwsBEr
ZqQ7FSMZMMxMprvpfO7/+AJ8EF2tcD4ww9DfjunAgxq96QF3YhxuiAkba4PEVMmK
GTMCtAkCQQCKC0lne8ppGoNWeirVuTxL4byT2JZMif/Q5Bn3teWOaxNE6820a6Hp
aNTqF/jiCHI788UBfd1fULWC1rLLUiH5AkEA32s7ksXKXaaQYgQGnZsOxhChxxsT
QGpdbayRsoWR9m3EsItMGBmnzsGOKbTQRSceUzivxcoY7pc9v6CKCGp3SQJAaWoh
DdMsSIKklN8J4tdnQhMJrGUSsTQYk+38Hnta5xzBRDpFhWdD5zfUj0brGcCVa07F
vFPfPrAlS9qkAjugEQJAfHXsWlsft/86NQpUtyTfibl+TpNjoGt4S/uYPK5E8zp5
qGNZpnPC69TPq+bAoa718VmcGBtX9sSI/miZdUB9rQ==
-----END RSA PRIVATE KEY-----`;
    private readonly publicKey = process.env.PUBLIC_KEY || `-----BEGIN PUBLIC KEY-----
MIGeMA0GCSqGSIb3DQEBAQUAA4GMADCBiAKBgH4wphcwpfpZ2uj9oyClED73qn6T
Oi2GHakU2/cvt41qXqkbPxcbKeq9BoNZ6cNHZZ49q9BGYUeh1qc7CC6m0xPNnxxH
3L+Gl79qHMaBWsAPO0jXb+ZMKkFB8JYiqgFvWXe8AbpfWEE1rEjS7WdDuglrPk/F
jYrymC5MwfjEuEXBAgMBAAE=
-----END PUBLIC KEY-----`;

    encryptData(payload: string) {
        try {
            const aesKey = crypto.randomBytes(32);
            const iv = crypto.randomBytes(16); // แนะนำให้ใช้ IV เพื่อความปลอดภัยของ AES-256-CBC

            const cipher = crypto.createCipheriv('aes-256-cbc', aesKey, iv);
            let encryptedPayload = cipher.update(payload, 'utf8', 'base64');
            encryptedPayload += cipher.final('base64');

            const data2 = `${iv.toString('base64')}:${encryptedPayload}`;

            const bufferKey = Buffer.from(aesKey.toString('base64'), 'utf8');
            const encryptedKey = crypto.privateEncrypt(this.privateKey, bufferKey);
            const data1 = encryptedKey.toString('base64');

            return { data1, data2 };
        } catch (error) {
            throw new BadRequestException('Encryption failed');
        }
    }

    decryptData(data1: string, data2: string): string {
        try {
            const bufferData1 = Buffer.from(data1, 'base64');
            const decryptedKeyBuffer = crypto.publicDecrypt(this.publicKey, bufferData1);
            const aesKeyString = decryptedKeyBuffer.toString('utf8');
            const aesKey = Buffer.from(aesKeyString, 'base64');

            const [ivBase64, encryptedPayload] = data2.split(':');
            const iv = Buffer.from(ivBase64, 'base64');

            const decipher = crypto.createDecipheriv('aes-256-cbc', aesKey, iv);
            let decryptedPayload = decipher.update(encryptedPayload, 'base64', 'utf8');
            decryptedPayload += decipher.final('utf8');

            return decryptedPayload;
        } catch (error) {
            throw new BadRequestException('Decryption failed');
        }
    }
}