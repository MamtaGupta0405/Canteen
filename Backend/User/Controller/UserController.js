import UserModel from "../Model/UserModel.js";
import sendEmail from "../../config/nodemailer.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { randomInt } from "crypto";

const MAX_FAILED_ATTEMPTS = 5;
const ATTEMPT_WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const BAN_DURATION_MS = 60 * 60 * 1000; // 1 hour

// Remaining time ko readable format mein dikhane ke liye (e.g. "59 min 42 sec" + unlock time)
const formatBlockMessage = (blockedUntil, label = "Account") => {
  const unlockDate = new Date(blockedUntil);
  const remainingMs = Math.max(0, unlockDate.getTime() - Date.now());
  const totalSec = Math.ceil(remainingMs / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;

  const durationText =
    mins > 0 ? `${mins} min${secs > 0 ? ` ${secs} sec` : ""}` : `${secs} sec`;

  const unlockTime = unlockDate.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return `${label} is blocked for ${durationText} (try again after ${unlockTime}).`;
};

const formatAttemptInfo = (attemptsUsed) => {
  const attemptsLeft = Math.max(0, MAX_FAILED_ATTEMPTS - attemptsUsed);
  return `Attempt ${attemptsUsed}/${MAX_FAILED_ATTEMPTS} (${attemptsLeft} attempt(s) left within 5 minutes).`;
};

// ================= EMAIL TEMPLATE =================

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&")
    .replace(/</g, "<")
    .replace(/>/g, ">")
    .replace(/"/g, "&" + "quot;");

const otpEmail = ({ name, otp, type = "register" }) => {
  const isReset = type === "reset";
  const heading = isReset ? "Reset your password" : "Verify your email";
  const intro = isReset
    ? "We received a request to reset your CampusBite password. Use the code below to continue."
    : "Welcome to CampusBite! Use the code below to verify your email and start ordering.";
  const safeName = escapeHtml(name);
  const digits = String(otp)
    .split("")
    .map(
      (d) =>
        `<td style="width:44px;height:54px;background:#fff7ed;border:2px solid #fed7aa;border-radius:10px;text-align:center;font-size:26px;font-weight:700;color:#ea580c;font-family:Arial,sans-serif;">${d}</td><td style="width:6px;"></td>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:30px 12px;">
    <tr><td align="center">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 14px rgba(0,0,0,0.08);">

        <tr><td align="center" style="background:linear-gradient(135deg,#f97316,#ea580c);padding:30px 20px;">
          <div style="font-size:30px;line-height:1;">🍔</div>
          <div style="font-size:24px;font-weight:700;color:#ffffff;margin-top:8px;">CampusBite</div>
          <div style="font-size:13px;color:#ffedd5;margin-top:4px;">Skip the queue. Eat fresh.</div>
        </td></tr>

        <tr><td style="padding:32px 28px 12px;">
          <h2 style="margin:0 0 12px;font-size:22px;color:#111827;">${heading}</h2>
          <p style="margin:0 0 8px;font-size:15px;color:#374151;">Hi <b>${safeName}</b>,</p>
          <p style="margin:0;font-size:15px;line-height:1.6;color:#4b5563;">${intro}</p>
        </td></tr>

        <tr><td align="center" style="padding:24px 28px;">
          <table cellpadding="0" cellspacing="0"><tr>${digits}</tr></table>
          <p style="margin:16px 0 0;font-size:13px;color:#6b7280;">⏱ Valid for <b>2 minutes</b> only</p>
        </td></tr>

        <tr><td style="padding:0 28px 28px;">
          <div style="background:#f9fafb;border-left:4px solid #f97316;border-radius:6px;padding:12px 14px;font-size:13px;line-height:1.5;color:#6b7280;">
            🔒 Never share this code with anyone. CampusBite will never ask for your OTP.
            If you didn't request this, you can safely ignore this email.
          </div>
        </td></tr>

        <tr><td align="center" style="background:#f9fafb;padding:18px;border-top:1px solid #e5e7eb;">
          <p style="margin:0;font-size:12px;color:#9ca3af;">© ${new Date().getFullYear()} CampusBite · Made for campus foodies</p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
};

// Generate OTP
const generateOTP = () => {
  return randomInt(100000, 1000000).toString();
};

// OTP Expiry - 2 Minutes
const getOTPExpiry = () => {
  return new Date(Date.now() + 2 * 60 * 1000);
};

// OTP compare: Number/String/array/space sab handle karta hai
const isOtpMatch = (savedOtp, enteredOtp) =>
  Boolean(savedOtp) &&
  String(savedOtp) === String(enteredOtp).replace(/\D/g, "");

// ================= REGISTER =================

export const register = async (req, res) => {
  try {
    const { name, email, password, contactNumber, role } = req.body;

    if (!name || !email || !password || !contactNumber) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const userRole = role || "student";

    if (!["student", "staff", "canteen owner"].includes(userRole)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role",
      });
    }

    let user = await UserModel.findOne({ email });

    if (user && user.isVerified) {
      return res.status(400).json({
        success: false,
        message: "User already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = generateOTP();
    const otpExpire = getOTPExpiry();

    if (user) {
      user.name = name;
      user.password = hashedPassword;
      user.contactNumber = contactNumber;
      user.role = userRole;
      user.otp = otp;
      user.otpExpire = otpExpire;

      await user.save();
    } else {
      user = await UserModel.create({
        name,
        email,
        password: hashedPassword,
        contactNumber,
        otp,
        otpExpire,
        role: userRole,
      });
    }

    const result = await sendEmail(
      email,
      "CampusBite Registration OTP",
      `Hello ${name}, your OTP is ${otp}. Valid for 2 minutes.`,
      otpEmail({ name, otp, type: "register" }),
    );

    if (!result) {
      user.otp = null;
      user.otpExpire = null;
      await user.save();

      return res.status(500).json({
        success: false,
        message: "Email sending failed",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Registration successful. OTP sent to your email.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= OTP VERIFY =================

export const otpVerify = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isVerified) {
      return res.status(400).json({
        success: false,
        message: "Email already verified",
      });
    }

    if (!isOtpMatch(user.otp, otp)) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    if (!user.otpExpire || user.otpExpire < new Date()) {
      return res.status(400).json({
        success: false,
        message: "OTP expired",
      });
    }

    user.isVerified = true;
    user.otp = null;
    user.otpExpire = null;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= COOKIE OPTIONS =================

const getCookieOptions = () => {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
  };
};

// ================= LOGIN =================

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await UserModel.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const now = Date.now();

    if (
      user.loginBlockedUntil &&
      new Date(user.loginBlockedUntil).getTime() > now
    ) {
      return res.status(429).json({
        success: false,
        attemptsUsed: MAX_FAILED_ATTEMPTS,
        attemptsLeft: 0,
        blockedUntil: user.loginBlockedUntil,
        message: formatBlockMessage(
          user.loginBlockedUntil,
          `Attempts ${MAX_FAILED_ATTEMPTS}/${MAX_FAILED_ATTEMPTS} used. This account`,
        ),
      });
    }

    if (
      user.loginBlockedUntil &&
      new Date(user.loginBlockedUntil).getTime() <= now
    ) {
      user.failedLoginAttempts = 0;
      user.firstFailedLoginAt = null;
      user.loginBlockedUntil = null;
    }

    if (!user.isVerified) {
      return res.status(401).json({
        success: false,
        message: "Please verify your email first",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      const firstAttemptMs = user.firstFailedLoginAt
        ? new Date(user.firstFailedLoginAt).getTime()
        : null;

      if (!firstAttemptMs || now - firstAttemptMs > ATTEMPT_WINDOW_MS) {
        user.failedLoginAttempts = 1;
        user.firstFailedLoginAt = new Date(now);
        user.loginBlockedUntil = null;
      } else {
        user.failedLoginAttempts = (user.failedLoginAttempts || 0) + 1;
      }

      const attemptsUsed = user.failedLoginAttempts;

      if (attemptsUsed >= MAX_FAILED_ATTEMPTS) {
        const blockedUntil = new Date(now + BAN_DURATION_MS);
        user.loginBlockedUntil = blockedUntil;
        user.failedLoginAttempts = 0;
        user.firstFailedLoginAt = null;
        await user.save();

        return res.status(429).json({
          success: false,
          attemptsUsed: MAX_FAILED_ATTEMPTS,
          attemptsLeft: 0,
          blockedUntil,
          message: formatBlockMessage(
            blockedUntil,
            `Attempt ${MAX_FAILED_ATTEMPTS}/${MAX_FAILED_ATTEMPTS} failed within 5 minutes. This account`,
          ),
        });
      }

      await user.save();

      return res.status(401).json({
        success: false,
        attemptsUsed,
        attemptsLeft: MAX_FAILED_ATTEMPTS - attemptsUsed,
        message: `Invalid email or password. ${formatAttemptInfo(attemptsUsed)}`,
      });
    }

    if (
      user.failedLoginAttempts > 0 ||
      user.firstFailedLoginAt ||
      user.loginBlockedUntil
    ) {
      user.failedLoginAttempts = 0;
      user.firstFailedLoginAt = null;
      user.loginBlockedUntil = null;
      await user.save();
    }

    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    res.cookie("token", token, {
      ...getCookieOptions(),
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        contactNumber: user.contactNumber,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= FORGOT PASSWORD =================

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await UserModel.findOne({
      email: normalizedEmail,
      isVerified: true,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Verified user not found",
      });
    }

    const now = Date.now();

    if (
      user.forgotPasswordBlockedUntil &&
      new Date(user.forgotPasswordBlockedUntil).getTime() > now
    ) {
      return res.status(429).json({
        success: false,
        attemptsUsed: MAX_FAILED_ATTEMPTS,
        attemptsLeft: 0,
        blockedUntil: user.forgotPasswordBlockedUntil,
        message: formatBlockMessage(
          user.forgotPasswordBlockedUntil,
          `Attempts ${MAX_FAILED_ATTEMPTS}/${MAX_FAILED_ATTEMPTS} used. Password reset for this account`,
        ),
      });
    }

    if (
      user.forgotPasswordBlockedUntil &&
      new Date(user.forgotPasswordBlockedUntil).getTime() <= now
    ) {
      user.forgotPasswordAttempts = 0;
      user.firstForgotPasswordAt = null;
      user.forgotPasswordBlockedUntil = null;
    }

    const firstAttemptMs = user.firstForgotPasswordAt
      ? new Date(user.firstForgotPasswordAt).getTime()
      : null;

    if (!firstAttemptMs || now - firstAttemptMs > ATTEMPT_WINDOW_MS) {
      user.forgotPasswordAttempts = 1;
      user.firstForgotPasswordAt = new Date(now);
      user.forgotPasswordBlockedUntil = null;
    } else {
      user.forgotPasswordAttempts = (user.forgotPasswordAttempts || 0) + 1;
    }

    const attemptsUsed = user.forgotPasswordAttempts;

    if (attemptsUsed > MAX_FAILED_ATTEMPTS) {
      const blockedUntil = new Date(now + BAN_DURATION_MS);
      user.forgotPasswordBlockedUntil = blockedUntil;
      user.forgotPasswordAttempts = 0;
      user.firstForgotPasswordAt = null;
      await user.save();

      return res.status(429).json({
        success: false,
        attemptsUsed: MAX_FAILED_ATTEMPTS,
        attemptsLeft: 0,
        blockedUntil,
        message: formatBlockMessage(
          blockedUntil,
          `Limit ${MAX_FAILED_ATTEMPTS}/${MAX_FAILED_ATTEMPTS} exceeded within 5 minutes. Password reset for this account`,
        ),
      });
    }

    const otp = generateOTP();

    user.otp = otp;
    user.otpExpire = getOTPExpiry();

    await user.save();

    const result = await sendEmail(
      normalizedEmail,
      "CampusBite Password Reset OTP",
      `Hello ${user.name}, your password reset OTP is ${otp}. Valid for 2 minutes.`,
      otpEmail({ name: user.name, otp, type: "reset" }),
    );

    if (!result) {
      user.otp = null;
      user.otpExpire = null;
      await user.save();

      return res.status(500).json({
        success: false,
        message: "Email sending failed",
      });
    }

    return res.status(200).json({
      success: true,
      attemptsUsed,
      attemptsLeft: MAX_FAILED_ATTEMPTS - attemptsUsed,
      message: `Password reset OTP sent successfully. ${formatAttemptInfo(attemptsUsed)}`,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= RESET PASSWORD =================

export const resetPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await UserModel.findOne({
      email: normalizedEmail,
      isVerified: true,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const now = Date.now();

    if (
      user.forgotPasswordBlockedUntil &&
      new Date(user.forgotPasswordBlockedUntil).getTime() > now
    ) {
      return res.status(429).json({
        success: false,
        attemptsUsed: MAX_FAILED_ATTEMPTS,
        attemptsLeft: 0,
        blockedUntil: user.forgotPasswordBlockedUntil,
        message: formatBlockMessage(
          user.forgotPasswordBlockedUntil,
          `Attempts ${MAX_FAILED_ATTEMPTS}/${MAX_FAILED_ATTEMPTS} used. Password reset for this account`,
        ),
      });
    }

    if (!isOtpMatch(user.otp, otp)) {
      const firstAttemptMs = user.firstForgotPasswordAt
        ? new Date(user.firstForgotPasswordAt).getTime()
        : null;

      if (!firstAttemptMs || now - firstAttemptMs > ATTEMPT_WINDOW_MS) {
        user.forgotPasswordAttempts = 1;
        user.firstForgotPasswordAt = new Date(now);
        user.forgotPasswordBlockedUntil = null;
      } else {
        user.forgotPasswordAttempts = (user.forgotPasswordAttempts || 0) + 1;
      }

      const attemptsUsed = user.forgotPasswordAttempts;

      if (attemptsUsed >= MAX_FAILED_ATTEMPTS) {
        const blockedUntil = new Date(now + BAN_DURATION_MS);
        user.forgotPasswordBlockedUntil = blockedUntil;
        user.forgotPasswordAttempts = 0;
        user.firstForgotPasswordAt = null;
        await user.save();

        return res.status(429).json({
          success: false,
          attemptsUsed: MAX_FAILED_ATTEMPTS,
          attemptsLeft: 0,
          blockedUntil,
          message: formatBlockMessage(
            blockedUntil,
            `Attempt ${MAX_FAILED_ATTEMPTS}/${MAX_FAILED_ATTEMPTS} failed within 5 minutes. Password reset for this account`,
          ),
        });
      }

      await user.save();

      return res.status(400).json({
        success: false,
        attemptsUsed,
        attemptsLeft: MAX_FAILED_ATTEMPTS - attemptsUsed,
        message: `Invalid OTP. ${formatAttemptInfo(attemptsUsed)}`,
      });
    }

    if (!user.otpExpire || user.otpExpire < new Date()) {
      return res.status(400).json({
        success: false,
        message: "OTP expired",
      });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.otp = null;
    user.otpExpire = null;

    user.forgotPasswordAttempts = 0;
    user.firstForgotPasswordAt = null;
    user.forgotPasswordBlockedUntil = null;
    user.failedLoginAttempts = 0;
    user.firstFailedLoginAt = null;
    user.loginBlockedUntil = null;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= CHANGE PASSWORD =================

export const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Old and new password are required",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 6 characters",
      });
    }

    const user = await UserModel.findById(req.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Old password is incorrect",
      });
    }

    user.password = await bcrypt.hash(newPassword, 10);

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= LOGOUT =================

export const logout = async (req, res) => {
  try {
    res.clearCookie("token", getCookieOptions());

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
