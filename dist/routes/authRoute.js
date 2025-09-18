"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const AuthController_1 = __importDefault(require("../controllers/AuthController"));
const AuthValidator_1 = __importDefault(require("../validator/AuthValidator"));
const router = (0, express_1.Router)();
const authController = new AuthController_1.default();
const authValidator = new AuthValidator_1.default();
router.post('/login', authValidator.loginValidator, authController.login);
router.post('/register', authValidator.registerValidator, authController.register);
exports.default = router;
//# sourceMappingURL=authRoute.js.map