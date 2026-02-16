import { Router } from 'express'
import express from 'express';
import { loginController, logout, registerController, sessionController } from '../controller/auth.controller';

const router = Router();

router.use(express.json());

router.post('/login', loginController);
router.post('/register', registerController)
router.get('/session', sessionController);
router.get('/logout', logout);

export default router;