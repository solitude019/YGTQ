/**
 * 首页 — 独立站核心入口
 * 由以下区段组成（从上到下）：
 *   1. HeroSection    — 全屏轮播图，自动 5s 切换
 *   2. StatsBar       — 数据统计条（年限 / 员工 / 出口年限 / 国家数）
 *   3. FeaturedProducts — 精选产品网格（取前 8 个）先去掉
 *   4. ProductCategories — 分类入口卡片（4大分类）
 *   5. WhyChooseUs    — 四大优势介绍
 *   6. AboutPreview   — 公司简介预览 + CTA
 *   7. Testimonials   — 客户评价轮播
 *   8. CTASection     — 底部行动号召区
 */
"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Shield,
  Truck,
  Clock,
  Award,
  ArrowRight,
  CheckCircle2,
  Quote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { heroSlides, products, siteConfig } from "@/lib/site-data";

/* ─────────────── Hero Carousel ───────────────
 * 自动轮播组件，5 秒切换一张，支持左右箭头和指示点手动切换
 * 使用 opacity 过渡实现淡入淡出效果
 */
function HeroSection() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-[200px] md:h-[400px] overflow-hidden bg-[#1B3A5C]">
      {/* Slides */}
      {heroSlides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={idx === 0}
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1B3A5C]/90 via-[#1B3A5C]/60 to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 container mx-auto flex h-full items-center px-4 lg:px-8">
        <div className="max-w-xl text-white">
          <Badge className="mb-4 bg-[#E8763A] hover:bg-[#d06a30] text-white border-0">
            Global Supplier
          </Badge>
          <h1 className="mb-4 text-3xl font-bold leading-tight md:text-5xl">
            {heroSlides[current]?.title}
          </h1>
          <p className="mb-6 text-base text-white/80 md:text-lg">
            {heroSlides[current]?.subtitle}
          </p>
          <div className="flex gap-3">
            <Button
              asChild
              size="lg"
              className="bg-[#E8763A] hover:bg-[#d06a30] text-white"
            >
              <Link href="/products">
                View Products <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="bg-white text-black border-white/30 hover:bg-gray-100"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3">
        <button
          onClick={prev}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/30"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === current
                ? "w-6 bg-[#E8763A]"
                : "w-2 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
        <button
          onClick={next}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/30"
          aria-label="Next slide"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

/* ─────────────── Stats Bar ───────────────
 * 深蓝背景的统计数据条，展示公司核心运营数据
 */
function StatsBar() {
  const stats = [
    { value: "30+", label: "Years Experience" },
    { value: "500+", label: "Employees" },
    { value: "20+", label: "Years Export Experience" },
    { value: "150+", label: "Countries Served" },
  ];

  return (
    <section className="bg-[#1B3A5C]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center py-4 text-center text-white ${
                idx < stats.length - 1
                  ? "md:border-r border-white/10"
                  : ""
              }`}
            >
              <span className="text-xl font-bold md:text-2xl">
                {stat.value}
              </span>
              <span className="mt-1 text-sm text-white/60">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Featured Products ───────────────
 * 精选产品展示区，取产品列表前 8 项以 4 列网格展示
 * 每个卡片包含图片、分类标签、名称、描述、价格和起订量
 */
function FeaturedProducts() {
  const featured = products.slice(0, 4);

  return (
    <section className="py-10 md:py-14">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-7 text-center">
          {/* <Badge variant="secondary" className="mb-2">
            Our Products
          </Badge> */}
          <h2 className="text-2xl font-bold text-[#1B3A5C] md:text-3xl">
            Featured Products
          </h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            Discover our range of premium sports equipment designed for
            professional athletes and enthusiasts worldwide.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative aspect-square overflow-hidden bg-gray-50">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  unoptimized
                />
                <Badge className="absolute top-3 left-3 bg-[#1B3A5C] text-white border-0 text-[10px]">
                  {productCategories.find(
                    (c) => c.slug === product.category
                  )?.name ?? product.category}
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm leading-snug text-[#1B3A5C] line-clamp-2 min-h-[2.5rem]">
                  {product.name}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                  {product.description}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#E8763A]">
                    {product.price}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    MOQ: {product.minOrder}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-7 text-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-[#1B3A5C] text-[#1B3A5C] hover:bg-[#1B3A5C] hover:text-white"
          >
            <Link href="/products">
              View All Products <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

const productCategories = [
  { slug: "pickleball", name: "Pickleball" },
  { slug: "ice-hockey", name: "Ice Hockey" },
  { slug: "beach-tennis", name: "Beach Tennis" },
  { slug: "accessories", name: "Sports Accessories" },
];

/* ─────────────── Product Categories ─────────────── */
function ProductCategories() {
  const categories = [
    {
      name: "Pickleball",
      description: "Premium paddles, balls, nets and accessories for all skill levels",
      image: "https://s.alicdn.com/@sc01/kf/H97d13b9a1bb04563895d50eca6d71cbfP.jpg",
      slug: "pickleball",
      count: 4,
    },
    {
      name: "Ice Hockey",
      description: "Professional sticks, pucks, and protective gear for the game",
      image: "https://s.alicdn.com/@sc02/kf/H82f2ca4674f54985974d201f7eaa1e2cm.jpg",
      slug: "ice-hockey",
      count: 3,
    },
    {
      name: "Beach Tennis",
      description: "Lightweight, durable rackets for competitive beach tennis play",
      image: "https://s.alicdn.com/@sc02/kf/H0a6557af1d164551b8851bf0d232b5a3l.jpg",
      slug: "beach-tennis",
      count: 2,
    },
    {
      name: "Sports Accessories",
      description: "Bags, nets, grip tapes and more to complete your setup",
      image: "https://s.alicdn.com/@sc02/kf/Hd0a68d7ad0844acaba03b824b6b3e4b2E.jpg",
      slug: "accessories",
      count: 3,
    },
  ];

  return (
    <section className="bg-gray-50 py-10 md:py-14">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-7 text-center">
          {/* <Badge variant="secondary" className="mb-2">
            Categories
          </Badge> */}
          <h2 className="text-2xl font-bold text-[#1B3A5C] md:text-3xl">
            Product Categories
          </h2>
          <p className="mt-2 text-muted-foreground">
            Explore our comprehensive range of sports equipment across multiple
            categories.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-xl aspect-[3/4]"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-lg font-bold text-white">{cat.name}</h3>
                <p className="mt-1 text-sm text-white/70 line-clamp-2">
                  {cat.description}
                </p>
                <span className="mt-2 inline-flex items-center text-xs text-[#E8763A] font-medium">
                  Explore <ArrowRight className="ml-1 h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
                <div className="mt-7 text-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-[#1B3A5C] text-[#1B3A5C] hover:bg-[#1B3A5C] hover:text-white"
          >
            <Link href="/products">
              View All Products <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Why Choose Us ─────────────── */
function WhyChooseUs() {
  const features = [
    {
      icon: Shield,
      title: "Quality Assurance",
      description:
        "Stringent quality control at every production stage ensures outstanding product durability and performance.",
    },
    {
      icon: Truck,
      title: "Global Shipping",
      description:
        "Reliable worldwide shipping with multiple logistics options to deliver your products on time, every time.",
    },
    {
      icon: Clock,
      title: "Fast Response",
      description:
        `Average response time within 2 hours. ${siteConfig.responseRate} response rate ensuring your inquiries are always addressed promptly.`,
    },
    {
      icon: Award,
      title: "OEM/ODM Service",
      description:
        "Full customization support from design to packaging. Create your own branded sports equipment line.",
    },
  ];

  return (
    <section className="py-10 md:py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-7 text-center">
          {/* <Badge variant="secondary" className="mb-2">
            Why Us
          </Badge> */}
          <h2 className="text-2xl font-bold text-[#1B3A5C] md:text-3xl">
            Why Choose YGTQ Sports
          </h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            With 30+ years of industry experience, we deliver premium sports
            equipment backed by professional service and reliable supply chain.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group rounded-xl border bg-white p-6 text-center transition-all hover:border-[#1B3A5C]/20 hover:shadow-lg"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#1B3A5C]/5 transition-colors group-hover:bg-[#E8763A]/10">
                <feature.icon className="h-6 w-6 text-[#1B3A5C] group-hover:text-[#E8763A] transition-colors" />
              </div>
              <h3 className="mt-4 font-semibold text-[#1B3A5C]">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── About Preview ─────────────── */
function AboutPreview() {
  return (
    <section className="bg-[#1B3A5C] py-10 md:py-14">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="https://s.alicdn.com/@sc02/kf/H52accb256aa24519911ce8e94c111d93k.jpg"
                alt="YGTQ Sports Factory"
                width={600}
                height={450}
                className="h-full w-full object-cover"
                unoptimized
              />
            </div>
            {/* Stats overlay */}
            <div className="absolute -bottom-4 -right-4 md:bottom-6 md:right-6 rounded-xl bg-[#E8763A] p-5 text-white shadow-lg">
              <div className="text-3xl font-bold">30+</div>
              <div className="text-sm text-white/80">Years of Excellence</div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="text-white">
            {/* <Badge className="bg-white/10 text-white border-0 hover:bg-white/20">
              About Us
            </Badge> */}
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              Your Trusted Sports Equipment Partner
            </h2>
            <p className="mt-4 text-white/70 leading-relaxed">
              Bejing Yuguotianqi Co., Ltd. is a family-owned enterprise dedicated to the high-net-worth group of the fashion sports sector. Weexcel in OEM, ODM and creative customization services, backed by strong independent R&D capabilities, and uphold animpeccable standard for product quality and customer service.
            </p>
            {/* <p className="mt-3 text-white/70 leading-relaxed">
              We have established in-depth and long-term partnerships with business clients across more than 50 countries wordwide,providing one-stop premium fashion sports solutions. Our core value is to help you build a differentiated market position with highprofit margins and competitive edges in your local market, instead of engaging in exhausting price competition.
            </p> */}
            <ul className="mt-5 space-y-2">
              {[
                "500+ employees with specialized expertise",
                "Advanced manufacturing & quality control",
                "OEM/ODM services available",
                "Fast response within 2 hours",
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
              <Link href="/about">
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Testimonials ─────────────── */
function Testimonials() {
  const testimonials = [
    {
      name: "Michael Torres",
      role: "Sports Distributor, USA",
      text: "YGTQ Sports has been our go-to supplier for pickleball equipment for 3 years. Consistent quality and reliable delivery every time.",
    },
    {
      name: "Emma Larsson",
      role: "Retail Chain Buyer, Sweden",
      text: "Their ice hockey sticks offer excellent value. The OEM service allowed us to create our own branded line seamlessly.",
    },
    {
      name: "Kenji Tanaka",
      role: "Sports Club Manager, Japan",
      text: "Outstanding customer service and product range. The beach tennis rackets are a hit with our members.",
    },
  ];

  return (
    <section className="bg-gray-50 py-10 md:py-14">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mb-7 text-center">
          {/* <Badge variant="secondary" className="mb-2">
            Testimonials
          </Badge> */}
          <h2 className="text-2xl font-bold text-[#1B3A5C] md:text-3xl">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, idx) => (
            <Card key={idx} className="border-0 shadow-sm">
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-[#E8763A]/20 mb-3" />
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.text}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B3A5C] text-white text-sm font-bold">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1B3A5C]">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.role}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────── CTA Section ─────────────── */
function CTASection() {
  return (
    <section className="py-8 md:py-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r f p-6 md:p-10 text-center text-[#1B3A5C]">
          <h2 className="text-2xl font-bold md:text-3xl">
            Ready to Start Your Order?
          </h2>
          <p className="mt-3 text-[#1B3A5C] max-w-xl mx-auto">
            Get competitive pricing on premium sports equipment. Contact us today
            for a free quote and product samples.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[#E8763A] hover:bg-[#d06a30] text-white"
            >
              <Link href="/contact">Request a Quote</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-[#24528F] hover:bg-[#1B3A5C] text-white"
            >
              <Link href="/products">Browse Products</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── Main Page ─────────────── */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      {/* <FeaturedProducts /> */}
      <ProductCategories />
      <WhyChooseUs />
      <AboutPreview />
      <Testimonials />
      <CTASection />
    </>
  );
}
