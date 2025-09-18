"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const joi_1 = __importDefault(require("joi"));
const http_status_1 = __importDefault(require("http-status"));
const ApiError_1 = __importDefault(require("../helper/ApiError"));
const options = {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: true,
};
const getErrorMessage = (error) => {
    const errorMessage = error.details
        .map((detail) => detail.message.replace(/"/g, ''))
        .join(', ');
    return errorMessage;
};
class AuthValidator {
    loginValidator = async (req, res, next) => {
        const schema = joi_1.default.object({
            username: joi_1.default.string().required(),
            password: joi_1.default.string()
                .pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$/)
                .message('Password must be at least 8 characters, alphanumeric, at least 1 lowercase and at least 1 uppercase')
                .required(),
        });
        const { error, value } = schema.validate(req.body, options);
        if (error) {
            const errorMessage = getErrorMessage(error);
            return next(new ApiError_1.default(http_status_1.default.UNPROCESSABLE_ENTITY, errorMessage));
        }
        req.body = value;
        return next();
    };
    registerValidator = async (req, res, next) => {
        const schema = joi_1.default.object({
            name: joi_1.default.string().required(),
            username: joi_1.default.string().required(),
            password: joi_1.default.string()
                .pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$/)
                .required(),
        }).messages({
            'string.pattern.base': 'Password must be at least 8 characters, alphanumeric, at least 1 lowercase, and at least 1 uppercase',
        });
        const { error, value } = schema.validate(req.body, options);
        if (error) {
            const errorMessage = getErrorMessage(error);
            return next(new ApiError_1.default(http_status_1.default.UNPROCESSABLE_ENTITY, errorMessage));
        }
        req.body = value;
        return next();
    };
}
exports.default = AuthValidator;
//# sourceMappingURL=AuthValidator.js.map