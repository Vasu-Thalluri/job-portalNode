const postJobModel = require("../models/postJob");

exports.postJob = async (req, res) => {
  //console.log("authorization headers", req.headers.authorization)
  try {
    const result = await postJobModel.postJob(req);
    //console.log(result)
    if (result) {
      return res
        .status(201)
        .json({ data: result, message: "Job posted successfully" });
    } else {
      return res.status(400).json({ message: "Failed to post job" });
    }
  } catch (error) {
    //console.log('Error in postJob:', error);
    if (error.message.includes("Missing required fields")) {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.getJobDetails = async (req, res) => {
  try {
    const data = await postJobModel.getJobDetails();
    //console.log(data);
    if (data) {
      return res
        .status(200)
        .json({ jobs: data, message: "jobs fetched succesfully" });
    } else if (!data) {
      return res.status(404).json({ message: "jobs not found" });
    }
  } catch (error) {
    //console.log('error fetching jobs', error);
    return res.status(500).json("Internal server error");
  }
};
