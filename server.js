const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const colors = require("colors");
const connectDB = require("./config/db");

//env config
dotenv.config();

//DB Connection
connectDB();

//rest object
const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

//routers
app.use("/api/v1/user", require("./routes/userRoutes"));
app.use("/api/v1/todo", require("./routes/todoRouter"));

//port
const PORT = process.env.PORT || 8000;

//listen
app.listen(PORT, () => {
  console.log(
    `Server is listen on ${process.env.DEV_MODE} mode on port no ${PORT}`
      .bgMagenta,
  );
});
