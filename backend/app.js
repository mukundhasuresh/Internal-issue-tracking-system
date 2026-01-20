const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const issueRoutes = require("./routes/issue.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/issues", issueRoutes);

module.exports = app;
