"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_status_1 = __importDefault(require("http-status"));
const UserService_1 = __importDefault(require("../service/UserService"));
class UserController {
    userService;
    constructor() {
        this.userService = new UserService_1.default();
    }
    updateUser = async (req, res) => {
        try {
            const user = await this.userService.updateUser(req.body, req['user'].id);
            const { code, message, data } = user.response;
            res.status(user.statusCode).send({ code, message, data });
        }
        catch (e) {
            res.status(http_status_1.default.BAD_GATEWAY).send(e);
        }
    };
    getUser = async (req, res) => {
        try {
            const user = await this.userService.getUser(req['user'].id);
            const { code, message, data } = user.response;
            res.status(user.statusCode).send({ code, message, data });
        }
        catch (e) {
            res.status(http_status_1.default.BAD_GATEWAY).send(e);
        }
    };
}
exports.default = UserController;
//# sourceMappingURL=UserController.js.map