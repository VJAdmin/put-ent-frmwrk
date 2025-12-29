import { Pool as PgPool, PoolConfig as PgPoolConfig } from 'pg';
import { createPool, Pool as MySqlPool, PoolOptions as MySqlPoolOptions } from 'mysql2/promise';
import Logger from './logger.util';
import { secrets } from '../config/secrets.config';

/**
 * Database type
 */
export type DatabaseType = 'postgres' | 'mysql';

/**
 * Database utility for PostgreSQL
 */
export class PostgresUtil {
    private pool: PgPool;

    constructor(config?: PgPoolConfig) {
        const defaultConfig: PgPoolConfig = {
            host: secrets.database.host,
            port: secrets.database.port,
            database: secrets.database.name,
            user: secrets.database.user,
            password: secrets.database.password,
            max: 10,
            idleTimeoutMillis: 30000,
            connectionTimeoutMillis: 2000,
        };

        this.pool = new PgPool(config || defaultConfig);
        Logger.info('PostgreSQL connection pool created');
    }

    /**
     * Execute a query
     */
    async query<T = any>(sql: string, params?: any[]): Promise<T[]> {
        Logger.dbQuery(sql);
        try {
            const result = await this.pool.query(sql, params);
            Logger.info(`Query executed successfully, rows returned: ${result.rows.length}`);
            return result.rows as T[];
        } catch (error) {
            Logger.error('Database query failed', error);
            throw error;
        }
    }

    /**
     * Execute a query and return single row
     */
    async queryOne<T = any>(sql: string, params?: any[]): Promise<T | null> {
        const results = await this.query<T>(sql, params);
        return results.length > 0 ? results[0] : null;
    }

    /**
     * Execute a query and return count
     */
    async count(table: string, where?: string, params?: any[]): Promise<number> {
        const sql = where
            ? `SELECT COUNT(*) as count FROM ${table} WHERE ${where}`
            : `SELECT COUNT(*) as count FROM ${table}`;

        const result = await this.queryOne<{ count: string }>(sql, params);
        return result ? parseInt(result.count) : 0;
    }

    /**
     * Insert data
     */
    async insert<T = any>(table: string, data: Record<string, any>): Promise<T> {
        const keys = Object.keys(data);
        const values = Object.values(data);
        const placeholders = keys.map((_, i) => `$${i + 1}`).join(', ');

        const sql = `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders}) RETURNING *`;
        const results = await this.query<T>(sql, values);
        return results[0];
    }

    /**
     * Update data
     */
    async update<T = any>(
        table: string,
        data: Record<string, any>,
        where: string,
        whereParams: any[]
    ): Promise<T[]> {
        const keys = Object.keys(data);
        const values = Object.values(data);
        const setClause = keys.map((key, i) => `${key} = $${i + 1}`).join(', ');
        const whereClause = where.replace(/\?/g, () => `$${values.length + whereParams.indexOf(whereParams[0]) + 1}`);

        const sql = `UPDATE ${table} SET ${setClause} WHERE ${whereClause} RETURNING *`;
        return await this.query<T>(sql, [...values, ...whereParams]);
    }

    /**
     * Delete data
     */
    async delete(table: string, where: string, params: any[]): Promise<number> {
        const sql = `DELETE FROM ${table} WHERE ${where}`;
        const result = await this.pool.query(sql, params);
        Logger.info(`Deleted ${result.rowCount} rows from ${table}`);
        return result.rowCount || 0;
    }

    /**
     * Close connection pool
     */
    async close(): Promise<void> {
        await this.pool.end();
        Logger.info('PostgreSQL connection pool closed');
    }
}

/**
 * Database utility for MySQL
 */
export class MySqlUtil {
    private pool: MySqlPool;

    constructor(config?: MySqlPoolOptions) {
        const defaultConfig: MySqlPoolOptions = {
            host: secrets.database.host,
            port: secrets.database.port,
            database: secrets.database.name,
            user: secrets.database.user,
            password: secrets.database.password,
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0,
        };

        this.pool = createPool(config || defaultConfig);
        Logger.info('MySQL connection pool created');
    }

    /**
     * Execute a query
     */
    async query<T = any>(sql: string, params?: any[]): Promise<T[]> {
        Logger.dbQuery(sql);
        try {
            const [rows] = await this.pool.query(sql, params);
            Logger.info(`Query executed successfully, rows returned: ${(rows as any[]).length}`);
            return rows as T[];
        } catch (error) {
            Logger.error('Database query failed', error);
            throw error;
        }
    }

    /**
     * Execute a query and return single row
     */
    async queryOne<T = any>(sql: string, params?: any[]): Promise<T | null> {
        const results = await this.query<T>(sql, params);
        return results.length > 0 ? results[0] : null;
    }

    /**
     * Execute a query and return count
     */
    async count(table: string, where?: string, params?: any[]): Promise<number> {
        const sql = where
            ? `SELECT COUNT(*) as count FROM ${table} WHERE ${where}`
            : `SELECT COUNT(*) as count FROM ${table}`;

        const result = await this.queryOne<{ count: number }>(sql, params);
        return result?.count || 0;
    }

    /**
     * Insert data
     */
    async insert<T = any>(table: string, data: Record<string, any>): Promise<T> {
        const keys = Object.keys(data);
        const values = Object.values(data);
        const placeholders = keys.map(() => '?').join(', ');

        const sql = `INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders})`;
        const [result] = await this.pool.query(sql, values);

        // Fetch the inserted row
        const insertId = (result as any).insertId;
        const inserted = await this.queryOne<T>(`SELECT * FROM ${table} WHERE id = ?`, [insertId]);
        return inserted!;
    }

    /**
     * Update data
     */
    async update<T = any>(
        table: string,
        data: Record<string, any>,
        where: string,
        whereParams: any[]
    ): Promise<T[]> {
        const keys = Object.keys(data);
        const values = Object.values(data);
        const setClause = keys.map((key) => `${key} = ?`).join(', ');

        const sql = `UPDATE ${table} SET ${setClause} WHERE ${where}`;
        await this.pool.query(sql, [...values, ...whereParams]);

        // Fetch updated rows
        return await this.query<T>(`SELECT * FROM ${table} WHERE ${where}`, whereParams);
    }

    /**
     * Delete data
     */
    async delete(table: string, where: string, params: any[]): Promise<number> {
        const sql = `DELETE FROM ${table} WHERE ${where}`;
        const [result] = await this.pool.query(sql, params);
        const affectedRows = (result as any).affectedRows;
        Logger.info(`Deleted ${affectedRows} rows from ${table}`);
        return affectedRows;
    }

    /**
     * Close connection pool
     */
    async close(): Promise<void> {
        await this.pool.end();
        Logger.info('MySQL connection pool closed');
    }
}

/**
 * Factory function to create database utility based on type
 */
export function createDatabaseUtil(type: DatabaseType = 'postgres'): PostgresUtil | MySqlUtil {
    if (type === 'postgres') {
        return new PostgresUtil();
    } else {
        return new MySqlUtil();
    }
}

export default { PostgresUtil, MySqlUtil, createDatabaseUtil };
