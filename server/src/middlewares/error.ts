import { NextFunction, Request, Response } from 'express';

export const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    let { statusCode, message } = err;

    res.status(statusCode).send({
        code: statusCode,
        message,
    });
};
