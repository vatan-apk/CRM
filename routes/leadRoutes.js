const express = require("express");
const router = express.Router();
const leadController = require("../controllers/leadController");

router.get("/",leadController.dashboard);

router.post("/leads",leadController.createLead);

router.get("/leads/edit/:id",leadController.editForm);

router.put("/leads/update/:id",leadController.updateLead);

router.get("/leads/delete/:id",leadController.deleteLead);

module.exports = router;