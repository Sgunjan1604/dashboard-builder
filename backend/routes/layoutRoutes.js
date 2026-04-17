const express = require("express");
const router = express.Router();

const {
  saveLayout,
  getLayout
} = require("../controllers/layoutController");

router.post("/save", saveLayout);
router.get("/get", getLayout);

module.exports = router;