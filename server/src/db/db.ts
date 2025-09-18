import sqlite3 from 'sqlite3';
import { Database, open } from 'sqlite';

let db: Database | null = null;

export const initDB = async () => {
    if (db) return db;

    db = await open({
        filename: './pokemon-web-app.sqlite',
        driver: sqlite3.Database,
    });

    return db;
};
