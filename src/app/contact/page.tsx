/**
 * 联系我们页 — 客户端组件（含表单交互）
 * 包含以下区段：
 *   1. Page Header   — 深蓝背景页头
 *   2. Contact Info  — 左栏联系方式 + 快速响应统计
 *   3. Contact Form  — 右栏询盘表单，提交至 /api/contact 发送邮件
 *   4. Business Scope — 底部服务能力三栏（批发/OEM/样品）
 *
 * 邮件发送依赖环境变量 RESEND_API_KEY，详见 /src/app/api/contact/route.ts
 */
"use client";

import { useState, type FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/lib/site-data";

/** 表单提交状态 */
type SubmitStatus = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  /**
   * 表单提交处理 — 收集表单数据，POST 到 /api/contact
   * 后端通过 Resend 邮件服务将询盘发送到配置的收件邮箱
   */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name") as string,
      company: formData.get("company") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      inquiryType: formData.get("inquiryType") as string,
      product: formData.get("product") as string,
      message: formData.get("message") as string,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    }
  };

  /** 联系方式列表 — 图标 + 标签 + 值 + 可点击链接 */
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      icon: Phone,
      label: "Phone",
      value: siteConfig.phone,
      href: `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`,
    },
    {
      icon: MapPin,
      label: "Address",
      value: siteConfig.address,
      href: "#",
    },
    {
      icon: Clock,
      label: "Working Hours",
      value: "Mon - Sat, 9:00 AM - 6:00 PM (GMT+8)",
      href: "#",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-[#1B3A5C] py-12 md:py-16">
        <div className="container mx-auto px-4 lg:px-8 text-center text-white">
          <h1 className="text-3xl font-bold md:text-4xl">Contact Us</h1>
          <p className="mt-2 text-white/60 max-w-xl mx-auto">
            Get in touch for pricing, samples, OEM inquiries, or any questions
            about our products.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-3">
                Get In Touch
              </Badge>
              <h2 className="text-xl font-bold text-[#1B3A5C]">
                We&apos;d Love to Hear from You
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Whether you&apos;re looking for a quote, have a product question,
                or want to discuss a custom order, our team is ready to help.
              </p>
            </div>

            {contactInfo.map((info, idx) => (
              <a
                key={idx}
                href={info.href}
                className="flex items-start gap-4 rounded-xl border p-4 transition hover:border-[#1B3A5C]/20 hover:shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1B3A5C]/5 shrink-0">
                  <info.icon className="h-5 w-5 text-[#1B3A5C]" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{info.label}</p>
                  <p className="text-sm font-medium text-[#1B3A5C]">
                    {info.value}
                  </p>
                </div>
              </a>
            ))}

            {/* Quick Stats */}
            {/* <Card className="border-0 bg-[#1B3A5C] text-white">
              <CardContent className="p-5">
                <h3 className="font-semibold flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Quick Response
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-white/10 p-3 text-center">
                    <div className="text-lg font-bold">≤2h</div>
                    <div className="text-[10px] text-white/60">
                      Response Time
                    </div>
                  </div>
                  <div className="rounded-lg bg-white/10 p-3 text-center">
                    <div className="text-lg font-bold">98%</div>
                    <div className="text-[10px] text-white/60">
                      Response Rate
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card> */}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {/* ——— 提交成功状态 ——— */}
            {status === "success" ? (
              <Card className="border-0 shadow-sm">
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#1B3A5C]">
                    Message Sent!
                  </h3>
                  <p className="mt-2 text-center text-muted-foreground max-w-md">
                    Thank you for contacting us. We&apos;ll get back to you
                    within 2 hours during business hours.
                  </p>
                  <Button
                    className="mt-6 bg-[#1B3A5C] hover:bg-[#2A5580]"
                    onClick={() => {
                      setStatus("idle");
                      setErrorMessage("");
                    }}
                  >
                    Send Another Message
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-0 shadow-sm">
                <CardContent className="p-6 md:p-8">
                  <h2 className="text-xl font-bold text-[#1B3A5C]">
                    Send Us a Message
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Fill out the form below and we&apos;ll respond as soon as
                    possible.
                  </p>

                  {/* ——— 错误提示 ——— */}
                  {status === "error" && errorMessage && (
                    <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                      <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-[#1B3A5C]">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <Input
                          required
                          placeholder="Your full name"
                          name="name"
                          disabled={status === "submitting"}
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-[#1B3A5C]">
                          Company Name
                        </label>
                        <Input
                          placeholder="Your company"
                          name="company"
                          disabled={status === "submitting"}
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-[#1B3A5C]">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <Input
                          required
                          type="email"
                          placeholder="your@email.com"
                          name="email"
                          disabled={status === "submitting"}
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-sm font-medium text-[#1B3A5C]">
                          Phone Number
                        </label>
                        <Input
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          name="phone"
                          disabled={status === "submitting"}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#1B3A5C]">
                        Inquiry Type
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Price Inquiry",
                          "Sample Request",
                          "OEM/ODM",
                          "General Question",
                        ].map((type) => (
                          <label
                            key={type}
                            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs cursor-pointer transition hover:border-[#1B3A5C]/30"
                          >
                            <input
                              type="radio"
                              name="inquiryType"
                              value={type}
                              className="accent-[#1B3A5C]"
                              defaultChecked={type === "Price Inquiry"}
                              disabled={status === "submitting"}
                            />
                            {type}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#1B3A5C]">
                        Product Interest
                      </label>
                      <Input
                        placeholder="e.g., Pickleball Paddles, Ice Hockey Sticks"
                        name="product"
                        disabled={status === "submitting"}
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-[#1B3A5C]">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <Textarea
                        required
                        placeholder="Tell us about your requirements, order quantity, and any specific needs..."
                        rows={5}
                        name="message"
                        disabled={status === "submitting"}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="bg-[#E8763A] hover:bg-[#d06a30] text-white"
                      disabled={status === "submitting"}
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Map placeholder / Business scope */}
      <section className="bg-gray-50 py-10 md:py-14">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-10">
            {/* <Badge variant="secondary" className="mb-3">
              Business Scope
            </Badge> */}
            <h2 className="text-2xl font-bold text-[#1B3A5C]">
              Our Service Capabilities
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Wholesale & Distribution",
                description:
                  "Competitive wholesale pricing for bulk orders with flexible MOQ. Distribute our products in your market with full support.",
                features: [
                  "Volume discounts",
                  "Flexible MOQ",
                  "Mixed container loading",
                ],
              },
              {
                title: "OEM / ODM Services",
                description:
                  "Create your own branded sports equipment line. From design to packaging, we handle the full customization process.",
                features: [
                  "Custom branding",
                  "Design assistance",
                  "Packaging customization",
                ],
              },
              {
                title: "Sample & Trial Orders",
                description:
                  "Test our products before committing to bulk orders. We offer sample shipments and trial orders for quality verification.",
                features: [
                  "Sample availability",
                  "Trial order support",
                  "Quality verification",
                ],
              },
            ].map((service, idx) => (
              <Card key={idx} className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-[#1B3A5C]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {service.description}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {service.features.map((f, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#E8763A] shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
