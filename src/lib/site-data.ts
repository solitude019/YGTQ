/**
 * 站点全局配置 — 公司基本信息、联系方式、运营数据
 * 修改公司信息时只需编辑此处，全站自动同步
 */
export const siteConfig = {
  name: "Beijing Yuguo Tianqi Trading Co., Ltd.",
  shortName: "YGTQ Sports",
  description:
    "Professional manufacturer and global supplier specializing in premium Pickleball, Ice Hockey, Beach Tennis equipment and sports accessories.",
  url: "https://bjygtq.en.alibaba.com",
  email: "yuguotianqi@hotmail.com",
  phone: "+86-18618437055",
  address: "Beijing, China",
  // responseTime: "≤2h",
  // responseRate: "98.09%",
  employees: "501 - 1000 People",
  yearEstablished: 2015,
};

/** 产品数据类型定义 */
export type Product = {
  id: string;        // 唯一标识，用于列表 key 和路由
  name: string;      // 产品名称
  category: string;  // 所属分类 slug，对应 productCategories 中的 slug
  image: string;     // 产品主图 URL（阿里云 CDN）
  description: string;
  minOrder: string;  // 最小起订量，B2B 关键信息
  price: string;     // 价格区间，批发价格式
};

/**
 * 产品分类列表 — 用于侧边栏筛选、导航下拉菜单等
 * slug "all" 为全部分类的占位，不出现在下拉菜单中
 */
export const productCategories = [
  { slug: "all", name: "All Products" },
  { slug: "pickleball", name: "Pickleball" },
  { slug: "shuttlecock", name: "Shuttlecock" },
  { slug: "badminton-racket", name: "Badminton racket" },
  { slug: "beach-tennis", name: "Beach Tennis" },
  { slug: "accessories", name: "Sports Accessories" },
];

