import { Router } from 'express';
import UserController from '../controllers/UserController';
import UserValidator from '../validator/UserValidator';
import { auth } from '../middlewares/auth';

const router = Router();

const userController = new UserController();
const userValidator = new UserValidator();

router.use(auth);
router.patch(
    '/current',
    userValidator.userUpdateValidator,
    userController.updateUser
);
router.get('/current', userController.getUser);
// router.delete('/logout');

export default router;
