const companyModel = require('../models/company');

exports.createCompany = async (req, res) => {
    try {
        const result = await companyModel.createCompany(req);
        if (result) {
            return res.status(201).json({ data: result, message: "Company created successfully" });
        } else {
            return res.status(400).json({ message: "Failed to create company" });
        }
    } catch (error) {
        //console.log('Error in createCompany:', error);
        if (error.message.includes('Missing required fields')) {
            return res.status(400).json({ message: error.message });
        }
        return res.status(500).json({ message: 'Internal server error' });
    }
}

exports.getCompanies = async(req, res) => {
    try {
        const data = await companyModel.getCompanies();
        if(data){
            return res.status(200).json({ companies: data, message:'fetched companies successfully'});
        } else {
            return res.status(404).json({ message:'companies not found' })
        }
    } catch(error) {
        //console.log('error fetching companies',error);
        return res.status(500).json('Internal server error')
    }
}