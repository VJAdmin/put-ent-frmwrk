import * as dotenv from 'dotenv';

dotenv.config();

/**
 * Secrets configuration for managing sensitive data
 */
export interface Secrets {
    testUser: {
        email: string;
        password: string;
    };
    adminUser: {
        email: string;
        password: string;
    };
    database: {
        host: string;
        port: number;
        name: string;
        user: string;
        password: string;
    };
    apiKey: string;
    encryptionKey: string;
}

/**
 * Get secrets from environment variables
 */
export const getSecrets = (): Secrets => {
    return {
        testUser: {
            email: process.env.TEST_USER_EMAIL || '',
            password: process.env.TEST_USER_PASSWORD || '',
        },
        adminUser: {
            email: process.env.ADMIN_USER_EMAIL || '',
            password: process.env.ADMIN_USER_PASSWORD || '',
        },
        database: {
            host: process.env.DB_HOST || 'localhost',
            port: parseInt(process.env.DB_PORT || '5432'),
            name: process.env.DB_NAME || '',
            user: process.env.DB_USER || '',
            password: process.env.DB_PASSWORD || '',
        },
        apiKey: process.env.API_KEY || '',
        encryptionKey: process.env.ENCRYPTION_KEY || '',
    };
};

/**
 * Validate that required secrets are present
 */
export const validateSecrets = (): void => {
    const secrets = getSecrets();
    const warnings: string[] = [];

    if (!secrets.testUser.email || !secrets.testUser.password) {
        warnings.push('Test user credentials not configured');
    }

    if (!secrets.encryptionKey) {
        warnings.push('Encryption key not configured');
    }

    if (warnings.length > 0) {
        console.warn('⚠️  Security Warning:');
        warnings.forEach((warning) => console.warn(`   - ${warning}`));
        console.warn('   Please configure these in your .env file');
    }
};

// Validate on import
validateSecrets();

export const secrets = getSecrets();
export default secrets;
