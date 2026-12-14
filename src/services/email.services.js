const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

// Function to send email
const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Backend Ledger" <${process.env.EMAIL_USER}>`, // sender address
      to, // list of receivers
      subject, // Subject line
      text, // plain text body
      html, // html body
    });

    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error('Error sending email:', error);
  }
};



async function sendRegistrationEmail(userEmail, name) {
    const subject = "Welcome to Backend Ledger!";

    const safeName = String(name)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    const dashboardUrl = process.env.FRONTEND_URL;

    const text = `Hi ${name},

Welcome to Backend Ledger!

Your account has been successfully created.

With Backend Ledger, you can:
- Track your income and expenses
- Manage your finances
- Understand your spending

Get started: ${dashboardUrl || "Log in to your account"}

Here's to a financially smarter future!

Best regards,
Team Backend Ledger`;

    const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport"
              content="width=device-width, initial-scale=1.0">
        <title>Welcome to Backend Ledger</title>
    </head>

    <body style="margin:0; padding:0; background-color:#eef2f6;
                 font-family:Arial, Helvetica, sans-serif;">

        <table role="presentation" width="100%" cellspacing="0"
               cellpadding="0" style="background-color:#eef2f6;">
            <tr>
                <td align="center" style="padding:32px 12px;">

                    <table role="presentation" width="100%"
                           cellspacing="0" cellpadding="0"
                           style="max-width:600px;
                                  background-color:#ffffff;
                                  border-radius:16px;
                                  overflow:hidden;">

                        <!-- Brand Header -->
                        <tr>
                            <td align="center"
                                style="background-color:#0f172a;
                                       padding:36px 24px;
                                       border-radius:16px 16px 0 0;">

                                <table role="presentation"
                                       cellspacing="0" cellpadding="0">
                                    <tr>
                                        <td align="center"
                                            style="background:#10b981;
                                                   width:48px;
                                                   height:48px;
                                                   border-radius:12px;
                                                   color:#ffffff;
                                                   font-size:26px;
                                                   font-weight:bold;">
                                            L
                                        </td>
                                    </tr>
                                </table>

                                <h1 style="color:#ffffff;
                                           font-size:28px;
                                           margin:18px 0 8px;">
                                    Backend Ledger
                                </h1>

                                <p style="color:#94a3b8;
                                          font-size:11px;
                                          letter-spacing:2px;
                                          margin:0;">
                                    SMARTER FINANCIAL MANAGEMENT
                                </p>
                            </td>
                        </tr>

                        <!-- Accent Line -->
                        <tr>
                            <td style="height:4px;
                                       background-color:#10b981;">
                            </td>
                        </tr>

                        <!-- Welcome Section -->
                        <tr>
                            <td align="center"
                                style="padding:36px 28px 20px;">

                                <table role="presentation"
                                       cellspacing="0" cellpadding="0">
                                    <tr>
                                        <td align="center"
                                            style="width:64px;
                                                   height:64px;
                                                   border-radius:50%;
                                                   background:#dcfce7;
                                                   color:#059669;
                                                   font-size:32px;">
                                            &#10003;
                                        </td>
                                    </tr>
                                </table>

                                <p style="font-size:11px;
                                          font-weight:bold;
                                          letter-spacing:1.2px;
                                          color:#059669;
                                          margin:20px 0 12px;">
                                    ACCOUNT SUCCESSFULLY CREATED
                                </p>

                                <h2 style="font-size:30px;
                                           color:#0f172a;
                                           margin:0 0 12px;">
                                    Welcome, ${safeName}!
                                </h2>

                                <p style="color:#64748b;
                                          font-size:15px;
                                          line-height:1.7;
                                          margin:0;">
                                    Your journey towards smarter
                                    financial management starts here.
                                </p>
                            </td>
                        </tr>

                        <!-- Main Content -->
                        <tr>
                            <td style="padding:12px 28px 32px;">

                                <hr style="border:0;
                                           border-top:1px solid #e2e8f0;
                                           margin:0 0 24px;">

                                <p style="color:#475569;
                                          font-size:15px;
                                          line-height:1.8;">
                                    We're excited to have you on board!
                                    Take control of your finances with
                                    a simpler, smarter way to manage
                                    your money.
                                </p>

                                <h3 style="color:#0f172a;
                                           font-size:18px;
                                           margin:28px 0 16px;">
                                    What you can do with Ledger
                                </h3>

                                <!-- Feature 1 -->
                                <table role="presentation" width="100%"
                                       cellspacing="0" cellpadding="0"
                                       style="background:#f8fafc;
                                              border:1px solid #e2e8f0;
                                              border-radius:10px;">
                                    <tr>
                                        <td width="48"
                                            style="padding:16px;
                                                   font-size:25px;">
                                            &#128200;
                                        </td>
                                        <td style="padding:16px 16px 16px 0;">
                                            <strong style="color:#0f172a;
                                                           font-size:15px;">
                                                Track transactions
                                            </strong>
                                            <p style="color:#64748b;
                                                      font-size:13px;
                                                      line-height:1.6;
                                                      margin:5px 0 0;">
                                                Keep track of your income
                                                and expenses.
                                            </p>
                                        </td>
                                    </tr>
                                </table>

                                <div style="height:12px;"></div>

                                <!-- Feature 2 -->
                                <table role="presentation" width="100%"
                                       cellspacing="0" cellpadding="0"
                                       style="background:#f8fafc;
                                              border:1px solid #e2e8f0;
                                              border-radius:10px;">
                                    <tr>
                                        <td width="48"
                                            style="padding:16px;
                                                   font-size:25px;">
                                            &#128179;
                                        </td>
                                        <td style="padding:16px 16px 16px 0;">
                                            <strong style="color:#0f172a;
                                                           font-size:15px;">
                                                Manage your finances
                                            </strong>
                                            <p style="color:#64748b;
                                                      font-size:13px;
                                                      line-height:1.6;
                                                      margin:5px 0 0;">
                                                Organize your money
                                                in one place.
                                            </p>
                                        </td>
                                    </tr>
                                </table>

                                <div style="height:12px;"></div>

                                <!-- Feature 3 -->
                                <table role="presentation" width="100%"
                                       cellspacing="0" cellpadding="0"
                                       style="background:#f8fafc;
                                              border:1px solid #e2e8f0;
                                              border-radius:10px;">
                                    <tr>
                                        <td width="48"
                                            style="padding:16px;
                                                   font-size:25px;">
                                            &#128202;
                                        </td>
                                        <td style="padding:16px 16px 16px 0;">
                                            <strong style="color:#0f172a;
                                                           font-size:15px;">
                                                Understand your spending
                                            </strong>
                                            <p style="color:#64748b;
                                                      font-size:13px;
                                                      line-height:1.6;
                                                      margin:5px 0 0;">
                                                Build better financial habits.
                                            </p>
                                        </td>
                                    </tr>
                                </table>

                                <!-- CTA Button -->
                                ${dashboardUrl ? `
                                <table role="presentation" width="100%"
                                       cellspacing="0" cellpadding="0"
                                       style="margin:28px 0;">
                                    <tr>
                                        <td align="center"
                                            style="background:#059669;
                                                   border-radius:8px;">
                                            <a href="${dashboardUrl}"
                                               style="display:block;
                                                      padding:16px 24px;
                                                      color:#ffffff;
                                                      font-size:16px;
                                                      font-weight:bold;
                                                      text-decoration:none;">
                                                Get Started &rarr;
                                            </a>
                                        </td>
                                    </tr>
                                </table>
                                ` : ""}

                                <p style="font-size:15px;
                                          color:#475569;
                                          line-height:1.7;">
                                    Here's to a financially smarter future!
                                </p>

                                <p style="font-size:14px;
                                          color:#64748b;
                                          line-height:1.8;
                                          margin:24px 0 0;">
                                    Best regards,<br>
                                    <strong style="color:#0f172a;">
                                        Team Backend Ledger
                                    </strong>
                                </p>
                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td align="center"
                                style="background:#f8fafc;
                                       border-top:1px solid #e2e8f0;
                                       padding:28px 20px;
                                       border-radius:0 0 16px 16px;">

                                <p style="font-size:16px;
                                          font-weight:bold;
                                          color:#475569;
                                          margin:0 0 8px;">
                                    Backend Ledger
                                </p>

                                <p style="color:#94a3b8;
                                          font-size:12px;
                                          margin:0 0 20px;">
                                    Your money. Your control.
                                </p>

                                <p style="font-size:11px;
                                          color:#94a3b8;
                                          line-height:1.8;">
                                    &copy; ${new Date().getFullYear()}
                                    Backend Ledger. All rights reserved.
                                    <br>
                                    This is an automated email.
                                    Please do not reply.
                                </p>

                            </td>
                        </tr>

                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `;

    await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionEmail(userEmail, name, amount, toAccount) {

    const subject = "Transaction Successful | Backend Ledger";

    const escapeHTML = (value) => String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    const formattedAmount = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);

    const text = `Hi ${name},

Your transaction has been successfully completed.

Amount Transferred: ${formattedAmount}
Recipient Account: ${toAccount}
Status: Completed

Thank you for using Backend Ledger.

Best regards,
Team Backend Ledger`;

    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px;
                margin: auto; padding: 20px; background: #f4f6f8;">

        <div style="background: #0f172a; padding: 25px;
                    text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0;">Backend Ledger</h1>
        </div>

        <div style="background: white; padding: 30px;">

            <h2 style="color: #059669; text-align: center;">
                &#10003; Transaction Successful
            </h2>

            <p>Hi ${escapeHTML(name)},</p>

            <p>Your money has been successfully transferred.</p>

            <div style="background: #f0fdf4; padding: 20px;
                        text-align: center; border-radius: 8px;">
                <p style="color: #64748b; margin: 0;">
                    Amount Transferred
                </p>
                <h1 style="color: #059669; margin: 10px 0;">
                    ${formattedAmount}
                </h1>
            </div>

            <p><strong>Recipient Account:</strong>
                ${escapeHTML(toAccount)}
            </p>

            <p><strong>Status:</strong>
                <span style="color: #059669;">Completed</span>
            </p>

            <hr style="border: 0; border-top: 1px solid #e2e8f0;">

            <p style="font-size: 13px; color: #64748b;">
                If you did not authorize this transaction,
                please contact support immediately.
            </p>

            <p>Best regards,<br>
                <strong>Team Backend Ledger</strong>
            </p>
        </div>

        <div style="text-align: center; padding: 20px;
                    color: #64748b; font-size: 12px;">
            <p>&copy; ${new Date().getFullYear()} Backend Ledger.
                All rights reserved.</p>
            <p>This is an automated email. Please do not reply.</p>
        </div>
    </div>
    `;

    await sendEmail(userEmail, subject, text, html);
}

