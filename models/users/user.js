const db = require('../../config/db');
const jwt = require('../../jwt/generateJWT');

exports.createUser = async (req) => {
    //console.log(req.body);
    const { username, email, password, role } = req.body;
    if( !username || !email || !password ) {
        throw new Error("Missing required fields");
    }
    const userRole = role === 'admin' ? 'admin' : 'user';
    try {
        const query = 'select * from users where email = ?';
        const [existUser] = await db.query(query, [email]);
        if(existUser.length) {
            throw new Error("User already existed with provided email");            
        }
        const newUser = 'insert into users( name, email, password, role) values( ?, ?, ?, ? )';
        const values = [username, email, password, userRole];
        const [result] = await db.query(newUser, values);
        return result;
    } catch (error) {
        //console.log("Error while creating user", error);
        throw error;
    }
}

exports.userLogin = async (req) => {
    const {email, password} = req.body;
    if (!email || !password) {
        throw new Error("All fields are required");
    }
    try {
        const query = 'select * from users where email = ?';
        const values = [email];
        const [user] = await db.query(query, values);
        if(!user.length) {
            throw new Error("User does not found with provided email");
        } else if(user.length > 0 && user[0].password !== password){
            throw new Error("Entered wrong password");
        }
        if (user && user[0].role) {
            return jwt(user[0]).then((token)=>{
                if (token) {
                    return token;
                }
            }).catch((error)=> {
                throw error;
            })
        }
    } catch (error) {
        //console.log("Error while user trying to login", error);
        throw error;
    }
}