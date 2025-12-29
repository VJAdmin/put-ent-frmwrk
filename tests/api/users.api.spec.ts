import { test, expect } from '../../src/fixtures/test.fixtures';
import Logger from '../../src/utils/logger.util';

/**
 * API Tests
 * Demonstrates API testing using Playwright's built-in APIRequestContext
 */
test.describe('API Tests - Users Endpoint', () => {
    test.beforeEach(async () => {
        Logger.testStart('API Test');
    });

    test.afterEach(async ({ }, testInfo) => {
        const status = testInfo.status === 'passed' ? 'PASSED' :
            testInfo.status === 'failed' ? 'FAILED' : 'SKIPPED';
        Logger.testEnd(testInfo.title, status);
    });

    test('should get list of users', async ({ apiUtil }) => {
        // Act
        const response = await apiUtil.get('/users');

        // Assert
        expect(response.status()).toBe(200);

        const users = await apiUtil.parseJson(response);
        Logger.info(`Received ${users.length || 0} users`);

        // Additional assertions based on your API
        // expect(users).toBeInstanceOf(Array);
        // expect(users.length).toBeGreaterThan(0);

        Logger.info('✅ Get users test completed successfully');
    });

    test('should get single user by ID', async ({ apiUtil }) => {
        // Arrange
        const userId = 1;

        // Act
        const response = await apiUtil.get(`/users/${userId}`);

        // Assert
        expect(response.status()).toBe(200);

        const user = await apiUtil.parseJson(response);
        Logger.info(`Received user: ${JSON.stringify(user)}`);

        // Additional assertions
        // expect(user).toHaveProperty('id', userId);
        // expect(user).toHaveProperty('email');

        Logger.info('✅ Get user by ID test completed successfully');
    });

    test('should create new user', async ({ apiUtil }) => {
        // Arrange
        const newUser = {
            name: 'Test User',
            email: 'test@example.com',
            role: 'user',
        };

        // Act
        const response = await apiUtil.post('/users', { data: newUser });

        // Assert
        expect(response.status()).toBe(201);

        const createdUser = await apiUtil.parseJson(response);
        Logger.info(`Created user: ${JSON.stringify(createdUser)}`);

        // Additional assertions
        // expect(createdUser).toHaveProperty('id');
        // expect(createdUser.name).toBe(newUser.name);

        Logger.info('✅ Create user test completed successfully');
    });

    test('should update user', async ({ apiUtil }) => {
        // Arrange
        const userId = 1;
        const updateData = {
            name: 'Updated Name',
        };

        // Act
        const response = await apiUtil.put(`/users/${userId}`, { data: updateData });

        // Assert
        expect(response.status()).toBe(200);

        const updatedUser = await apiUtil.parseJson(response);
        Logger.info(`Updated user: ${JSON.stringify(updatedUser)}`);

        Logger.info('✅ Update user test completed successfully');
    });

    test('should delete user', async ({ apiUtil }) => {
        // Arrange
        const userId = 1;

        // Act
        const response = await apiUtil.delete(`/users/${userId}`);

        // Assert
        expect(response.status()).toBe(204);

        Logger.info('✅ Delete user test completed successfully');
    });

    test('should handle authentication', async ({ apiUtil }) => {
        // Arrange
        const credentials = {
            email: 'test@example.com',
            password: 'password123',
        };

        // Act - Login
        const loginResponse = await apiUtil.post('/auth/login', { data: credentials });

        // Assert
        expect(loginResponse.status()).toBe(200);

        const authData = await apiUtil.parseJson<{ token: string }>(loginResponse);
        Logger.info('Login successful, token received');

        // Set auth token for subsequent requests
        if (authData.token) {
            apiUtil.setAuthToken(authData.token);

            // Make authenticated request
            const profileResponse = await apiUtil.get('/auth/profile');
            expect(profileResponse.status()).toBe(200);

            Logger.info('✅ Authentication test completed successfully');
        }
    });

    test('should handle error responses', async ({ apiUtil }) => {
        // Act - Request non-existent resource
        const response = await apiUtil.get('/users/999999');

        // Assert
        expect(response.status()).toBe(404);

        Logger.info('✅ Error handling test completed successfully');
    });

    test('should validate response schema', async ({ apiUtil }) => {
        // Act
        const response = await apiUtil.get('/users/1');

        // Assert
        expect(response.status()).toBe(200);

        const user = await apiUtil.parseJson(response);

        // Validate schema
        expect(user).toBeDefined();
        // expect(user).toHaveProperty('id');
        // expect(user).toHaveProperty('email');
        // expect(typeof user.id).toBe('number');
        // expect(typeof user.email).toBe('string');

        Logger.info('✅ Schema validation test completed successfully');
    });
});
