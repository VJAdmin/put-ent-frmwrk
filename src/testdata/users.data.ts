import { secrets } from '../config/secrets.config';
import config from '../config/environment.config';

/**
 * User interface
 */
export interface User {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
    role?: 'user' | 'admin' | 'guest';
}

/**
 * Test users data
 */
export class TestUsers {
    /**
     * Standard test user
     */
    static get testUser(): User {
        return {
            email: secrets.testUser.email,
            password: secrets.testUser.password,
            firstName: 'Test',
            lastName: 'User',
            role: 'user',
        };
    }

    /**
     * Admin user
     */
    static get adminUser(): User {
        return {
            email: secrets.adminUser.email,
            password: secrets.adminUser.password,
            firstName: 'Admin',
            lastName: 'User',
            role: 'admin',
        };
    }

    /**
     * Invalid user for negative testing
     */
    static get invalidUser(): User {
        return {
            email: 'invalid@example.com',
            password: 'WrongPassword123!',
            role: 'user',
        };
    }

    /**
     * Get user by environment
     */
    static getUserByEnvironment(role: 'user' | 'admin' = 'user'): User {
        const env = config.env;

        // You can customize users based on environment
        if (env === 'production') {
            // Use different users for production
            return role === 'admin' ? this.adminUser : this.testUser;
        }

        return role === 'admin' ? this.adminUser : this.testUser;
    }
}

export default TestUsers;
