const db = require('../config/db');

exports.getUserById = async (userId) => {
    //console.log([userId])
    try{
        const [rows] = await db.execute('SELECT * FROM users WHERE id = ?', [userId]);
        return rows;
    }catch (error) {
        console.error('Error fetching user:', error);
        throw error;
    }
}

exports.getUsers = async () => {
    try {
        const [res] = await db.execute('SELECT * FROM users');
        //console.log(res)
        return res;
    } catch (error) {
        console.log('Error getting users', error);
        throw error;
    }
}

exports.createUser = async (req) => {
    console.log("New user",req);
    try {
        const {name, email, password} = req.body;
        if(!name || !email || !password) {
            throw new Error('Missing required fields');
        }
        const [result] = await db.execute('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, password]);
        // console.log(result);
        return result;
    }catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
}

exports.updateUser = async (req) => {
    try {
        const {id, email, newEmail, password} = req.body;
        if (!id || !email || !newEmail || !password) {
             throw new Error('Missing required fields');
        }
        const [existEmail] = await db.execute('SELECT email FROM users WHERE email = ?', [email]);
        //console.log(existEmail[0].email);
        //console.log(existEmail.length);
        if (existEmail.length === 0) {
            throw new Error("Email does not match with the existed email");
        }
        // if(existEmail[0].email !== email) {
        //     throw new Error("Email does not match with the existed email");
        // }
        if(existEmail.length === 1 &&  existEmail[0].email === email) {
            const [result] = await db.execute('UPDATE users SET email = ?, password = ? where id = ?',[ newEmail, password, id ]);
            console.log(result);
            return result;
        }  
    }catch (error) { 
        console.log("Error updating userDetails", error);
        throw error;
    }
}


exports.deleteUser = async (userID) => {
    console.log(userID)
    try {
        const result = await db.execute('DELETE FROM users where id = ?', [userID]);
        console.log("result ",result);
        return result;
    } catch (error) {
        console.log('Error Deleting User', error);
        throw error;
    }
}