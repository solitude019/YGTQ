/**
 * 关于我们页 — 服务端组件（无交互状态，利于 SEO）
 * 包含以下区段：
 *   1. Page Header   — 深蓝背景页头 + 背景图
 *   2. Company Overview — 公司简介 + 关键属性标签
 *   3. Stats         — 核心数据卡片
 *   4. Capabilities  — 制造能力 / 品控 / 研发 三栏
 *   5. Factory       — 工厂展示（深蓝背景反转布局）
 *   6. Milestones    — 发展里程碑时间线
 *   7. Main Markets  — 主要市场标签网格
 */
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Shield,
  Factory,
  Globe,
  Users,
  Clock,
  Target,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/lib/site-data";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Beijing Yuguo Tianqi Trading Co., Ltd. - a professional manufacturer and global supplier of premium sports equipment.",
};

export default function AboutPage() {
  const stats = [
    { icon: Users, value: "501-1000", label: "Employees" },
    { icon: Globe, value: "150+", label: "Countries Served" },
    { icon: Shield, value: "98.09%", label: "Response Rate" },
    { icon: Clock, value: "≤2h", label: "Response Time" },
  ];

  // const milestones = [
  //   { year: "2015", event: "Company founded in Beijing, China" },
  //   { year: "2017", event: "Expanded to Ice Hockey product line" },
  //   { year: "2019", event: "Started Beach Tennis equipment production" },
  //   { year: "2021", event: "Achieved 50+ countries export coverage" },
  //   { year: "2023", event: "Expanded factory with advanced automation" },
  //   { year: "2024", event: "Launched premium Pickleball equipment line" },
  // ];

  const capabilities = [
    {
      title: "Advanced Manufacturing",
      description:
        "State-of-the-art production facilities equipped with the latest technology for consistent quality output.",
      items: [
        "Automated production lines",
        "Precision molding equipment",
        "Quality testing laboratories",
        "Efficient packaging systems",
      ],
    },
    {
      title: "Quality Control",
      description:
        "Comprehensive quality management system ensuring every product meets international standards.",
      items: [
        "Raw material inspection",
        "In-process quality checks",
        "Final product testing",
        "Third-party lab certification",
      ],
    },
    {
      title: "R&D Innovation",
      description:
        "Dedicated R&D team continuously improving product design and developing new sports equipment solutions.",
      items: [
        "Material innovation",
        "Performance optimization",
        "Ergonomic design",
        "Custom solution development",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="relative bg-[#1B3A5C] py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://s.alicdn.com/@sc02/kf/H52accb256aa24519911ce8e94c111d93k.jpg"
            alt="Factory"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="relative container mx-auto px-4 lg:px-8 text-center text-white">
          {/* <Badge className="bg-white/10 text-white border-0 mb-3">
            About Us
          </Badge> */}
          <h1 className="text-3xl font-bold md:text-4xl">
            About YGTQ Sports
          </h1>
          <p className="mt-3 text-white/60 max-w-2xl mx-auto">
            Beijing Yu Guo Tian Qi Co., Ltd. — Your trusted partner for premium
            sports equipment manufacturing and global supply.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-10 md:py-14">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="https://s.alicdn.com/@sc02/kf/H52accb256aa24519911ce8e94c111d93k.jpg"
                  alt="YGTQ Sports Facility"
                  width={600}
                  height={450}
                  className="h-full w-full object-cover"
                  unoptimized
                />
              </div>
              <div className="absolute -bottom-4 -right-4 rounded-xl bg-[#E8763A] p-5 text-white shadow-lg">
                <div className="text-3xl font-bold">30+</div>
                <div className="text-sm text-white/80">Years Experience</div>
              </div>
            </div>

            <div>
              {/* <Badge variant="secondary" className="mb-3">
                Company Overview
              </Badge> */}
              <h2 className="text-2xl font-bold text-[#1B3A5C] md:text-3xl">
                Beijing Yu Guo Tian Qi Co., Ltd.
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Bejing Yuguotianqi Co., Ltd. is a family-owned enterprise dedicated to the high-net-worth group of the fashion sports sector. Weexcel in OEM, ODM and creative customization services, backed by strong independent R&D capabilities, and uphold animpeccable standard for product quality and customer service.
              </p>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                We have established in-depth and long-term partnerships with business clients across more than 50 countries wordwide,providing one-stop premium fashion sports solutions. Our core value is to help you build a differentiated market position with highprofit margins and competitive edges in your local market, instead of engaging in exhausting price competition.
              </p>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Our seasoned team members each specialize in core professional felds including product development, creative design, brandpromotion and localized marketing strategy. We work as a cohesive team to deliver premium all-round support for our partners,and stand ready to act as your reliable back-end team, empowering you to achieve outstanding success both locally and globally.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#E8763A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-[#1B3A5C]">
                      Business Type
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Trading Company
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#E8763A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-[#1B3A5C]">
                      Location
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Beijing, China
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#E8763A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-[#1B3A5C]">
                      Employees
                    </p>
                    <p className="text-xs text-muted-foreground">
                      501 - 1000 People
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-[#E8763A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-[#1B3A5C]">
                      Response Time
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Within 2 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center rounded-xl bg-white p-6 shadow-sm"
              >
                <stat.icon className="h-8 w-8 text-[#E8763A] mb-3" />
                <span className="text-2xl font-bold text-[#1B3A5C]">
                  {stat.value}
                </span>
                <span className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-10 md:py-14" id="quality">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-10 text-center">
            {/* <Badge variant="secondary" className="mb-3">
              Our Capabilities
            </Badge> */}
            <h2 className="text-2xl font-bold text-[#1B3A5C] md:text-3xl">
              What Sets Us Apart
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {capabilities.map((cap, idx) => (
              <Card key={idx} className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B3A5C]">
                    {idx === 0 ? (
                      <Factory className="h-5 w-5 text-white" />
                    ) : idx === 1 ? (
                      <Shield className="h-5 w-5 text-white" />
                    ) : (
                      <Target className="h-5 w-5 text-white" />
                    )}
                  </div>
                  <h3 className="mt-4 font-semibold text-[#1B3A5C]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {cap.description}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {cap.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#E8763A] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Factory Section */}
      <section className="bg-[#1B3A5C] py-10 md:py-14" id="factory">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="text-white order-2 lg:order-1">
              {/* <Badge className="bg-white/10 text-white border-0 mb-3">
                Factory Tour
              </Badge> */}
              <h2 className="text-2xl font-bold md:text-3xl">
                Our Manufacturing Facility
              </h2>
              <p className="mt-4 text-white/70 leading-relaxed">
                Our advanced manufacturing facility is equipped with
                state-of-the-art machinery and staffed by experienced
                professionals who take pride in delivering world-class sports
                equipment.
              </p>
              <ul className="mt-5 space-y-2">
                {[
                  "Automated production lines for consistent output",
                  "Strict quality inspection at every stage",
                  "Clean and organized working environment",
                  "Large capacity to handle bulk orders",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-[#E8763A] shrink-0" />
                    <span className="text-white/80">{item}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className="mt-6 bg-[#E8763A] hover:bg-[#d06a30] text-white"
              >
                <Link href="/contact">
                  Schedule a Tour <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3 order-1 lg:order-2">
              {[
                "https://sc04.alicdn.com/kf/H50c90f0792cd431fbfecc56d40ce46e5W/285632906/H50c90f0792cd431fbfecc56d40ce46e5W.jpg",
                "https://sc04.alicdn.com/kf/H05f9e5131fcd42a3a62482cc9d83b81ee/285632906/H05f9e5131fcd42a3a62482cc9d83b81ee.jpg",
                "https://sc04.alicdn.com/kf/Ha881f7d1cf644466b2ade210f77f01af2/285632906/Ha881f7d1cf644466b2ade210f77f01af2.jpg",
                "https://sc04.alicdn.com/kf/H841eef1f46584e39bf6beccbfafd2459m/285632906/H841eef1f46584e39bf6beccbfafd2459m.jpg",
              ].map((src, idx) => (
                <div
                  key={idx}
                  className="aspect-square overflow-hidden rounded-lg"
                >
                  <Image
                    src={src}
                    alt={`Factory ${idx + 1}`}
                    width={300}
                    height={300}
                    className="h-full w-full object-cover"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Milestones - 隐藏里程碑展示，保留代码 */}
      {/* <section className="py-10 md:py-14">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-10 text-center">
            <Badge variant="secondary" className="mb-3">
              Our Journey
            </Badge>
            <h2 className="text-2xl font-bold text-[#1B3A5C] md:text-3xl">
              Company Milestones
            </h2>
          </div>

          <div className="max-w-2xl mx-auto">
            {milestones.map((ms, idx) => (
              <div key={idx} className="flex gap-4 pb-8 last:pb-0">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B3A5C] text-white text-xs font-bold shrink-0">
                    {ms.year.slice(2)}
                  </div>
                  {idx < milestones.length - 1 && (
                    <div className="w-px flex-1 bg-[#1B3A5C]/20 mt-1" />
                  )}
                </div>
                <div className="pb-2">
                  <p className="text-sm font-bold text-[#1B3A5C]">{ms.year}</p>
                  <p className="text-sm text-muted-foreground">{ms.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Main Markets */}
      <section className="bg-gray-50 py-10 md:py-14">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-10 text-center">
            {/* <Badge variant="secondary" className="mb-3">
              Global Reach
            </Badge> */}
            <h2 className="text-2xl font-bold text-[#1B3A5C] md:text-3xl">
              Our Main Markets
            </h2>
            <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
              Serving customers across 150+ countries with reliable supply chain
              and competitive pricing.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "North America",
              "Europe",
              "Southeast Asia",
              "East Asia",
              "South America",
              "Oceania",
              "Middle East",
              "Africa",
              "Central Asia",
              "South Asia",
              "Eastern Europe",
              "Caribbean",
            ].map((market, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center rounded-lg border bg-white p-3 text-center text-sm font-medium text-[#1B3A5C] hover:border-[#E8763A]/30 hover:shadow-sm transition"
              >
                {market}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
