/**
 * 联系表单提交 API — 接收前端表单数据，通过 Resend 发送询盘邮件
 *
 * 环境变量依赖：
 *   RESEND_API_KEY — Resend 邮件服务 API 密钥，获取方式见下方
 *
 * 快速开始：
 *   1. 前往 https://resend.com 注册免费账号（免费额度 100 封/天）
 *   2. 在 Dashboard → API Keys 创建密钥
 *   3. 将密钥添加到项目环境变量 RESEND_API_KEY
 *   4. （可选）在 Resend 中验证自定义域名，否则只能发送到注册邮箱
 *   5. （可选）设置 CONTACT_EMAIL 指定收件邮箱，默认使用 siteConfig.email
 */

import { NextResponse } from "next/server";
import { Resend } from "resend";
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
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("[contact] RESEND_API_KEY is not configured.");
      return NextResponse.json(
        { error: "Email service is not configured. Please set RESEND_API_KEY." },
        { status: 500 }
      );
    }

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
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "YGTQ Sports <onboarding@resend.dev>",
      to: recipientEmail,
      subject,
      text: textBody,
      html: htmlBody,
      replyTo: data.email, // 直接回复可联系到客户
    });

    if (error) {
      console.error("[contact] Resend send error:", error);
      return NextResponse.json(
        { error: "Failed to send email. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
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
