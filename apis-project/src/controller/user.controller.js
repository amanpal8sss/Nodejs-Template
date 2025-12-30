/* eslint-disable camelcase */
import * as bcrypt from "bcrypt";
import * as userService from "../services/user.service.js"
import responseHandler from '../utils/responseHandler.js';
import logger from '../utils/logger.js';
import { createUserSchema, updateUserSchema, deleteUserSchema } from '../schemas/userSchemas.js';


/**
 * Controller Function for Getting the Users by id
 *
 * @param {Request} req - The express request object.
 * @param {Response} res - The express response object.
 * @returns {Promise<void>}
 */
export const getUserByEmailController = async function (req, res) {
    try {
        // @ts-ignore
        const { email } = req.params;
        const user = await userService.getRegisterUserDetailsByEmailData(email);
        if (!user[0]) {
            return responseHandler.successHandlerV2(res, 0, 0, "User Not Found", []);
        }
        responseHandler.successHandlerV2(res, user.length, 1, "User Fetched Successfully", user);
    } catch (error) {
        logger.error(`Catch block error in getUserByEmailController: ${error}`);
        responseHandler.serverErrorHandler(res, 0, "Error While Fetching A User");
    }
};

/**
 * Controller Function for creating the New User
 *
 * @param {Request} req - The express request object.
 * @param {Response} res - The express response object.
 * @returns {Promise<void>}
 */
export const createNewUserController = async function (req, res) {
    try {
        // @ts-ignore
        delete req.body.isAdmin;
        // @ts-ignore
        const { error, value } = createUserSchema.validate(req.body);
        if (error) {
            return responseHandler.clientErrorHandler(res, 0, `Validation error: ${error.details[0].message}`);
        }
        // Check if email already exists
        const existingUser = await userService.getRegisterUserDetailsByEmailData(value.user_email);
        if (existingUser.length != 0) {
            return responseHandler.clientErrorHandler(res, 0, "Email Already Registered");
        }
        const hashedPassword = await bcrypt.hash(value.user_password, 10);
        value.user_password = hashedPassword;
        const user = await userService.createNewUserData(value);
        responseHandler.successHandlerV2(res, user.length, 1, "New User Created Successfully", user);
    } catch (error) {
        logger.error(`Catch block error in createNewUserController: ${error}`);
        responseHandler.serverErrorHandler(res, 0, "Error While Creating New User");
    }
};


/**
 * Controller Function for updating the user by id
 *
 * @param {Request} req - The express request object.
 * @param {Response} res - The express response object.
 * @returns {Promise<void>}
 */
export const updateUserController = async function (req, res) {
    try {
        // @ts-ignore
        delete req.body.isAdmin;
        // @ts-ignore
        delete req.body.email;
        // @ts-ignore
        const { id } = req.params;
        const { error, value } = updateUserSchema.validate(req.body);
        if (error) {
            return responseHandler.clientErrorHandler(res, 0, `Validation error: ${error.details[0].message}`);
        }
        value.id = id;
        const user = await userService.updateUserData(value);
        if (!user[0]) {
            return responseHandler.successHandlerV2(res, 0, 0, "User Not Found", []);
        }
        responseHandler.successHandlerV2(res, 1, 1, "User Updated Successfully", user);
    } catch (error) {
        logger.error(`Catch block error in updateUserController: ${error}`);
        responseHandler.serverErrorHandler(res, 0, "Error While Updating User");
    }
};


/**
 * Controller Function for updating the user by id
 *
 * @param {Request} req - The express request object.
 * @param {Response} res - The express response object.
 * @returns {Promise<void>}
 */
export const deleteUserController = async function (req, res) {
    try {
        // @ts-ignore
        delete req.body.isAdmin;
        // @ts-ignore
        delete req.body.email;
        // @ts-ignore
        const { id } = req.params;
        const { error, value } = deleteUserSchema.validate(req.body);
        if (error) {
            return responseHandler.clientErrorHandler(res, 0, `Validation error: ${error.details[0].message}`);
        }
        value.id = id;
        const user = await userService.deleteUserData(value);
        if (!user[0]) {
            return responseHandler.successHandlerV2(res, 0, 0, "User Not Found", []);
        }
        responseHandler.successHandlerV2(res, 1, 1, "User Deleted Successfully", user);
    } catch (error) {
        logger.error(`Catch block error in deleteUserController: ${error}`);
        responseHandler.serverErrorHandler(res, 0, "Error While Soft Deleting User");
    }
};

