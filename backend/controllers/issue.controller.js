const Issue = require("../models/Issue");


const createIssue = async (req, res) => {
  try {
    const { title, description } = req.body;

    const issue = await Issue.create({
      title,
      description,
      createdBy: req.user.userId
    });

    res.status(201).json(issue);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


const getMyIssues = async (req, res) => {
  try {
    const issues = await Issue.find({ createdBy: req.user.userId });
    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


const getAllIssues = async (req, res) => {
  try {
    const issues = await Issue.find().populate("createdBy", "name email role");
    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


const updateIssueStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const issue = await Issue.findById(id);
    if (!issue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    const validTransitions = {
      OPEN: ["IN_PROGRESS"],
      IN_PROGRESS: ["RESOLVED"],
      RESOLVED: []
    };

    if (!validTransitions[issue.status].includes(status)) {
      return res.status(400).json({
        message: `Invalid status transition from ${issue.status} to ${status}`
      });
    }

    issue.status = status;
    await issue.save();

    res.json(issue);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createIssue,
  getMyIssues,
  getAllIssues,
  updateIssueStatus
};
