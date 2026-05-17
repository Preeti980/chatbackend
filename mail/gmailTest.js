import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,

  auth: {
    user: "signvanshuu015@gmail.com",
    pass: "tdsvpsxxdqvkkgcq",
  },
});

transporter.verify((error, success) => {
  if (error) {
    console.log("VERIFY ERROR:", error);
  } else {
    console.log("SERVER READY");
  }
});

async function sendMail() {
  try {
    const info = await transporter.sendMail({
      from: "signvanshuu015@gmail.com",
      to: "signvanshuu015@gmail.com",
      subject: "Test Mail",
      text: "Testing Gmail SMTP",
    });

    console.log("MAIL SENT:", info.response);
  } catch (error) {
    console.log("SEND ERROR:", error);
  }
}

sendMail();