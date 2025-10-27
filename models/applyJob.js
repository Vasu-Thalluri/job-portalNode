const db = require('../config/db');

exports.applyJob = async (req) => {
    //console.log(req.body)
    const { userId, jobId, coverLetter, skills} = req.body;
    if (!userId || !jobId || !Array.isArray(skills)) {
        throw new Error('Missing required fields');
    }
    const userSkill = skills.join(', ');
    const application = 'INSERT INTO applications (user_id, job_id, coverletter, skill) VALUES (?, ?, ?, ?)';
    const appValues = [userId, jobId, coverLetter, userSkill];
    // const skill = 'Insert into skills (name, job_id) values ?';
    // const skillValues = skills.map(skill=> [skill, jobId]);
    // console.log(skillValues)
    try {
        const [appResult] = await db.query(application, appValues);
        //const skillResult = await db.query(skill, [skillValues]);
        //console.log(skillResult)
        return [appResult];
    } catch (error) {
        //console.log('Error applying for job:', error);
        throw error;
    }
}

exports.updateStatus = async(req, res)=>{
    const {id} = req.params;
    const {status} = req.body;
    //console.log(`${id} and ${status}`);
    if(!id || !status) {
        throw new Error("id and status must to update status");
    }
    try{
        const jobStatus = await db.query('update applications set status = ? where id = ?',[status, id]);
        return jobStatus;
    }catch(error){
        //console.log('error while updating status', error);
        throw error;
    }
}

exports.updateAplliedJobs = async(req, res)=>{
    const {id, jobId, coverLetter, skills, status} = req.body;
    if (!id || !jobId || !Array.isArray(skills)) {
        throw new Error('Missing required fields');
    }
    const userSkills = skills.join(', ');
    const query = 'update applications set job_id=?, skill=?, coverletter=?, status=? where id = ?';
    const values = [jobId, userSkills, coverLetter, status, id];
    try{
        const [application] = await db.query(query, values);
        return application;
    }catch(error) {
        //console.log('error while upadting application', error);
        throw error;
    }
}


exports.getUserJobs = async()=>{
    try {
        //const str = 'json_arrayagg(s.name)'//to get skills of a user as an array. json_arrayagg is sql function.
        const query = `select a.id, u.id as user_id, j.id as job_id, u.name as userName, u.email, c.name as company, j.location, j.title as jobType, a.skill as skill, a.coverletter, a.status from applications a join users u on a.user_id = u.id join jobs j on a.job_id = j.id join companies c on c.id = j.company_id group by a.id, u.name, u.email, c.name, j.location, j.title, a.skill, a.coverletter, a.status`;
        const [applications] = await db.query(query);
        return applications;
    } catch(error) {
        //console.log(error);
        throw error
    }
}

/* 
select a.id as id, u.name as userName, c.name as compnay, j.location, j.title as jobType, s.name as skill, a.coverletter from users u 
join applications a on a.user_id = u.id
join jobs j on j.id = a.job_id
join companies c on c.id = j.company_id
join job_skills js on js.job_id = j.id
join skills s on s.id = js.skill_id
order by a.id;

select * from applications;select a.id, u.id as user_id, j.id as job_id, u.name as userName, u.email, c.name as company, j.location, j.title as jobType, a.skill as skill, a.coverletter, a.status from applications a join users u on a.user_id = u.id join jobs j on a.job_id = j.id join companies c on c.id = j.company_id group by a.id, u.name, u.email, c.name, j.location, j.title, a.skill, a.coverletter, a.status

select a.id as id, u.name as userName, u.email, c.name as compnay, j.location, j.title as jobType, s.name as skill, a.coverletter, a.status from applications a 
join users u on a.user_id = u.id
join jobs j on a.job_id = j.id
join companies c on j.company_id = c.id
join job_skills js on j.id = js.job_id
join skills s on js.skill_id = s.id
order by a.id;
*/
