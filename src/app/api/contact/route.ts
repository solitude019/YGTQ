/**
 * 联系表单提交 API — 接收前端表单数据，通过 Gmail SMTP 发送询盘邮件
 *
 * 环境变量依赖：
 *   SMTP_USER     — Gmail 邮箱地址（如 yourname@gmail.com）
 *   SMTP_PASS     — Gmail 应用专用密码（非登录密码，见下方说明）
 *   CONTACT_EMAIL —（可选）收件邮箱，默认使用 siteConfig.email
 *
 * Gmail 应用专用密码获取方式：
 *   1. 前往 https://myaccount.google.com/security
 *   2. 确保已开启两步验证（2-Step Verification）
 *   3. 在"应用专用密码"（App passwords）中生成一个新密码
 *   4. 选择"邮件"和"其他（自定义名称）"，点击生成
 *   5. 将生成的 16 位密码填入 SMTP_PASS 环境变量
 *
 * 注意：Gmail SMTP 每日发送限额约 500 封，对于外贸询盘场景完全足够。
 */

import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/site-data";

/** 询盘表单请求数据结构 */
interface ContactFormData {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  inquiryType?: string;
  product?: string;
  message: string;
}

export async function POST(request: Request) {
  try {
    const data: ContactFormData = await request.json();

    // ——— 参数校验 ———
    if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
      return NextResponse.json(
        { error: "Name, email and message are required." },
        { status: 400 }
      );
    }

    // 简单邮箱格式校验
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    // ——— 环境变量检查 ———
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    if (!smtpUser || !smtpPass) {
      console.error("[contact] SMTP_USER / SMTP_PASS is not configured.");
      return NextResponse.json(
        {
          error:
            "Email service is not configured. Please set SMTP_USER and SMTP_PASS.",
        },
        { status: 500 }
      );
    }

    // ——— 创建 Gmail SMTP 传输器 ———
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // SSL
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // ——— 组装邮件内容 ———
    const recipientEmail = process.env.CONTACT_EMAIL || siteConfig.email;

    const subject = `[YGTQ Inquiry] ${data.inquiryType || "General"} - from ${data.name}`;

    // 纯文本版本，兼容所有邮件客户端
    const textBody = [
      `New inquiry from YGTQ Sports website:`,
      ``,
      `--- Sender Info ---`,
      `Name:          ${data.name}`,
      `Company:       ${data.company || "N/A"}`,
      `Email:         ${data.email}`,
      `Phone:         ${data.phone || "N/A"}`,
      `Inquiry Type:  ${data.inquiryType || "N/A"}`,
      `Product:       ${data.product || "N/A"}`,
      ``,
      `--- Message ---`,
      data.message,
    ].join("\n");

    // HTML 版本，更好的阅读体验
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
        <div style="background: #1B3A5C; padding: 20px; border-radius: 8px 8px 0 0;">
          <h2 style="color: #fff; margin: 0;">New Inquiry from YGTQ Sports</h2>
        </div>
        <div style="padding: 20px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; font-weight: bold; width: 130px; color: #1B3A5C;">Name:</td><td>${escapeHtml(data.name)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #1B3A5C;">Company:</td><td>${escapeHtml(data.company || "N/A")}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #1B3A5C;">Email:</td><td><a href="mailto:${escapeHtml(data.email)}" style="color: #E8763A;">${escapeHtml(data.email)}</a></td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #1B3A5C;">Phone:</td><td>${escapeHtml(data.phone || "N/A")}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #1B3A5C;">Inquiry Type:</td><td>${escapeHtml(data.inquiryType || "N/A")}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold; color: #1B3A5C;">Product:</td><td>${escapeHtml(data.product || "N/A")}</td></tr>
          </table>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
          <h3 style="color: #1B3A5C; margin: 0 0 8px;">Message</h3>
          <p style="white-space: pre-wrap; line-height: 1.6; margin: 0;">${escapeHtml(data.message)}</p>
        </div>
        <p style="text-align: center; color: #9ca3af; font-size: 12px; margin-top: 16px;">
          This inquiry was submitted from the YGTQ Sports website contact form.
        </p>
      </div>
    `;

    // ——— 发送邮件 ———
    await transporter.sendMail({
      from: `"YGTQ Sports Website" <${smtpUser}>`, // 发件人显示名 + Gmail 地址
      to: recipientEmail, // 收件人（默认 yuguotianqi@hotmail.com）
      replyTo: data.email, // 直接回复可联系到客户
      subject,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[contact] Email send error:", err);
    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}

/** HTML 转义，防止 XSS 注入 */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