/** 全部产品列表 — 图片引用自阿里巴巴国际站 CDN */
export const products: Product[] = [
  {
    id: "pickleball-paddle-01",
    name: "Carbon Fiber Pickleball Paddle",
    category: "pickleball",
    image:
      "https://sc04.alicdn.com/kf/H50c90f0792cd431fbfecc56d40ce46e5W/285632906/H50c90f0792cd431fbfecc56d40ce46e5W.jpg",
    description:
      "Premium carbon fiber face pickleball paddle with honeycomb core for excellent control and power.",
    minOrder: "50 Pieces",
    price: "$15.00 - $35.00",
  },
  {
    id: "pickleball-paddle-02",
    name: "Fiberglass Pickleball Paddle",
    category: "pickleball",
    image:
      "https://sc04.alicdn.com/kf/H05f9e5131fcd42a3a62482cc9d83b81ee/285632906/H05f9e5131fcd42a3a62482cc9d83b81ee.jpg",
    description:
      "Durable fiberglass pickleball paddle with comfortable grip, suitable for all skill levels.",
    minOrder: "50 Pieces",
    price: "$12.00 - $28.00",
  },
  {
    id: "pickleball-paddle-03",
    name: "Graphite Pickleball Paddle Set",
    category: "pickleball",
    image:
      "https://sc04.alicdn.com/kf/Ha881f7d1cf644466b2ade210f77f01af2/285632906/Ha881f7d1cf644466b2ade210f77f01af2.jpg",
    description:
      "Lightweight graphite pickleball paddle set including paddles and balls for complete gameplay.",
    minOrder: "30 Sets",
    price: "$25.00 - $50.00",
  },
  {
    id: "pickleball-ball-01",
    name: "Tournament Grade Pickleball Balls",
    category: "pickleball",
    image:
      "https://sc04.alicdn.com/kf/H841eef1f46584e39bf6beccbfafd2459m/285632906/H841eef1f46584e39bf6beccbfafd2459m.jpg",
    description:
      "High durability pickleball balls meeting USAPA tournament standards with consistent bounce.",
    minOrder: "100 Pieces",
    price: "$1.50 - $3.00",
  },
  {
    id: "ice-hockey-stick-01",
    name: "Composite Ice Hockey Stick",
    category: "ice-hockey",
    image:
      "https://sc04.alicdn.com/kf/Hfd502da0bab3481e8c03249bc40eda298/285632906/Hfd502da0bab3481e8c03249bc40eda298.jpg",
    description:
      "Professional composite ice hockey stick with optimized flex profile for maximum shot power.",
    minOrder: "30 Pieces",
    price: "$20.00 - $55.00",
  },
  {
    id: "ice-hockey-stick-02",
    name: "Junior Ice Hockey Stick",
    category: "ice-hockey",
    image:
      "https://sc04.alicdn.com/kf/Hcddd21c06f234732b3b19d64a832e430F/285632906/Hcddd21c06f234732b3b19d64a832e430F.jpg",
    description:
      "Lightweight junior ice hockey stick designed for young players with proper flex and blade pattern.",
    minOrder: "50 Pieces",
    price: "$12.00 - $25.00",
  },
  {
    id: "ice-hockey-puck-01",
    name: "Official Ice Hockey Puck",
    category: "ice-hockey",
    image:
      "https://sc04.alicdn.com/kf/He347d2fa186645cc9a9810da1a1eed76S/285632906/He347d2fa186645cc9a9810da1a1eed76S.jpg",
    description:
      "Standard regulation ice hockey pucks made from premium vulcanized rubber for consistent performance.",
    minOrder: "200 Pieces",
    price: "$0.80 - $1.50",
  },
  {
    id: "beach-tennis-01",
    name: "Professional Beach Tennis Racket",
    category: "beach-tennis",
    image:
      "https://sc04.alicdn.com/kf/Hf69be933a9584294828d8dc3e0ce635dY/285632906/Hf69be933a9584294828d8dc3e0ce635dY.jpg",
    description:
      "High-performance beach tennis racket with carbon frame for superior control and power on sand.",
    minOrder: "30 Pieces",
    price: "$18.00 - $40.00",
  },
  {
    id: "beach-tennis-02",
    name: "Beach Tennis Racket Set",
    category: "beach-tennis",
    image:
      "https://sc04.alicdn.com/kf/H37b5ec51a3ef4ac8bac97231ea331f15z/285632906/H37b5ec51a3ef4ac8bac97231ea331f15z.jpg",
    description:
      "Complete beach tennis set with rackets and balls, ideal for recreational and competitive play.",
    minOrder: "20 Sets",
    price: "$30.00 - $60.00",
  },
  {
    id: "sports-bag-01",
    name: "Multi-Sport Equipment Bag",
    category: "accessories",
    image:
      "https://sc04.alicdn.com/kf/H721e4874134c4670929b5548c1ad64c4u/285632906/H721e4874134c4670929b5548c1ad64c4u.jpg",
    description:
      "Spacious multi-sport equipment bag with multiple compartments for paddles, sticks, and accessories.",
    minOrder: "100 Pieces",
    price: "$5.00 - $12.00",
  },
  {
    id: "pickleball-net-01",
    name: "Portable Pickleball Net System",
    category: "accessories",
    image:
      "https://sc04.alicdn.com/kf/H1bf3699080da41899da0c7ced09cf4bbN/285632906/H1bf3699080da41899da0c7ced09cf4bbN.jpg",
    description:
      "Easy-setup portable pickleball net system meeting official USAPA specifications for court dimensions.",
    minOrder: "20 Sets",
    price: "$35.00 - $65.00",
  },
  {
    id: "grip-tape-01",
    name: "Premium Overgrip Tape",
    category: "accessories",
    image:
      "https://sc04.alicdn.com/kf/H1a79556e2e5147f594483b383b6f7316r/285632906/H1a79556e2e5147f594483b383b6f7316r.jpg",
    description:
      "High-absorption premium overgrip tape for pickleball paddles and rackets with anti-slip texture.",
    minOrder: "500 Pieces",
    price: "$0.50 - $1.20",
  },
];

/** 首页 Hero 轮播图配置 — 每张包含背景图、主标题、副标题 */
export const heroSlides = [
  {
    image:
      "https://s.alicdn.com/@sc01/kf/H97d13b9a1bb04563895d50eca6d71cbfP.jpg",
    title: "Premium Pickleball Equipment",
    subtitle:
      "Professional-grade paddles, balls, and accessories for players at every level",
  },
  {
    image:
      "https://s.alicdn.com/@sc02/kf/H52accb256aa24519911ce8e94c111d93k.jpg",
    title: "Ice Hockey Gear",
    subtitle:
      "High-performance sticks, pucks, and protective gear built for the game",
  },
  {
    image:
      "https://s.alicdn.com/@sc02/kf/Hd0a68d7ad0844acaba03b824b6b3e4b2E.jpg",
    title: "Beach Tennis Collection",
    subtitle:
      "Lightweight, durable rackets designed for competitive beach tennis play",
  },
];
