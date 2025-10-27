const userModel = require('../../models/users/user');

exports.createUser = async (req, res) => {
    try {
        const data = await userModel.createUser(req);
        //console.log(data);
        if(data) {
            return res.status(201).json({data: data, message: "User created successfully"})
        } else {
            return res.status(400).json({ message: "Unable to create user"});
        }
    } catch (error) {  
        //console.log('Error in user creation', error);
        if(error.message === "Missing required fields") {
            return res.status(400).json({ message: error.message})
        }
        if(error.message.includes("User already existed with provided email")) {
            return res.status(400).json({ message: error.message})
        }
        return res.status(500).json({message:"Internal server error"});
    }
}

exports.userLogin = async (req, res) => {
    //console.log(req.body)
    try {
        const data = await userModel.userLogin(req);
        //console.log(data)
        if (data) {
            return res.status(200).json({message: "Login successful", data: data});
        } else {
            return res.status(404).json({message: "User not found"});
        }
    } catch (error) {
        //console.log("Error while login", error);
        if (error.message.includes('All fields are required')) {
            return res.status(400).json({message: error.message});
        } else if (error.message.includes('User does not found with provided email')) {
            return res.status(400).json(error.message);
        } else if(error.message.includes('Entered wrong password')) {
            return res.status(400).json(error.message);
        } else if (error.message.includes('Error while generating token')) {
            return res.status(500).json({message: error.message})
        }
        return res.status(500).json("Internal server error");
    }
}