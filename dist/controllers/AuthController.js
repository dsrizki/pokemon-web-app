"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AuthService_1 = __importDefault(require("../service/AuthService"));
const http_status_1 = __importDefault(require("http-status"));
class AuthController {
    authService;
    constructor() {
        this.authService = new AuthService_1.default();
    }
    register = async (req, res) => {
        try {
            const user = await this.authService.register(req.body);
            const { code, message, data } = user.response;
            res.status(user.statusCode).send({ code, message, data });
        }
        catch (e) {
            res.status(http_status_1.default.BAD_GATEWAY).send(e);
        }
    };
    login = async (req, res) => {
        try {
            const user = await this.authService.login(req.body);
            const { code, message, data } = user.response;
            res.status(user.statusCode).send({ code, message, data });
        }
        catch (e) {
            res.status(http_status_1.default.BAD_GATEWAY).send(e);
        }
    };
}
exports.default = AuthController;
//# sourceMappingURL=AuthController.js.map