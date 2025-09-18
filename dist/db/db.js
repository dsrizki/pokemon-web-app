"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initDB = void 0;
const sqlite3_1 = __importDefault(require("sqlite3"));
const sqlite_1 = require("sqlite");
let db = null;
const initDB = async () => {
    if (db)
        return db;
    db = await (0, sqlite_1.open)({
        filename: './pokemon-web-app.sqlite',
        driver: sqlite3_1.default.Database,
    });
    return db;
};
exports.initDB = initDB;
//# sourceMappingURL=db.js.map