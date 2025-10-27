const db = require('../../config/db');

exports.createAdmin = async (req) => {
    const {name, email, password, role} = req.body;
    if( !name || !email || !password || !role) {
        throw new Error("All fields are required");
    }
    try {
        const query = 'select email from users where email = ?';
        const [existed] = await db.query(query, [email]);
        //console.log(typeof(existed));
        if (existed.length) {
            throw new Error("You already have an account with this email.try with new email");
        }
        const newQuery = 'insert into users(name, email, password, role) values(?, ?, ?, ?)';
        const values = [name, email, password, role];
        const [result] = await db.query(newQuery, values);
        return result;
    } catch (error) {
        //console.log("Error while creating user", error);
        throw error;
    }
}