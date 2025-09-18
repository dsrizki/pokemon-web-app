"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const UserController_1 = __importDefault(require("../controllers/UserController"));
const UserValidator_1 = __importDefault(require("../validator/UserValidator"));
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
const userController = new UserController_1.default();
const userValidator = new UserValidator_1.default();
router.use(auth_1.auth);
router.patch('/current', userValidator.userUpdateValidator, userController.updateUser);
router.get('/current', userController.getUser);
// router.delete('/logout');
exports.default = router;
//# sourceMappingURL=userRoute.js.map