const db = require('../config/db');

exports.createCompany = async (req, res) => {
    try {
        const { name } = req.body;
        if ( !name ) {
            throw new Error('Missing required fields');
        }
        const [result] = await db.execute('INSERT INTO companies (name) VALUES (?)', [ name ]);
        return result;
    } catch (error) {
        //console.log('Error creating company:', error);
        throw error;
    }
}

exports.getCompanies = async () => {
    try {
        const [companies] = await db.query('select * from companies');
        if(companies) {
            return companies;
        }
        //return companies;
    } catch (error) {
        //console.log('error while fecthing companies', error)
        throw error
    }
}