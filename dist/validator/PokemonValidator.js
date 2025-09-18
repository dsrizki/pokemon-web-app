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
class PokemonValidator {
    addFavoriteValidator = async (req, res, next) => {
        const schema = joi_1.default.object({
            name: joi_1.default.string().required(),
        });
        const { error, value } = schema.validate(req.body, options);
        if (error) {
            const errorMessage = getErrorMessage(error);
            return next(new ApiError_1.default(http_status_1.default.UNPROCESSABLE_ENTITY, errorMessage));
        }
        req.body = value;
        return next();
    };
    createTeamValidator = async (req, res, next) => {
        const schema = joi_1.default.object({
            pokemon_name: joi_1.default.string().required(),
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
exports.default = PokemonValidator;
//# sourceMappingURL=PokemonValidator.js.map