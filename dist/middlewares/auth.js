"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const ApiError_1 = __importDefault(require("../helper/ApiError"));
const http_status_1 = __importDefault(require("http-status"));
const JWT_SECRET = process.env.JWT_SECRET || 'cihuy';
const auth = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return next(new ApiError_1.default(http_status_1.default.UNAUTHORIZED, 'Unauthenticated'));
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        req.user = decoded;
        return next();
    }
    catch (e) {
        return next(new ApiError_1.default(http_status_1.default.UNAUTHORIZED, 'Unauthenticated'));
    }
};
exports.auth = auth;
//# sourceMappingURL=auth.js.map