import { Request, Response } from 'express';
import AuthService from '../service/AuthService';
import httpStatus from 'http-status';
import {
    UserLoginRequest,
    UserRegisterRequest,
} from '../validator/AuthValidator';

export default class AuthController {
    private authService: AuthService;

    constructor() {
        this.authService = new AuthService();
    }

    register = async (req: Request, res: Response) => {
        try {
            const user = await this.authService.register(
                <UserRegisterRequest>req.body
            );

            const { code, message, data } = user.response;

            res.status(user.statusCode).send({ code, message, data });
        } catch (e) {
            res.status(httpStatus.BAD_GATEWAY).send(e);
        }
    };

    login = async (req: Request, res: Response) => {
        try {
            const user = await this.authService.login(
                <UserLoginRequest>req.body
            );

            const { code, message, data } = user.response;

            res.status(user.statusCode).send({ code, message, data });
        } catch (e) {
            res.status(httpStatus.BAD_GATEWAY).send(e);
        }
    };
}
