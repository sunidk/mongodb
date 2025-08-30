const express = require("express");
const mongoose = require("mongoose");
const userRoutes = require("./routes/userRoutes");
require("dotenv").config();

const app = express();
app.use(express.json());

console.log(process.env.MONGO_URI);
mongoose
  .connect(`${process.env.MONGO_URI}`)
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log("DB Error:", error));

app.use("/users", userRoutes);

app.listen(3000, () => {
  console.log("Listenting to port 3000");
});
