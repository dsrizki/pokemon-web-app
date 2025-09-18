import httpStatus from 'http-status';
import responseHandler from '../helper/responseHandler';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';
import { initDB } from '../db/db';
import { UserUpdateRequest } from '../validator/UserValidator';

export default class UserService {
    constructor() {}

    updateUser = async (reqBody: UserUpdateRequest, userId: string) => {
        try {
            const { name, password } = reqBody;

            let hashedPassword: string | undefined;
            if (password) {
                hashedPassword = await bcrypt.hash(password, 8);
            }

            const db = await initDB();

            const update = await db.prepare(
                `UPDATE users 
                    SET name = COALESCE(?, name), 
                        password = COALESCE(?, password), 
                        updated_at = CURRENT_TIMESTAMP
                    WHERE id = ?`
            );

            await update.run(name || null, hashedPassword || null, userId);

            return responseHandler.returnApiResponse(
                httpStatus.OK,
                'Update Successfully'
            );
        } catch (error: any) {
            return responseHandler.returnApiResponse(
                httpStatus.BAD_GATEWAY,
                error.message
            );
        }
    };

    getUser = async (userId: string) => {
        try {
            const db = await initDB();

            const select = await db.prepare(`
                SELECT id, name, username, created_at, updated_at 
                FROM users WHERE id = ?
            `);

            const user = await select.get(userId);

            if (!user) {
                return responseHandler.returnApiResponse(
                    httpStatus.NOT_FOUND,
                    'User not found'
                );
            }

            return responseHandler.returnApiResponse(
                httpStatus.OK,
                'User retrieved',
                user
            );
        } catch (error: any) {
            return responseHandler.returnApiResponse(
                httpStatus.BAD_GATEWAY,
                error.message
            );
        }
    };
}
