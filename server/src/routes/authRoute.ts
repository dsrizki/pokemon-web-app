import { Router } from 'express';
import AuthController from '../controllers/AuthController';
import AuthValidator from '../validator/AuthValidator';

const router = Router();

const authController = new AuthController();
const authValidator = new AuthValidator();

router.post('/login', authValidator.loginValidator, authController.login);
router.post(
    '/register',
    authValidator.registerValidator,
    authController.register
);

export default router;
