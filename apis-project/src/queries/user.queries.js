
export const userQueries = {
    // getAllUsers: 'SELECT * FROM myschema.users WHERE is_deleted = false',
    // getAllUserByRole: 'SELECT * FROM myschema.users WHERE user_role = $1',
    getUserById: 'SELECT * FROM myschema.users WHERE google_id = $1',
    createNewUser: 'INSERT INTO myschema.users (google_id, email, name, avatar) VALUES ($1, $2, $3, $4) RETURNING *',
    // updateUser: (fields) => {
    //     const setClause = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
    //     return `UPDATE myschema.users SET ${setClause} , last_updated_at=current_timestamp WHERE id = $${fields.length + 1} and is_deleted = false RETURNING *;`;
    // },
     getRegisterUserDetailsByEmail: 'SELECT * FROM myschema.users WHERE email=$1',
    // deleteUser: 'UPDATE myschema.users SET is_deleted = $1, last_updated_at=current_timestamp WHERE id = $2 and is_deleted = false RETURNING *;',


};