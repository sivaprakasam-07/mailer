const fs = require("fs");
const mjml2html = require("mjml");
const transporter = require("../utils/mailer");

// Preview Email
exports.previewMail = (req, res) => {
  const { event_name, organizer, date, venue, description, link } = req.body;

  // Load MJML template
  let mjmlTemplate = fs.readFileSync("templates/eventTemplate.mjml", "utf8");

  // Replace placeholders
  mjmlTemplate = mjmlTemplate
    .replace(/{{event_name}}/g, event_name)
    .replace(/{{organizer}}/g, organizer)
    .replace(/{{date}}/g, date)
    .replace(/{{venue}}/g, venue)
    .replace(/{{description}}/g, description)
    .replace(/{{link}}/g, link);

  // Convert MJML -> HTML
  const { html } = mjml2html(mjmlTemplate);

  res.send({ preview: html });
};

// Send Email
exports.sendMail = async (req, res) => {
  const { to, subject, event_name, organizer, date, venue, description, link } = req.body;

  let mjmlTemplate = fs.readFileSync("templates/eventTemplate.mjml", "utf8");
  mjmlTemplate = mjmlTemplate
    .replace(/{{event_name}}/g, event_name)
    .replace(/{{organizer}}/g, organizer)
    .replace(/{{date}}/g, date)
    .replace(/{{venue}}/g, venue)
    .replace(/{{description}}/g, description)
    .replace(/{{link}}/g, link);

  const { html } = mjml2html(mjmlTemplate);

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      html
    });
    res.send({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    res.status(500).send({ success: false, error: error.message });
  }
};
