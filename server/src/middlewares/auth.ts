import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import ApiError from '../helper/ApiError';
import httpStatus from 'http-status';

const JWT_SECRET = process.env.JWT_SECRET || 'cihuy';

export interface AuthRequest extends Request {
    user?: { id: string; username: string };
}

export const auth = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return next(new ApiError(httpStatus.UNAUTHORIZED, 'Unauthenticated'));
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as {
            id: string;
            username: string;
        };

        req.user = decoded;

        return next();
    } catch (e) {
        return next(new ApiError(httpStatus.UNAUTHORIZED, 'Unauthenticated'));
    }
};
