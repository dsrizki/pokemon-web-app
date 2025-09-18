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

export interface UserUpdateRequest {
    name?: string;
    password?: string;
}

export default class UserValidator {
    userUpdateValidator = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        const schema = Joi.object({
            name: Joi.string().optional(),
            password: Joi.string()
                .pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$/)
                .message(
                    'Password must be at least 8 characters, alphanumeric, at least 1 lowercase and at least 1 uppercase'
                )
                .optional(),
        });

        const { error, value } = schema.validate(req.body, options);

        if (error) {
            const errorMessage: string = getErrorMessage(error);

            return next(
                new ApiError(httpStatus.UNPROCESSABLE_ENTITY, errorMessage)
            );
        }

        if (!value.name && !value.password) {
            return next(
                new ApiError(
                    httpStatus.UNPROCESSABLE_ENTITY,
                    'Name or password required'
                )
            );
        }

        req.body = value;

        return next();
    };
}
