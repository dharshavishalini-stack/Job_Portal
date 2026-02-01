import express from 'express';
import {createUserController,getAllUsersController,
    updatePasswordController,updateRoleController,
    deleteUserController} from '../Controller/usercontroller.js';

    const userRoutes=express.Router();

userRoutes.post('/signup',createUserController);
userRoutes.get('/users',getAllUsersController);
userRoutes.put('/:id/password',updatePasswordController);
userRoutes.put('/:id/role',updateRoleController);
userRoutes.delete('/:id',deleteUserController);

export default userRoutes;