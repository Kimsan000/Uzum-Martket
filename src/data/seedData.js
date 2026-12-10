import { FULL_CATALOG_PRODUCTS } from './catalogItems';

export const CATEGORIES = [
  { id: 'all', name: 'Barchasi', slug: 'all' },
  { id: 'moda', name: 'Moda & Kiyimlar', slug: 'moda' },
  { id: 'gozallik', name: "Go'zallik & Parfyum", slug: 'gozallik' },
  { id: 'elektronika', name: 'Elektronika', slug: 'elektronika' },
  { id: 'gadjetlar', name: 'Gadjetlar', slug: 'gadjetlar' },
  { id: 'uy-texnika', name: 'Uy & Texnika', slug: 'uy-texnika' },
  { id: 'gaming', name: 'Gaming & Pro', slug: 'gaming' },
];

export const SEED_PRODUCTS = FULL_CATALOG_PRODUCTS;

export const SEED_ORDERS = [
  {
    id: 'ORD-8941',
    createdAt: '2026-12-09T14:22:00',
    customerName: 'Sardorbek Alimov',
    phone: '+998 90 412 55 10',
    city: 'Toshkent, Chilonzor 9-kvartal',
    deliveryType: 'Kuryer (24 soat)',
    paymentMethod: 'Uzum Nasiya (12 oy)',
    status: 'Yetkazildi',
    promoCode: 'NEXUS10',
    discountAmount: 1649000,
    total: 14841000,
    items: [
      {
        productId: 'prd-elektronika-01',
        title: 'iPhone 16 Pro Max 256GB Desert Titanium',
        variant: 'Desert Titanium',
        price: 16490000,
        qty: 1,
      },
    ],
  },
  {
    id: 'ORD-8942',
    createdAt: '2026-12-09T18:05:00',
    customerName: 'Madina Karimova',
    phone: '+998 93 778 21 09',
    city: 'Samarqand, Amir Temur ko‘chasi 14',
    deliveryType: 'Uzum Punkti',
    paymentMethod: 'Payme / Karta',
    status: "Yo'lda",
    promoCode: '',
    discountAmount: 0,
    total: 7640000,
    items: [
      {
        productId: 'prd-gozallik-01',
        title: 'Dyson Airwrap i.d. Multi-Styler Complete Long',
        variant: 'Strawberry Bronze',
        price: 6850000,
        qty: 1,
      },
      {
        productId: 'prd-gozallik-02',
        title: 'La Roche-Posay Hyalu B5 & Vitamin C10 Zardob To‘plami',
        variant: '2x 30ml Duo Set',
        price: 790000,
        qty: 1,
      },
    ],
  },
  {
    id: 'ORD-8943',
    createdAt: '2026-12-10T09:40:00',
    customerName: 'Jasur Toshmatov',
    phone: '+998 99 102 33 44',
    city: 'Toshkent, Yunusobod 4-mavze',
    deliveryType: 'Kuryer (24 soat)',
    paymentMethod: 'Click',
    status: 'Tayyorlanmoqda',
    promoCode: '',
    discountAmount: 0,
    total: 2480000,
    items: [
      {
        productId: 'prd-moda-01',
        title: 'Oversize Cashmere Trench Palto — Urban Edition',
        variant: 'Qora (M)',
        price: 1890000,
        qty: 1,
      },
      {
        productId: 'prd-moda-02',
        title: 'Heavyweight 480gsm Streetwear Hoodie — Obsidian',
        variant: 'Qora (S)',
        price: 590000,
        qty: 1,
      },
    ],
  },
  {
    id: 'ORD-8944',
    createdAt: '2026-12-10T15:18:00',
    customerName: 'Nilufar Rustamova',
    phone: '+998 97 550 88 12',
    city: 'Buxoro, Mustaqillik ko‘chasi 8',
    deliveryType: 'Uzum Punkti',
    paymentMethod: 'Naqd / Terminal',
    status: 'Yangi',
    promoCode: 'UZUM2026',
    discountAmount: 439500,
    total: 2490500,
    items: [
      {
        productId: 'prd-gozallik-04',
        title: 'Tom Ford Ombre Leather Eau de Parfum 100ml',
        variant: '100 ml EDP',
        price: 2390000,
        qty: 1,
      },
      {
        productId: 'prd-gozallik-03',
        title: 'YSL Rouge Pur Couture Velvet Matte Lab Bo‘yog‘i',
        variant: '21 Rouge Paradoxe',
        price: 540000,
        qty: 1,
      },
    ],
  },
];

export const SEED_PROMOS = [
  { code: 'NEXUS10', discountPercent: 10, active: true, minOrder: 500000 },
  { code: 'UZUM2026', discountPercent: 15, active: true, minOrder: 1500000 },
  { code: 'BEAUTY20', discountPercent: 20, active: true, minOrder: 800000 },
];

export const SEED_SETTINGS = {
  brandName: 'UZUM MARKET',
  lang: 'uz', // 'uz' | 'ru' | 'en'
  colorMode: 'light', // 'light' | 'dark'
  accentTheme: 'uzum', // 'uzum' | 'lime' | 'coral' | 'cyan'
  city: 'Toshkent',
  adminPassword: 'admin2026',
  tickerText:
    "UZUM PLUS • 1 KUNDA BEPUL YETKAZIB BERISH • 0% NASIYA 12 OYGACHA • PROMOKOD: NEXUS10 (-10%) • BEAUTY20 (-20%)",
  heroHeadline: 'Moda, go‘zallik va texnologiya — bir kunda qo‘lingizda.',
  heroSubtext:
    'Yangi avlod Uzum Market: kiyimlar, original kosmetika-parfyumeriya va eng so‘nggi gadjetlar 0% nasiya bilan.',
};

export const formatSum = (value) => {
  const num = Number(value) || 0;
  return `${num.toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;
};
