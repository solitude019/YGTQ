/**
 * 产品列表页（服务端组件）
 *
 * ⚠️ 架构说明：本页面拆分为两层
 *   - page.tsx（本文件）：服务端组件，负责导出 metadata 和提供 Suspense 边界
 *   - products-content.tsx：客户端组件，包含 useSearchParams 等客户端逻辑
 *
 * 拆分原因：Next.js 要求使用 useSearchParams 的组件必须包裹在 <Suspense> 中，
 * 否则静态预渲染（SSG）阶段会报错导致构建失败。
 * 参考：https://nextjs.org/docs/messages/missing-suspense-with-csr-bailout
 */
import { Suspense } from "react";
import ProductsContent from "./products-content";

export const metadata = {
  title: "Products",
  description:
    "Browse our comprehensive range of premium sports equipment for Pickleball, Ice Hockey, Beach Tennis and more.",
};

export default function ProductsPage() {
  return (
    <Suspense>
      <ProductsContent />
    </Suspense>
  );
}
