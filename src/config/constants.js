import {
  House,
  Tags,
  Truck,
  Warehouse,
  ShoppingCart,
  ShoppingBag,
  Users,
  Building2,
  UserRound,
  HandCoins,
  ListOrdered,
} from "lucide-react";

export const sidebaritems = [
  {
    title: "Home",
    link: "/",
    icon: House,
  },
  {
    title: "Categories",
    link: "/categories",
    icon: Tags,
  },
  {
    title: "Suppliers",
    link: "/suppliers",
    icon: Truck,
  },
  {
    title: "Warehouses",
    link: "/warehouses",
    icon: Warehouse,
  },
  {
    title: "Customers",
    link: "/customers",
    icon: Users,
  },
  // {
  //   title: "Inventory",
  //   link: "/inventory",
  //   icon: Store,
  // },

  {
    title: "Purchase RFQs",
    link: "/rfqs",
    icon: ListOrdered,
  },
  {
    title: "Sale RFQs",
    link: "/sales-rfqs",
    icon: ListOrdered,
  },
  {
    title: "Purchase Orders",
    link: "/purchase-orders",
    icon: ShoppingCart,
  },
  // {
  //   title: "Qutations",
  //   link: "/qutations",
  //   icon: FileText,
  // },
  {
    title: "Sale Orders",
    link: "/sale-orders",
    icon: ShoppingBag,
  },

  {
    title: "Departments",
    link: "/departments",
    icon: Building2,
  },
  {
    title: "Employees",
    link: "/employees",
    icon: UserRound,
  },
  {
    title: "Advances",
    link: "/advances",
    icon: HandCoins,
  },
  // {
  //   title: "Settings",
  //   link: "/settings",
  //   icon: Settings,
  // },
];

export const languages = [
  { name: "english", code: "en" },
  { name: "arabic", code: "ar" },
];

export const data = [
  {
    id: 1,
    name: "آيفون 16 برو آيفون 16 برو آيفون 16 برو آيفون 16 برو",
    is_featured: true,
    is_active: true,
  },
  {
    id: 2,
    name: "سامسونج جالاكسي S25",
    is_featured: false,
    is_active: true,
  },
  {
    id: 3,
    name: "لابتوب لينوفو ThinkPad",
    is_featured: true,
    is_active: false,
  },
  {
    id: 4,
    name: "سماعات AirPods Pro",
    is_featured: false,
    is_active: true,
  },
  {
    id: 5,
    name: "ساعة Apple Watch Ultra",
    is_featured: true,
    is_active: true,
  },
  {
    id: 6,
    name: "كاميرا كانون EOS R8",
    is_featured: false,
    is_active: false,
  },
  {
    id: 7,
    name: "شاشة LG UltraWide 34",
    is_featured: true,
    is_active: true,
  },
  {
    id: 8,
    name: "كيبورد ميكانيكي Logitech",
    is_featured: false,
    is_active: true,
  },
  {
    id: 9,
    name: "ماوس Logitech MX Master 3S",
    is_featured: true,
    is_active: false,
  },
  {
    id: 10,
    name: "طابعة HP LaserJet Pro",
    is_featured: false,
    is_active: true,
  },
];
