const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// routes
const layoutRoutes = require("./routes/layoutRoutes");
app.use("/", layoutRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});