const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'sandbox.smtp.mailtrap.io',
  port: 2525,
  auth: {
    user: 'd227bb9ef9fe83',
    pass: 'e10ddc85145c1a'
  }
});

async function sendPasswordEmail(toEmail, username, password) {
  console.log('Bat dau gui mail toi:', toEmail);

  const info = await transporter.sendMail({
    from: '"Admin System" <no-reply@example.com>',
    to: toEmail,
    subject: 'Thông tin tài khoản của bạn',
    html: `
      <h2>Xin chào ${username}</h2>
      <p>Tài khoản của bạn đã được tạo thành công.</p>
      <p><strong>Email:</strong> ${toEmail}</p>
      <p><strong>Mật khẩu:</strong> ${password}</p>
      <p>Vui lòng đăng nhập và đổi mật khẩu sớm nhất có thể.</p>
    `
  });

  console.log('Gui mail thanh cong:', info.messageId);
  return info;
}

module.exports = sendPasswordEmail;