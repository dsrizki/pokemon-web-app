"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = __importDefault(require("http-status"));
const responseHandler_1 = __importDefault(require("../helper/responseHandler"));
const uuid_1 = require("uuid");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const db_1 = require("../db/db");
class AuthService {
    constructor() { }
    register = async (reqBody) => {
        try {
            const { name, username, password } = reqBody;
            const db = await (0, db_1.initDB)();
            const usernameExists = await db.get('SELECT id FROM users WHERE username = ? AND deleted_at IS NULL', [username]);
            if (usernameExists) {
                return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_REQUEST, 'Username already taken');
            }
            const hashedPassword = await bcrypt_1.default.hash(password, 8);
            const id = (0, uuid_1.v4)();
            await db.run('INSERT INTO users (id, name, username, password) VALUES (?, ?, ?, ?)', [id, name, username, hashedPassword]);
            return responseHandler_1.default.returnApiResponse(http_status_1.default.CREATED, 'Register Successfully', { id, name, username });
        }
        catch (error) {
            return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_GATEWAY, error.message);
        }
    };
    login = async (reqBody) => {
        try {
            const { username, password } = reqBody;
            const db = await (0, db_1.initDB)();
            const user = await db.get('SELECT * FROM users WHERE username = ? AND deleted_at IS NULL', [username]);
            if (!user) {
                return responseHandler_1.default.returnApiResponse(http_status_1.default.UNAUTHORIZED, 'Wrong username or password');
            }
            const valid = await bcrypt_1.default.compare(password, user.password);
            if (!valid) {
                return responseHandler_1.default.returnApiResponse(http_status_1.default.UNAUTHORIZED, 'Wrong username or password');
            }
            const accessToken = jsonwebtoken_1.default.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET || 'cihuy', { expiresIn: '15m' });
            return responseHandler_1.default.returnApiResponse(http_status_1.default.OK, 'Login successfully', { accessToken });
        }
        catch (error) {
            return responseHandler_1.default.returnApiResponse(http_status_1.default.BAD_GATEWAY, error.message);
        }
    };
}
exports.default = AuthService;
//# sourceMappingURL=AuthService.js.map