import express from 'express';
import {
    getUserByEmailController, createNewUserController, updateUserController, deleteUserController
} from '../controller/user.controller.js';
import { googleAuthController } from '../controller/auth.controller.js';

const userRouter = express.Router();

userRouter.get('/getUserByEmail/:email', getUserByEmailController);
userRouter.post('/createUser', createNewUserController);
userRouter.post('/google', googleAuthController);
userRouter.put('/updateUser/:id', updateUserController);
userRouter.put('/deleteUser/:id', deleteUserController);
export default userRouter;