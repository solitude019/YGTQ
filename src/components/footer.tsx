/**
 * 全局页脚
 * - 四栏布局：公司简介 + 产品链接 + 公司链接 + 支持/社交
 * - 深蓝背景（品牌主色 #1B3A5C），白色文字
 * - 底部版权栏 + 法律链接
 * - 社交媒体图标预留链接
 */
import Link from "next/link";
import { siteConfig } from "@/lib/site-data";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

/** 页脚链接分组 — Products / Company / Support */
const footerLinks = {
  products: [
    { label: "Pickleball", href: "/products?category=pickleball" },
    { label: "Shuttlecock", href: "/products?category=shuttlecock" },
    { label: "Badminton racket", href: "/products?category=badminton-racket" },
    { label: "Beach Tennis", href: "/products?category=beach-tennis" },
    { label: "Sports Accessories", href: "/products?category=accessories" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Factory Tour", href: "/about#factory" },
    { label: "Quality Control", href: "/about#quality" },
  ],
  support: [
    { label: "Get a Quote", href: "/contact" },
    { label: "Sample Request", href: "/contact" },
    { label: "OEM/ODM Service", href: "/contact" },
    { label: "Shipping Info", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#1B3A5C] text-white">
      <div className="container mx-auto px-2 lg:px-8">
        {/* Main Footer */}
        <div className="grid gap-4 py-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                <span className="text-sm font-bold text-white">YQ</span>
              </div>
              <div>
                <p className="text-sm font-bold leading-tight">YGTQ Sports</p>
                <p className="text-[10px] leading-tight text-white/60">
                  Beijing Yuguo Tianqi
                </p>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Professional manufacturer and global supplier specializing in
              premium Pickleball, Ice Hockey, Beach Tennis equipment and sports
              accessories.
            </p>
            <div className="space-y-2 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{siteConfig.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <span>{siteConfig.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <span>{siteConfig.email}</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">
              Products
            </h3>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">
              Company
            </h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">
              Support
            </h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            {/* <div className="mt-6 flex gap-3">
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Twitter"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div> */}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-white/50">
              © {new Date().getFullYear()} {siteConfig.name}. All rights
              reserved.
            </p>
            <div className="flex gap-4 text-xs text-white/50">
              <Link href="#" className="hover:text-white/70">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white/70">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
