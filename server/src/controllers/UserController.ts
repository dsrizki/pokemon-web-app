import { Request, Response } from 'express';
import httpStatus from 'http-status';
import UserService from '../service/UserService';
import { UserUpdateRequest } from '../validator/UserValidator';

export default class UserController {
    private userService: UserService;

    constructor() {
        this.userService = new UserService();
    }

    updateUser = async (req: Request, res: Response) => {
        try {
            const user = await this.userService.updateUser(
                <UserUpdateRequest>req.body,
                <string>req['user'].id
            );

            const { code, message, data } = user.response;

            res.status(user.statusCode).send({ code, message, data });
        } catch (e) {
            res.status(httpStatus.BAD_GATEWAY).send(e);
        }
    };

    getUser = async (req: Request, res: Response) => {
        try {
            const user = await this.userService.getUser(<string>req['user'].id);

            const { code, message, data } = user.response;

            res.status(user.statusCode).send({ code, message, data });
        } catch (e) {
            res.status(httpStatus.BAD_GATEWAY).send(e);
        }
    };
}
