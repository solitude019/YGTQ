/**
 * 产品列表页 — 客户端交互组件
 *
 * 功能：
 *   - 从 URL searchParams 读取初始分类（?category=pickleball）
 *   - 侧边栏：搜索框 + 分类筛选 + 快速联系卡片
 *   - 主内容区：网格/列表视图切换 + 产品卡片
 *   - 支持按分类和关键词组合筛选
 *   - 空结果时展示清除筛选按钮
 *
 * 注意：本组件使用 useSearchParams，必须被 <Suspense> 包裹（见 page.tsx）
 */
"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Grid3X3, List, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { products, productCategories } from "@/lib/site-data";

export default function ProductsContent() {
  const searchParams = useSearchParams();
  /** 从 URL 参数读取初始分类，默认展示全部 */
  const initialCategory = searchParams.get("category") ?? "all";

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");

  /** 根据分类和搜索关键词组合筛选产品 */
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory =
        activeCategory === "all" || p.category === activeCategory;
      const matchSearch =
        searchQuery === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-[#1B3A5C] py-12 md:py-16">
        <div className="container mx-auto px-4 lg:px-8 text-center text-white">
          <h1 className="text-3xl font-bold md:text-4xl">Our Products</h1>
          <p className="mt-2 text-white/60 max-w-xl mx-auto">
            Browse our comprehensive range of premium sports equipment for
            Pickleball, Badminton, Tennis and more.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="sticky top-20 space-y-6">
              {/* Search */}
              <div>
                <h3 className="mb-2 text-sm font-semibold text-[#1B3A5C]">
                  Search
                </h3>
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Categories */}
              <div>
                <h3 className="mb-2 text-sm font-semibold text-[#1B3A5C]">
                  Categories
                </h3>
                <div className="space-y-1">
                  {productCategories.map((cat) => (
                    <button
                      key={cat.slug}
                      onClick={() => setActiveCategory(cat.slug)}
                      className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                        activeCategory === cat.slug
                          ? "bg-[#1B3A5C] text-white font-medium"
                          : "text-foreground hover:bg-gray-100"
                      }`}
                    >
                      {cat.name}
                      <span className="ml-1 text-xs opacity-60">
                        (
                        {cat.slug === "all"
                          ? products.length
                          : products.filter(
                              (p) => p.category === cat.slug
                            ).length}
                        )
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Contact */}
              <div className="rounded-xl bg-[#1B3A5C] p-5 text-white">
                <h3 className="font-semibold">Need Help?</h3>
                <p className="mt-1 text-sm text-white/70">
                  Contact us for custom orders, bulk pricing, or OEM inquiries.
                </p>
                <Button
                  asChild
                  className="mt-3 w-full bg-[#E8763A] hover:bg-[#d06a30] text-white"
                >
                  <Link href="/contact">Get a Quote</Link>
                </Button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <span className="font-medium text-foreground">
                  {filteredProducts.length}
                </span>{" "}
                products
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`rounded-md p-2 transition-colors ${
                    viewMode === "grid"
                      ? "bg-[#1B3A5C] text-white"
                      : "text-muted-foreground hover:bg-gray-100"
                  }`}
                  aria-label="Grid view"
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`rounded-md p-2 transition-colors ${
                    viewMode === "list"
                      ? "bg-[#1B3A5C] text-white"
                      : "text-muted-foreground hover:bg-gray-100"
                  }`}
                  aria-label="List view"
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Products Grid/List */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center">
                <p className="text-muted-foreground">
                  No products found matching your criteria.
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchQuery("");
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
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
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="mt-3 w-full border-[#1B3A5C]/20 text-[#1B3A5C] hover:bg-[#1B3A5C] hover:text-white"
                      >
                        <Link href="/contact">Inquire Now</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <Card
                    key={product.id}
                    className="overflow-hidden border hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col sm:flex-row">
                      <div className="relative h-48 sm:h-auto sm:w-48 shrink-0 bg-gray-50">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <CardContent className="flex-1 p-5">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <Badge className="bg-[#1B3A5C]/10 text-[#1B3A5C] border-0 text-[10px] mb-2">
                              {productCategories.find(
                                (c) => c.slug === product.category
                              )?.name ?? product.category}
                            </Badge>
                            <h3 className="font-semibold text-[#1B3A5C]">
                              {product.name}
                            </h3>
                            <p className="mt-1 text-sm text-muted-foreground">
                              {product.description}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-lg font-bold text-[#E8763A]">
                              {product.price}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              MOQ: {product.minOrder}
                            </div>
                          </div>
                        </div>
                        <div className="mt-3 flex gap-2">
                          <Button
                            asChild
                            size="sm"
                            className="bg-[#E8763A] hover:bg-[#d06a30] text-white"
                          >
                            <Link href="/contact">Inquire Now</Link>
                          </Button>
                          {/* <Button asChild variant="outline" size="sm">
                            <Link href="/contact">Request Sample</Link>
                          </Button> */}
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
