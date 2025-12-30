/* eslint-disable camelcase */

import Joi from 'joi';


const userRoleEnum = ['user', 'admin'];

const createUserSchema = Joi.object({
    user_name: Joi.string().required(),
    user_password: Joi.string().required(),
    user_email: Joi.string().email().required(),
    user_role: Joi.string().valid(...userRoleEnum).optional().not(null, 'Null is not allowed for Role').default('user'),
});


const updateUserSchema = Joi.object({
    user_name: Joi.string().optional(),
    user_password: Joi.string().optional(),
    user_email: Joi.string().email().optional(),
    user_role: Joi.string().valid(...userRoleEnum).optional().not(null, 'Null is not allowed for Role'),
}).min(1);


const deleteUserSchema = Joi.object({
    is_deleted: Joi.boolean().required().default(false),
});


export { createUserSchema, updateUserSchema, deleteUserSchema };