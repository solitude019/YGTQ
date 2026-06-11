/**
 * 全局顶部导航栏
 * - 桌面端：Logo + 水平导航 + CTA 按钮
 * - 移动端：Logo + CTA + 汉堡菜单（侧滑展开）
 * - Products 导航项带有下拉菜单，可直接跳转各产品分类
 * - 使用 sticky 定位 + backdrop-blur 毛玻璃效果
 */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { siteConfig, productCategories } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/** 顶部导航链接配置 */
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  /** 判断当前链接是否激活：普通链接精确匹配，Products 前缀匹配 */
  const isActive = (href: string) =>
    href === "/products"
      ? pathname.startsWith("/products")
      : pathname === href;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1B3A5C]">
            <span className="text-sm font-bold text-white">TQ</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold leading-tight text-[#1B3A5C]">
              YGTQ Sports
            </p>
            <p className="text-[10px] leading-tight text-muted-foreground">
              Beijing Yuguo Tianqi
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) =>
            link.href === "/products" ? (
              <DropdownMenu key={link.href}>
                <DropdownMenuTrigger asChild>
                  <button
                    className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
                      pathname.startsWith("/products")
                        ? "bg-accent text-[#1B3A5C] font-semibold"
                        : "text-foreground"
                    }`}
                  >
                    {link.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center">
                  {productCategories
                    .filter((c) => c.slug !== "all")
                    .map((cat) => (
                      <DropdownMenuItem key={cat.slug} asChild>
                        <Link
                          href={`/products?category=${cat.slug}`}
                          className="cursor-pointer"
                        >
                          {cat.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
                  pathname === link.href
                    ? "bg-accent text-[#1B3A5C] font-semibold"
                    : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Button
            asChild
            className="hidden sm:inline-flex bg-[#E8763A] hover:bg-[#d06a30] text-white"
          >
            <Link href="/contact">Get a Quote</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t bg-white">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent ${
                  pathname === link.href
                    ? "bg-accent text-[#1B3A5C] font-semibold"
                    : "text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t mt-2">
              <p className="px-3 py-1 text-xs font-semibold text-muted-foreground uppercase">
                Product Categories
              </p>
              {productCategories
                .filter((c) => c.slug !== "all")
                .map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/products?category=${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-2 text-sm text-foreground hover:bg-accent block"
                  >
                    {cat.name}
                  </Link>
                ))}
            </div>
            <Button
              asChild
              className="mt-2 bg-[#E8763A] hover:bg-[#d06a30] text-white"
            >
              <Link href="/contact" onClick={() => setMobileOpen(false)}>
                Get a Quote
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
