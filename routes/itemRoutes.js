const express = require("express");
const {
  addItems,
  updateItems,
  getItems,
} = require("../controllers/itemsController");

const router = express.Router();

router.post("/add", addItems);
router.patch("/update/:id", updateItems);
router.get("/get", getItems);

module.exports = router;
