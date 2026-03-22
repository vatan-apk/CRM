const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");


router.get("/login",userController.showLogin);

router.get("/signup",userController.showSignup);

router.get("/logout",userController.logout);

router.post("/signup",userController.signup);

router.post("/login",userController.login);

module.exports = router;