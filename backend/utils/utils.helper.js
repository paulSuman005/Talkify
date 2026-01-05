import otpGenerator from 'otp-generator';


export const generateOTP = () => {
    const otp = otpGenerator.generate(6, {
        digits: true,
        specialChars: false,
        lowerCaseAlphabets: false,
        upperCaseAlphabets: false
    })

    return otp;
}

export const generateOTPMessage = (name, otp ) => {
    return {
      subject: "Talkify - Verify Your Email",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.5;">
          <h2>Hi ${name},</h2>
          <p>Thank you for signing up on <strong>Talkify</strong> 🎉</p>
          <p>Your OTP for email verification is:</p>
          <h1 style="background-color: #f2f2f2; display: inline-block; padding: 10px 20px; border-radius: 5px; color: #333;">${otp}</h1>
          <p>This OTP is valid for <strong>15 minutes</strong>. Please do not share it with anyone.</p>
          <br/>
          <p>If you didn’t request this, you can safely ignore this email.</p>
          <p>Cheers,<br/>The Talkify Team</p>
        </div>
      `
    };
};


export const generateResetPasswordMessage = ( name, resetUrl ) => {
  return {
    subject: "Talkify - Reset Your Password",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>Hi ${name},</h2>
        <p>We received a request to reset your password for your <strong>Talkify</strong> account.</p>
        <p>Click the button below to reset your password:</p>
        <a href="${resetUrl}" style="display: inline-block; padding: 12px 20px; background-color: #007bff; color: white; border-radius: 5px; text-decoration: none; font-weight: bold;">Reset Password</a>
        <p style="margin-top: 20px;">If the button above doesn't work, copy and paste this link into your browser:</p>
        <p><a href="${resetUrl}" style="color: #007bff;">${resetUrl}</a></p>
        <p>This link is valid for <strong>15 minutes</strong>.</p>
        <br/>
        <p>If you did not request a password reset, you can ignore this email — your password will remain unchanged.</p>
        <p>Stay secure,<br/>The Talkify Team</p>
      </div>
    `
  };
};
