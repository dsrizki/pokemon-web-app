"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = __importDefault(require("http-status"));
const responseHandler_1 = __importDefault(require("../helper/responseHandler"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const db_1 = require("../db/db");
class UserService {
    constructor() { }
    updateUser = async (reqBody, userId) => {
        try {
            const { name, password } = reqBody;
            let hashedPassword;
            if (password) {
                hashedPassword = await bcrypt_1.default.hash(password, 8);
            }
            const db = await (0, db_1.initDB)();
            const update = await db.prepare(`UPDATE users 
                    SET name = COALESCE(?, name), 
                        password = COALESCE(?, password), 
                        updated_at = CURRENT_TIMESTAMP
                    WHERE id = ?`);
            await update.run(name || null, hashedPassword || null, userId);
            return responseHandler_1.default.returnApiResponse(http_status_1.default.OK, 'Update Successfully');
        }
        catch (error) {
            return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_GATEWAY, error.message);
        }
    };
    getUser = async (userId) => {
        try {
            const db = await (0, db_1.initDB)();
            const select = await db.prepare(`
                SELECT id, name, username, created_at, updated_at 
                FROM users WHERE id = ?
            `);
            const user = await select.get(userId);
            if (!user) {
                return responseHandler_1.default.returnApiResponse(http_status_1.default.NOT_FOUND, 'User not found');
            }
            return responseHandler_1.default.returnApiResponse(http_status_1.default.OK, 'User retrieved', user);
        }
        catch (error) {
            return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_GATEWAY, error.message);
        }
    };
}
exports.default = UserService;
//# sourceMappingURL=UserService.js.map