const userModel = require('../models/user');

exports.getUserById = async (req, res) =>{
    //console.log(req);
    const userID = req.params.id;
    try {
        const user = await userModel.getUserById(userID);
        if (user) {
            return res.status(200).json({ user: user, message: 'Fetched user successfully'});
        } else if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
    }catch (error) {
        console.error('Error fetching user:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
    console.log("const value of user",user);
}

exports.getUsers = async (req, res) => {
    console.log("response.... ",res); 
    try {
        const data = await userModel.getUsers();
        if(data) {
            return res.status(200).json({ users: data, message: 'Fetched users successfully'});
        } else {
            return res.status(404).json({ message: 'Users not found'});
        }
    } catch (error){
        console.log('Error fetching user:', error);
        return res.status(500).json({ message: 'Internal server error'});
    }
}

exports.createUser = async (req, res) => {
    try {
        const result = await userModel.createUser(req);
        if(result) return res.status(201).json({data: result, message: 'User created successfully'});
    }catch (error) {
        console.error('Error creating user:', error);
        if (error.message === 'Missing required fields') {
            return res.status(400).json({ message: 'Missing required fields' });
        }
        return res.status(500).json({ message: 'Internal server error'});
    }        
}

exports.updateUser = async (req, res) => {
    //console.log(req.body);
    try {
        const data = await userModel.updateUser(req);
        if(data && data.affectedRows > 0) {
            return res.status(200).json({ data: data, message: 'User details updated successfully'});
        }
    } catch(error) {
        console.log("Error upadting user", error.message);
        if (error.message === "Missing required fields") {
            return res.status(400).json({ message: "Missing required fields" });
        }
        if (error.message === "Email does not match with the existed email") {
            return res.status(404).json({ message: "Email does not match with the existed email" });
        }
        // if (error.message === "Email does not match with existed email") {
        //     return res.status(403).json({ message: "Email does not match with existed email" });
        // }
        return res.status(500).json({ message: "Internal server error"});
    }
} 

exports.deleteUser = async(req, res)=>{
    try {
        const userID = req.body.id;
        const deleteUser = await userModel.deleteUser(userID);
        console.log(deleteUser)
        if(deleteUser) return res.status(200).json({ message: 'User Deleted Successfully'});
    } catch(error) {
        console.log('error Deleting user', error);
        return res.status(500).json({ message: 'Internal server error'});
    }
}