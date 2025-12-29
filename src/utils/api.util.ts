import { APIRequestContext, APIResponse, request } from '@playwright/test';
import Logger from './logger.util';
import config from '../config/environment.config';

/**
 * API request options
 */
export interface ApiRequestOptions {
    headers?: Record<string, string>;
    params?: Record<string, string | number>;
    data?: any;
    timeout?: number;
}

/**
 * API Utility class for making API requests using Playwright's built-in APIRequestContext
 */
export class ApiUtil {
    private context: APIRequestContext | null = null;
    private baseURL: string;
    private defaultHeaders: Record<string, string>;

    constructor(baseURL?: string, headers?: Record<string, string>) {
        this.baseURL = baseURL || config.apiBaseUrl;
        this.defaultHeaders = headers || {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        };
    }

    /**
     * Initialize API context
     */
    async init(): Promise<void> {
        this.context = await request.newContext({
            baseURL: this.baseURL,
            extraHTTPHeaders: this.defaultHeaders,
            timeout: config.timeout.api,
        });
        Logger.info(`API Context initialized with baseURL: ${this.baseURL}`);
    }

    /**
     * Set authentication token
     */
    setAuthToken(token: string): void {
        this.defaultHeaders['Authorization'] = `Bearer ${token}`;
        Logger.info('Authentication token set');
    }

    /**
     * Set custom header
     */
    setHeader(key: string, value: string): void {
        this.defaultHeaders[key] = value;
    }

    /**
     * GET request
     */
    async get(endpoint: string, options?: ApiRequestOptions): Promise<APIResponse> {
        if (!this.context) await this.init();

        Logger.apiRequest('GET', `${this.baseURL}${endpoint}`);

        const response = await this.context!.get(endpoint, {
            headers: { ...this.defaultHeaders, ...options?.headers },
            params: options?.params,
            timeout: options?.timeout || config.timeout.api,
        });

        Logger.apiResponse(response.status(), endpoint);
        return response;
    }

    /**
     * POST request
     */
    async post(endpoint: string, options?: ApiRequestOptions): Promise<APIResponse> {
        if (!this.context) await this.init();

        Logger.apiRequest('POST', `${this.baseURL}${endpoint}`);

        const response = await this.context!.post(endpoint, {
            headers: { ...this.defaultHeaders, ...options?.headers },
            params: options?.params,
            data: options?.data,
            timeout: options?.timeout || config.timeout.api,
        });

        Logger.apiResponse(response.status(), endpoint);
        return response;
    }

    /**
     * PUT request
     */
    async put(endpoint: string, options?: ApiRequestOptions): Promise<APIResponse> {
        if (!this.context) await this.init();

        Logger.apiRequest('PUT', `${this.baseURL}${endpoint}`);

        const response = await this.context!.put(endpoint, {
            headers: { ...this.defaultHeaders, ...options?.headers },
            params: options?.params,
            data: options?.data,
            timeout: options?.timeout || config.timeout.api,
        });

        Logger.apiResponse(response.status(), endpoint);
        return response;
    }

    /**
     * PATCH request
     */
    async patch(endpoint: string, options?: ApiRequestOptions): Promise<APIResponse> {
        if (!this.context) await this.init();

        Logger.apiRequest('PATCH', `${this.baseURL}${endpoint}`);

        const response = await this.context!.patch(endpoint, {
            headers: { ...this.defaultHeaders, ...options?.headers },
            params: options?.params,
            data: options?.data,
            timeout: options?.timeout || config.timeout.api,
        });

        Logger.apiResponse(response.status(), endpoint);
        return response;
    }

    /**
     * DELETE request
     */
    async delete(endpoint: string, options?: ApiRequestOptions): Promise<APIResponse> {
        if (!this.context) await this.init();

        Logger.apiRequest('DELETE', `${this.baseURL}${endpoint}`);

        const response = await this.context!.delete(endpoint, {
            headers: { ...this.defaultHeaders, ...options?.headers },
            params: options?.params,
            timeout: options?.timeout || config.timeout.api,
        });

        Logger.apiResponse(response.status(), endpoint);
        return response;
    }

    /**
     * Parse JSON response
     */
    async parseJson<T = any>(response: APIResponse): Promise<T> {
        try {
            return await response.json();
        } catch (error) {
            Logger.error('Failed to parse JSON response', error);
            throw error;
        }
    }

    /**
     * Validate response status
     */
    validateStatus(response: APIResponse, expectedStatus: number): void {
        if (response.status() !== expectedStatus) {
            const error = `Expected status ${expectedStatus}, but got ${response.status()}`;
            Logger.error(error);
            throw new Error(error);
        }
    }

    /**
     * Dispose API context
     */
    async dispose(): Promise<void> {
        if (this.context) {
            await this.context.dispose();
            Logger.info('API Context disposed');
        }
    }
}

export default ApiUtil;
