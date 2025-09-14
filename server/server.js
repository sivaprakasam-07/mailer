// const express = require("express");
// const bodyParser = require("body-parser");
// const cors = require("cors");

// const mailRoutes = require("./routes/mailRoutes");

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// // Routes
// app.use("/api/mail", mailRoutes);

// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
const express = require("express");
const nodemailer = require("nodemailer");

const app = express();
app.use(express.json());

// POST /api/send-email
app.post("/api/send-email", async (req, res) => {
  const { to, subject, html } = req.body;

  try {
    // 1. Create transporter (example: Gmail SMTP)
    let transporter = nodemailer.createTransport({
      service: "gmail", // or use "smtp.yourcollege.com"
      auth: {
        user: "tamilmanisivaprakasam5@gmail.com",   // replace with your email
        pass: "ghfa ufub rctt fxye"       // replace with your Gmail App Password
      }
    });

    // 2. Send mail
    let info = await transporter.sendMail({
      from: `"College Mailer" <your_email@gmail.com>`, // sender address
      to,
      subject,
      html
    });

    console.log("Message sent: %s", info.messageId);

    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Email sending failed" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
