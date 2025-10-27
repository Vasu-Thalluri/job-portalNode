const jwt = require('jsonwebtoken');
require('dotenv').config();


const generateToken = (user) => {
    return new Promise(( resolve, reject ) => { //Promise to handle async operation
        jwt.sign(
            {userId: user.id, name: user.name, email: user.email, password:user.password, role: user.role}, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }, 
            (err, token) => { //Error-first callback
                if (err) {
                    //console.log('Error generating JWT:', err);
                    reject(new Error('Error while generating token'));
                } else {
                    //console.log('JWT generated successfully');
                    resolve(token);
                }
            }
        );
    }); 
}

module.exports = generateToken;