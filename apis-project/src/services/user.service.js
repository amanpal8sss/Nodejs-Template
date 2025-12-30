// @ts-check

import { getDbConnectionPool } from "../utils/db.connection.js";
import { userQueries } from "../queries/user.queries.js";
/**
 * @typedef {Object} User
 
 */
/**
 * Functions to get all User Related data.
 *
 * @returns {Promise<User[]>} - 
 */

// export const getAllUsersData = async function () {
//     return await new Promise((resolve, reject) => {
//         getDbConnectionPool().query(userQueries.getAllUsers)
//             .then(
//                 /** 
//                  * @param {{ rows: User[] }} result - The result from the database query.
//                  */
//                 (result) => {
//                     resolve(result.rows);
//                 }
//             )
//             .catch(
//                 /** 
//                  * @param {Error} error - The error object if the query fails.
//                  */
//                 (error) => {
//                     reject(new Error(`Database query failed: ${error}`));
//                 }
//             );
//     });
// };

export const getRegisterUserDetailsByEmailData = async function (email) {
    return await new Promise((resolve, reject) => {
        getDbConnectionPool().query(userQueries.getRegisterUserDetailsByEmail, [email])
            .then(
                /** 
                 * @param {{ rows: User[] }} result - The result from the database query.
                 */
                (result) => {
                    resolve(result.rows);
                }
            )
            .catch(
                /** 
                 * @param {Error} error - The error object if the query fails.
                 */
                (error) => {
                    reject(new Error(`Database query failed: ${error}`));
                }
            );
    });
};

export const getGoogelAuthUser = async function (googleId) {
    return await new Promise((resolve, reject) => {
        getDbConnectionPool().query(userQueries.getUserById, [googleId])
            .then(
                /** 
                 * @param {{ rows: User[] }} result - The result from the database query.
                 */
                (result) => {
                    resolve(result.rows);
                }
            )
            .catch(
                /** 
                 * @param {Error} error - The error object if the query fails.
                 */
                (error) => {
                    reject(new Error(`Database query failed: ${error}`));
                }
            );
    });
};
// export const getAllUsersDataByRole = async function (role) {
//     return await new Promise((resolve, reject) => {
//         getDbConnectionPool().query(userQueries.getAllUserByRole, [role])
//             .then(
//                 /** 
//                  * @param {{ rows: User[] }} result - The result from the database query.
//                  */
//                 (result) => {
//                     resolve(result.rows);
//                 }
//             )
//             .catch(
//                 /** 
//                  * @param {Error} error - The error object if the query fails.
//                  */
//                 (error) => {
//                     reject(new Error(`Database query failed: ${error}`));
//                 }
//             );
//     });
// };

// export const getUserDataById = async function (id) {
//     return await new Promise((resolve, reject) => {
//         getDbConnectionPool().query(userQueries.getAllUserById, [id])
//             .then(
//                 /** 
//                  * @param {{ rows: User[] }} result - The result from the database query.
//                  */
//                 (result) => {
//                     resolve(result.rows);
//                 }
//             )
//             .catch(
//                 /** 
//                  * @param {Error} error - The error object if the query fails.
//                  */
//                 (error) => {
//                     reject(new Error(`Database query failed: ${error}`));
//                 }
//             );
//     });
// };

export const createNewUserData = async function (value) {
    const values = Object.values(value);
    // Return a promise that executes the query and handles the result or error
    return await new Promise((resolve, reject) => {
        getDbConnectionPool().query(userQueries.createNewUser, values)
            .then(
                /** 
                 * @param {{ rows: User[] }} result - The result from the database query.
                 */
                (result) => {
                    resolve(result.rows);
                }
            )
            .catch(
                /** 
                 * @param {Error} error - The error object if the query fails.
                 */
                (error) => {
                    reject(new Error(`Database query failed: ${error}`));
                }
            );
    });
};

// export const updateUserData = async (value) => {
//     const fields = Object.keys(value);
//     if (fields.length === 0) {
//         return { status: 'No fields to update', updated: false };
//     }
//     // Create an array of values to pass to the query
//     const values = [...Object.values(value), value.id];
//     return await new Promise((resolve, reject) => {
//         getDbConnectionPool().query(userQueries.updateUser(fields), values)
//             .then((result) => {
//                 resolve(result.rows);
//             })
//             .catch((error) => {
//                 reject(new Error(`Database query failed: ${error}`));
//             });
//     });

// };

// export const deleteUserData = async (value) => {
//     const values = Object.values(value);
//     return await new Promise((resolve, reject) => {

//         getDbConnectionPool().query(userQueries.deleteUser, values)
//             .then(
//                 /** 
//                  * @param {{ rows: User[] }} result - The result from the database query.
//                  */
//                 (result) => {
//                     resolve(result.rows);
//                 }
//             )
//             .catch(
//                 /** 
//                  * @param {Error} error - The error object if the query fails.
//                  */
//                 (error) => {
//                     reject(new Error(`Database query failed: ${error}`));
//                 }
//             );
//     });
// };