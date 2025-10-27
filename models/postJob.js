const db = require('../config/db');

exports.postJob = async (req) => {
    try {
        const {companyId, location, jobType, userId} = req.body;
        if (!companyId || !location || !jobType || !userId) {
            throw new Error('Missing required fields');
        }
        const query = 'INSERT INTO jobs (title, location, company_id, user_id) VALUES ( ?, ?, ?, ?)';
        const jobValue = [jobType, location, companyId, userId];
        const [jobs] = await db.query(query, jobValue);
        return [jobs];
    } catch (error) {
        //console.log('Error posting job:', error);
        throw error;
    }
}

exports.getJobDetails = async()=>{
    try {
        const [jobs] = await db.query('select j.id as id, u.name as userName, c.name as company, title as jobType, location from companies c join jobs j on j.company_id = c.id join users u on j.user_id = u.id');
        //const [skills] = await db.query('select * from skills');
        return [jobs]
    } catch(error){
        //console.log('error while fetching jobs and skills', error);
        throw error;
    }
}