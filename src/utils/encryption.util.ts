import * as crypto from 'crypto';
import Logger from './logger.util';
import { secrets } from '../config/secrets.config';

/**
 * Encryption utility for sensitive data
 * Uses AES-256-CBC encryption
 */
export class EncryptionUtil {
    private algorithm = 'aes-256-cbc';
    private key: Buffer;

    constructor(encryptionKey?: string) {
        const keyString = encryptionKey || secrets.encryptionKey;

        if (!keyString) {
            Logger.warn('No encryption key provided, using default (INSECURE)');
            this.key = crypto.scryptSync('default-key', 'salt', 32);
        } else {
            // Ensure key is 32 bytes for AES-256
            this.key = crypto.scryptSync(keyString, 'salt', 32);
        }
    }

    /**
     * Encrypt data
     */
    encrypt(text: string): string {
        try {
            const iv = crypto.randomBytes(16);
            const cipher = crypto.createCipheriv(this.algorithm, this.key, iv);

            let encrypted = cipher.update(text, 'utf8', 'hex');
            encrypted += cipher.final('hex');

            // Return IV + encrypted data
            return iv.toString('hex') + ':' + encrypted;
        } catch (error) {
            Logger.error('Encryption failed', error);
            throw error;
        }
    }

    /**
     * Decrypt data
     */
    decrypt(encryptedText: string): string {
        try {
            const parts = encryptedText.split(':');
            const iv = Buffer.from(parts[0], 'hex');
            const encrypted = parts[1];

            const decipher = crypto.createDecipheriv(this.algorithm, this.key, iv);

            let decrypted = decipher.update(encrypted, 'hex', 'utf8');
            decrypted += decipher.final('utf8');

            return decrypted;
        } catch (error) {
            Logger.error('Decryption failed', error);
            throw error;
        }
    }

    /**
     * Hash data (one-way)
     */
    hash(text: string): string {
        return crypto.createHash('sha256').update(text).digest('hex');
    }

    /**
     * Generate random string
     */
    static generateRandomString(length: number = 32): string {
        return crypto.randomBytes(length).toString('hex');
    }

    /**
     * Generate encryption key
     */
    static generateEncryptionKey(): string {
        return crypto.randomBytes(32).toString('hex');
    }

    /**
     * Encrypt object
     */
    encryptObject<T extends Record<string, any>>(obj: T): string {
        const jsonString = JSON.stringify(obj);
        return this.encrypt(jsonString);
    }

    /**
     * Decrypt object
     */
    decryptObject<T extends Record<string, any>>(encryptedText: string): T {
        const jsonString = this.decrypt(encryptedText);
        return JSON.parse(jsonString) as T;
    }
}

export default EncryptionUtil;
