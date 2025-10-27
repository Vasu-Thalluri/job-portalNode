const adminModel = require('../../models/users/admin');

exports.createAdmin = async (req, res) => {
    try {
        const data = await adminModel.createAdmin(req);
        if (data && data.affectedRows > 0) {
            return res.status(201).json({ message: "User created successfully", data: data });
        } else {
            return res.status(400).json({ message: "User can not be create" });
        }   
    } catch (error) {
        //console.log("Error creating in user", error);
        if (error.message.includes('All fields are required')) {
            return res.status(400).json({ message: error.message });
        } else if (error.message.includes('You already have an account with this email.try with new email')) {
            return res.status(400).json({ message: error.message });
        }
        return res.status(500).json("Internal server error");
    }
}