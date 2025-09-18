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

export default class AuthValidator {
    loginValidator = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        const schema = Joi.object({
            username: Joi.string().required(),
            password: Joi.string()
                .pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$/)
                .message(
                    'Password must be at least 8 characters, alphanumeric, at least 1 lowercase and at least 1 uppercase'
                )
                .required(),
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

    registerValidator = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        const schema = Joi.object({
            name: Joi.string().required(),
            username: Joi.string().required(),
            password: Joi.string()
                .pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$/)
                .required(),
        }).messages({
            'string.pattern.base':
                'Password must be at least 8 characters, alphanumeric, at least 1 lowercase, and at least 1 uppercase',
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
