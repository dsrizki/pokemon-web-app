import httpStatus from 'http-status';
import responseHandler from '../helper/responseHandler';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { initDB } from '../db/db';
import {
    UserLoginRequest,
    UserRegisterRequest,
} from '../validator/AuthValidator';

export default class AuthService {
    constructor() {}

    register = async (reqBody: UserRegisterRequest) => {
        try {
            const { name, username, password } = reqBody;

            const db = await initDB();

            const usernameExists = await db.get(
                'SELECT id FROM users WHERE username = ? AND deleted_at IS NULL',
                [username]
            );

            if (usernameExists) {
                return responseHandler.returnApiResponse(
                    httpStatus.BAD_REQUEST,
                    'Username already taken'
                );
            }

            const hashedPassword = await bcrypt.hash(password, 8);

            const id: string = uuidv4();
            await db.run(
                'INSERT INTO users (id, name, username, password) VALUES (?, ?, ?, ?)',
                [id, name, username, hashedPassword]
            );

            return responseHandler.returnApiResponse(
                httpStatus.CREATED,
                'Register Successfully',
                { id, name, username }
            );
        } catch (error: any) {
            return responseHandler.returnApiResponse(
                httpStatus.BAD_GATEWAY,
                error.message
            );
        }
    };

    login = async (reqBody: UserLoginRequest) => {
        try {
            const { username, password } = reqBody;

            const db = await initDB();

            const user = await db.get(
                'SELECT * FROM users WHERE username = ? AND deleted_at IS NULL',
                [username]
            );

            if (!user) {
                return responseHandler.returnApiResponse(
                    httpStatus.UNAUTHORIZED,
                    'Wrong username or password'
                );
            }

            const valid = await bcrypt.compare(password, user.password);

            if (!valid) {
                return responseHandler.returnApiResponse(
                    httpStatus.UNAUTHORIZED,
                    'Wrong username or password'
                );
            }

            const accessToken = jwt.sign(
                { id: user.id, username: user.username },
                process.env.JWT_SECRET || 'cihuy',
                { expiresIn: '15m' }
            );

            return responseHandler.returnApiResponse(
                httpStatus.OK,
                'Login successfully',
                { accessToken }
            );
        } catch (error: any) {
            return responseHandler.returnApiResponse(
                httpStatus.BAD_GATEWAY,
                error.message
            );
        }
    };
}
