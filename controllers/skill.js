const skillMOdel = require('../models/skill');


exports.createSkill = async (req, res) => {
    try {
        const response = await skillMOdel.createSkill(req);
        if(response) {
            return res.status(201).json({ data: response, message: "Skill created successfully" });
        } else {
            return res.status(400).json({ message: "Failed to create skill" });
        }
    } catch (error) {
        console.error('Error in createSkill:', error);
        if (error.message.includes('Missing required fields')) {
            return res.status(400).json({ message: error.message });
        }
        return res.status(500).json({ message: 'Internal server error' });
    }
};
