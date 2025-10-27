const applyJobModel = require('../models/applyJob');

exports.applyJob = async (req, res) => {
    try {
        const result = await applyJobModel.applyJob(req);
        if (result) {
            return res.status(201).json({ application: result, status:'true', message: "Job application submitted successfully" });
        } else {
            return res.status(400).json({ message: "Failed to apply for job" });
        }
    } catch (error) {
        console.error('Error in applyJob:', error);
        if (error.message.includes('Missing required fields')) {
            return res.status(400).json({ message: error.message });
        }
        return res.status(500).json({ message: 'Internal server error' });
    }
}

exports.updateStatus = async(req, res)=>{
    try{
        const result = await applyJobModel.updateStatus(req);
        if(result){
            return res.status(200).json({status: result, message:'status updated successfully'});
        } else {
            return res.status(400).json({message:'status can not be update'});
        }
    }catch(error){
        //console.log('error in updating status', error);
        if(error.message.includes('id and status must to update status')){
            return res.status(400).json({message: error.message});
        }
        return res.status(500).json({message: 'Internal server error'});
    }
}

exports.updateAplliedJobs = async(req, res)=>{
    try{
        const data = await applyJobModel.updateAplliedJobs(req);
        if(data){
            return res.status(200).json({application: data, message:'Job application updated successfully'});
        } else {
            return res.status(400).json({message:'Failed to update'});
        }
    }catch(error){
        //console.log('error in updating',error);
        if(error.message.includes('Missing required fields')){
            return res.status(400).json({message: error.message});
        }
        return res.status(500).json('Internal server error');
    }
}

exports.getUserJobs = async(req, res)=>{
    try {
        const data = await applyJobModel.getUserJobs();
        //console.log(data)
        if(data){
            return res.status(200).json({applications: data, message:'Fetched user applications successfully'});
        } else {
            return res.status(404).json({message: 'user applications not found'});
        }
    } catch(error){
        //console.log('error in fetching', error);
        return res.status(500).json('Internal server');
    }
}