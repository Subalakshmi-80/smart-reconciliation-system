const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");


const authRoute = require("./routes/auth");
const uploadRoute = require("./routes/upload");
const dashboardRoute = require("./routes/dashboard");
const reconcileRoute = require("./routes/reconcile");
const auditRoute = require("./routes/audit");


const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoute);
app.use("/api/upload", uploadRoute);
app.use("/api/reconcile", reconcileRoute);
app.use("/api/dashboard",dashboardRoute);
app.use("/api/audit", auditRoute);



app.listen(5000, () => console.log("Server running on port 5000"));
