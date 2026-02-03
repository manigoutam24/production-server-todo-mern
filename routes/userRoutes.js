const express = require("express");
const {
  registerController,
  loginController,
} = require("../controllers/userController");
const testingController = require("../controllers/textController");
//router object
const router = express.Router();

//routes
router.get("/", testingController);

//Register || Post
router.post("/register", registerController);

//Login
router.post("/login", loginController);
//exports
module.exports = router;
