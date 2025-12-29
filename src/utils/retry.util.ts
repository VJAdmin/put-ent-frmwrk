import Logger from './logger.util';
import config from '../config/environment.config';

/**
 * Retry options
 */
export interface RetryOptions {
    maxRetries?: number;
    retryDelay?: number;
    exponentialBackoff?: boolean;
    onRetry?: (attempt: number, error: Error) => void;
}

/**
 * Retry utility for custom retry scenarios
 * Note: Test-level retry is configured in playwright.config.ts
 * This utility is for retrying non-test operations like API calls, database queries, etc.
 */
export class RetryUtil {
    /**
     * Retry a function with exponential backoff
     */
    static async retry<T>(
        fn: () => Promise<T>,
        options?: RetryOptions
    ): Promise<T> {
        const maxRetries = options?.maxRetries || config.retry.maxRetries;
        const retryDelay = options?.retryDelay || config.retry.retryDelay;
        const exponentialBackoff = options?.exponentialBackoff ?? true;

        let lastError: Error;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                Logger.debug(`Attempt ${attempt}/${maxRetries}`);
                return await fn();
            } catch (error) {
                lastError = error as Error;

                if (attempt === maxRetries) {
                    Logger.error(`All ${maxRetries} attempts failed`, lastError);
                    throw lastError;
                }

                const delay = exponentialBackoff
                    ? retryDelay * Math.pow(2, attempt - 1)
                    : retryDelay;

                Logger.warn(`Attempt ${attempt} failed, retrying in ${delay}ms...`, lastError.message);

                if (options?.onRetry) {
                    options.onRetry(attempt, lastError);
                }

                await this.sleep(delay);
            }
        }

        throw lastError!;
    }

    /**
     * Retry with condition
     */
    static async retryUntil<T>(
        fn: () => Promise<T>,
        condition: (result: T) => boolean,
        options?: RetryOptions
    ): Promise<T> {
        const maxRetries = options?.maxRetries || config.retry.maxRetries;
        const retryDelay = options?.retryDelay || config.retry.retryDelay;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                const result = await fn();

                if (condition(result)) {
                    Logger.debug(`Condition met on attempt ${attempt}`);
                    return result;
                }

                if (attempt === maxRetries) {
                    throw new Error(`Condition not met after ${maxRetries} attempts`);
                }

                Logger.debug(`Condition not met on attempt ${attempt}, retrying...`);
                await this.sleep(retryDelay);
            } catch (error) {
                if (attempt === maxRetries) {
                    Logger.error(`All ${maxRetries} attempts failed`, error);
                    throw error;
                }

                Logger.warn(`Attempt ${attempt} failed, retrying...`);
                await this.sleep(retryDelay);
            }
        }

        throw new Error('Retry failed');
    }

    /**
     * Sleep utility
     */
    static async sleep(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Retry with timeout
     */
    static async retryWithTimeout<T>(
        fn: () => Promise<T>,
        timeoutMs: number,
        options?: RetryOptions
    ): Promise<T> {
        return Promise.race([
            this.retry(fn, options),
            new Promise<T>((_, reject) =>
                setTimeout(() => reject(new Error(`Operation timed out after ${timeoutMs}ms`)), timeoutMs)
            ),
        ]);
    }

    /**
     * Retry specific errors only
     */
    static async retryOnError<T>(
        fn: () => Promise<T>,
        retryableErrors: (new (...args: any[]) => Error)[],
        options?: RetryOptions
    ): Promise<T> {
        const maxRetries = options?.maxRetries || config.retry.maxRetries;
        const retryDelay = options?.retryDelay || config.retry.retryDelay;

        let lastError: Error;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                return await fn();
            } catch (error) {
                lastError = error as Error;

                // Check if error is retryable
                const isRetryable = retryableErrors.some(
                    ErrorClass => error instanceof ErrorClass
                );

                if (!isRetryable || attempt === maxRetries) {
                    throw lastError;
                }

                Logger.warn(`Retryable error on attempt ${attempt}, retrying...`, lastError.message);
                await this.sleep(retryDelay);
            }
        }

        throw lastError!;
    }
}

export default RetryUtil;
