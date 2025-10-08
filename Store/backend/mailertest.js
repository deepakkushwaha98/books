import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'deepakkushwaha8250@gmail.com',
    pass: 'your-app-password-here'  // **Yahan aapko Gmail ka app password use karna hai, email password nahi!**
  }
});

const mailOptions = {
  from: 'deepakkushwaha8250@gmail.com',  // **Extra > hata diya**
  to: 'deepakkushwaha97008@gmail.com',
  subject: 'Nodemailer test',
  text: 'This is a test mail from Node.js'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.error('Error sending mail:', error);
  }
  console.log('Email sent:', info.response);
});
