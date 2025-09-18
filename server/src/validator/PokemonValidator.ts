import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import httpStatus from 'http-status';
import ApiError from '../helper/ApiError';

const options = {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: true,
};

const getErrorMessage = (error: Joi.ValidationError) => {
    const errorMessage: string = error.details
        .map((detail) => detail.message.replace(/"/g, ''))
        .join(', ');

    return errorMessage;
};

export interface UserRegisterRequest {
    name: string;
    username: string;
    password: string;
}

export interface UserLoginRequest {
    username: string;
    password: string;
}

export default class PokemonValidator {
    addFavoriteValidator = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        const schema = Joi.object({
            name: Joi.string().required(),
        });

        const { error, value } = schema.validate(req.body, options);

        if (error) {
            const errorMessage: string = getErrorMessage(error);

            return next(
                new ApiError(httpStatus.UNPROCESSABLE_ENTITY, errorMessage)
            );
        }

        req.body = value;

        return next();
    };

    createTeamValidator = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        const schema = Joi.object({
            pokemon_name: Joi.string().required(),
        });

        const { error, value } = schema.validate(req.body, options);

        if (error) {
            const errorMessage: string = getErrorMessage(error);

            return next(
                new ApiError(httpStatus.UNPROCESSABLE_ENTITY, errorMessage)
            );
        }

        req.body = value;

        return next();
    };
}
