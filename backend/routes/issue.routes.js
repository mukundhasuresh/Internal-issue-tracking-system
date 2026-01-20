const express = require("express");
const router = express.Router();

const issueController = require("../controllers/issue.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");


router.post("/", auth, role("EMPLOYEE"), issueController.createIssue);
router.get("/my", auth, role("EMPLOYEE"), issueController.getMyIssues);


router.get("/", auth, role("ADMIN"), issueController.getAllIssues);
router.patch(
  "/:id/status",
  auth,
  role("ADMIN"),
  issueController.updateIssueStatus
);

module.exports = router;
