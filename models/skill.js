const db = require('../config/db');

exports.createSkill = async (req, res) => {
    try {
        const name = req.body.name;
        if( !name ) {
            throw new Error('Missing required fields');
        }
        const [result] = await db.execute('INSERT INTO skills ( name ) VALUES ( ? )', [ name ]);
        return result;
    } catch (error) {
        console.error('Error creating skill:', error);
        throw error;
    }
}