async function sendTransactionFailureEmail(
    userEmail, name, amount, toAccount, reason = "Transaction could not be processed"
) {

    const subject = "Transaction Failed | Backend Ledger";

    const escapeHTML = (value) => String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

    const formattedAmount = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);

    const text = `Hi ${name},

Unfortunately, your transaction could not be completed.

Amount: ${formattedAmount}
Recipient Account: ${toAccount}
Status: Failed
Reason: ${reason}

Please check your account before attempting another transaction.

Best regards,
Team Backend Ledger`;

    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px;
                margin: auto; padding: 20px; background: #f4f6f8;">

        <div style="background: #0f172a; padding: 25px;
                    text-align: center; border-radius: 8px 8px 0 0;">
            <h1 style="color: white; margin: 0;">Backend Ledger</h1>
        </div>

        <div style="background: white; padding: 30px;">

            <h2 style="color: #dc2626; text-align: center;">
                &#10007; Transaction Failed
            </h2>

            <p>Hi ${escapeHTML(name)},</p>

            <p>Unfortunately, your transaction could not be completed.</p>

            <div style="background: #fef2f2; padding: 20px;
                        text-align: center; border-radius: 8px;">
                <p style="color: #64748b; margin: 0;">
                    Attempted Transfer Amount
                </p>
                <h1 style="color: #dc2626; margin: 10px 0;">
                    ${formattedAmount}
                </h1>
            </div>

            <p><strong>Recipient Account:</strong>
                ${escapeHTML(toAccount)}
            </p>

            <p><strong>Status:</strong>
                <span style="color: #dc2626;">Failed</span>
            </p>

            <p><strong>Reason:</strong>
                ${escapeHTML(reason)}
            </p>

            <hr style="border: 0; border-top: 1px solid #e2e8f0;">

            <p style="font-size: 13px; color: #64748b;">
                Please check your account before attempting another
                transaction. If the issue persists, contact support.
            </p>

            <p>Best regards,<br>
                <strong>Team Backend Ledger</strong>
            </p>
        </div>

        <div style="text-align: center; padding: 20px;
                    color: #64748b; font-size: 12px;">
            <p>&copy; ${new Date().getFullYear()} Backend Ledger.
                All rights reserved.</p>
            <p>This is an automated email. Please do not reply.</p>
        </div>
    </div>
    `;

    await sendEmail(userEmail, subject, text, html);
}


module.exports = {sendRegistrationEmail, sendTransactionEmail, sendTransactionFailureEmail};