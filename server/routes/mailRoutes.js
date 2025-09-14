const express = require("express");
const { previewMail, sendMail } = require("../controllers/mailController");

const router = express.Router();

router.post("/preview", previewMail);
router.post("/send", sendMail);

module.exports = router;
