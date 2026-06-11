/**
 * 站点全局配置 — 公司基本信息、联系方式、运营数据
 * 修改公司信息时只需编辑此处，全站自动同步
 */
export const siteConfig = {
  name: "Beijing Yuguo Tianqi Trading Co., Ltd.",
  shortName: "YGTQ Sports",
  description:
    "Professional manufacturer and global supplier specializing in premium Pickleball, Ice Hockey, Beach Tennis equipment and sports accessories.",
  url: "https://tianqifactory.com",
  email: "yuguotianqi@hotmail.com",
  phone: "+86-18618437055",
  address: "Beijing, China",
  responseTime: "≤2h",
  responseRate: "98.09%",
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
  { slug: "badminton", name: "Badminton" },
  { slug: "tennis", name: "Tennis" },
  { slug: "accessories", name: "Sports Accessories" },
];

/** 全部产品列表 — 图片引用自阿里巴巴国际站 CDN */
export const products: Product[] = [
  {
    id: "pickleball-paddle-01",
    name: "Carbon Fiber Pickleball Paddle",
    category: "pickleball",
    image:"/product/pickball01.jpg",
    description:"",
    minOrder: "500 Pieces",
    price: "$15.00 - $35.00",
  },
  {
    id: "pickleball-paddle-02",
    name: "Fiberglass Pickleball Paddle",
    category: "pickleball",
    image:"/product/pickball02.jpg",
    description:"",
    minOrder: "500 Pieces",
    price: "$12.00 - $28.00",
  },
  {
    id: "pickleball-paddle-03",
    name: "Graphite Pickleball Paddle Set",
    category: "pickleball",
    image:"/product/pickball03.jpg",
    description:"",
    minOrder: "500 Sets",
    price: "$25.00 - $50.00",
  },
  {
    id: "pickleball-paddle-04",
    name: "Graphite Pickleball Paddle Set",
    category: "pickleball",
    image:"/product/pickball04.jpg",
    description:"",
    minOrder: "500 Sets",
    price: "$25.00 - $50.00",
  },
  {
    id: "pickleball-paddle-05",
    name: "Graphite Pickleball Paddle Set",
    category: "pickleball",
    image:"/product/pickball05.jpg",
    description:"",
    minOrder: "500 Sets",
    price: "$25.00 - $50.00",
  },
  {
    id: "pickleball-paddle-06",
    name: "Graphite Pickleball Paddle Set",
    category: "pickleball",
    image:"/product/pickball06.jpg",
    description:"",
    minOrder: "500 Sets",
    price: "$25.00 - $50.00",
  },
  {
    id: "badminton-01",
    name: "Composite Ice Hockey Stick",
    category: "badminton",
    image:"/product/badminton01.avif",
    description:"",
    minOrder: "500 Pieces",
    price: "$20.00 - $55.00",
  },
  {
    id: "badminton-02",
    name: "Junior Ice Hockey Stick",
    category: "badminton",
    image:"/product/badminton02.avif",
    description:"",
    minOrder: "500 Pieces",
    price: "$12.00 - $25.00",
  },
  {
    id: "badminton-03",
    name: "Official Ice Hockey Puck",
    category: "badminton",
    image:"/product/badminton03.avif",
    description:"",
    minOrder: "500 Pieces",
    price: "$0.80 - $1.50",
  },
  {
    id: "badminton-04",
    name: "Official Ice Hockey Puck",
    category: "badminton",
    image:"/product/badminton04.jpg",
    description:"",
    minOrder: "500 Pieces",
    price: "$0.80 - $1.50",
  },
  {
    id: "badminton-05",
    name: "Official Ice Hockey Puck",
    category: "badminton",
    image:"/product/badminton05.jpg",
    description:"",
    minOrder: "500 Pieces",
    price: "$0.80 - $1.50",
  },
  {
    id: "badminton-06",
    name: "Official Ice Hockey Puck",
    category: "badminton",
    image:"/product/badminton06.jpg",
    description:"",
    minOrder: "500 Pieces",
    price: "$0.80 - $1.50",
  },
  {
    id: "tennis-01",
    name: "Professional Beach Tennis Racket",
    category: "tennis",
    image:"/product/tennis01.jpg",
    description:"",
    minOrder: "500 Pieces",
    price: "$18.00 - $40.00",
  },
  {
    id: "tennis-02",
    name: "Beach Tennis Racket Set",
    category: "tennis",
    image:"/product/tennis02.png",
    description:"",
    minOrder: "500 Sets",
    price: "$30.00 - $60.00",
  },
  {
    id: "accessor-01",
    name: "Premium Overgrip Tape",
    category: "accessories",
    image:"/product/accessor01.jpg",
    description:"",
    minOrder: "500 Pieces",
    price: "$0.50 - $1.20",
  },
  {
    id: "accessor-02",
    name: "Portable Pickleball Net System",
    category: "accessories",
    image:"/product/accessor02.jpg",
    description:"",
    minOrder: "500 Sets",
    price: "$35.00 - $65.00",
  },
  {
    id: "accessor-03",
    name: "Multi-Sport Equipment Bag",
    category: "accessories",
    image:"/product/accessor03.jpg",
    description:"",
    minOrder: "500 Pieces",
    price: "$5.00 - $12.00",
  },
];

/** 首页 Hero 轮播图配置 — 每张包含背景图、主标题、副标题 */
export const heroSlides = [
  {
    image: "/factory-gate.jpg",
    title: "Premium Pickleball Equipment",
    subtitle:
      "Professional-grade paddles, balls, and accessories for players at every level",
  },
  {
    image:"/首页-1.jpg",
    title: "Ice Hockey Gear",
    subtitle:
      "High-performance sticks, pucks, and protective gear built for the game",
  },
  {
    image: "/首页-2.jpg",
    title: "Beach Tennis Collection",
    subtitle:
      "Lightweight, durable rackets designed for competitive beach tennis play",
  },
];
