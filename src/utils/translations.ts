export type TranslationKey =
  | 'home'
  | 'cart'
  | 'wishlist'
  | 'search'
  | 'login'
  | 'categories'
  | 'featured_products'
  | 'welcome_message'
  | 'secure_transaction'
  | 'shop_by_category'
  | 'view_all'
  | 'curated_collections'
  | 'shop_now'
  | 'new_arrivals'
  | 'curated_for_you'
  | 'explore_collections'

export const translations: Record<string, Record<TranslationKey, string>> = {
  English: {
    home: 'Home',
    cart: 'Cart',
    wishlist: 'Wishlist',
    search: 'Search',
    login: 'Login',
    categories: 'Categories',
    featured_products: 'Featured Products',
    welcome_message: 'Welcome to Monash Lite',
    secure_transaction: '100% Secure Transaction',
    shop_by_category: 'Shop by Category',
    view_all: 'View All',
    curated_collections: 'Curated Collections',
    shop_now: 'Shop Now',
    new_arrivals: 'New Arrivals',
    curated_for_you: 'Curated for You',
    explore_collections: 'Explore Collections',
  },
  Bangla: {
    home: 'হোম',
    cart: 'কার্ট',
    wishlist: 'উইশলিস্ট',
    search: 'অনুসন্ধান',
    login: 'লগইন',
    categories: 'ক্যাটাগরি',
    featured_products: 'সেরা পণ্য',
    welcome_message: 'মোনাশ লাইটে স্বাগতম',
    secure_transaction: '১০০% নিরাপদ লেনদেন',
    shop_by_category: 'ক্যাটাগরি অনুযায়ী কেনাকাটা',
    view_all: 'সব দেখুন',
    curated_collections: 'কিউরেটেড কালেকশন',
    shop_now: 'এখনই কিনুন',
    new_arrivals: 'নতুন আগমন',
    curated_for_you: 'আপনার জন্য সেরা',
    explore_collections: 'কালেকশন অন্বেষণ করুন',
  },
  Spanish: {
    home: 'Inicio',
    cart: 'Carrito',
    wishlist: 'Lista de Deseos',
    search: 'Buscar',
    login: 'Iniciar Sesión',
    categories: 'Categorías',
    featured_products: 'Productos Destacados',
    welcome_message: 'Bienvenido a Monash Lite',
    secure_transaction: 'Transacción 100% Segura',
    shop_by_category: 'Compra por Categoría',
    view_all: 'Ver Todo',
    curated_collections: 'Colecciones Curadas',
    shop_now: 'Compra Ahora',
    new_arrivals: 'Nuevas Llegadas',
    curated_for_you: 'Curado para Ti',
    explore_collections: 'Explorar Colecciones',
  },
  French: {
    home: 'Accueil',
    cart: 'Panier',
    wishlist: 'Liste de Souhaits',
    search: 'Rechercher',
    login: 'Connexion',
    categories: 'Catégories',
    featured_products: 'Produits en Vedette',
    welcome_message: 'Bienvenue sur Monash Lite',
    secure_transaction: 'Transaction 100% Sécurisée',
    shop_by_category: 'Magasiner par Catégorie',
    view_all: 'Voir Tout',
    curated_collections: 'Collections Organisées',
    shop_now: 'Acheter Maintenant',
    new_arrivals: 'Nouvelles Arrivées',
    curated_for_you: 'Organisé pour Vous',
    explore_collections: 'Explorer les Collections',
  },
  Chinese: {
    home: '主页',
    cart: '购物车',
    wishlist: '愿望清单',
    search: '搜索',
    login: '登录',
    categories: '类别',
    featured_products: '特色产品',
    welcome_message: '欢迎来到 Monash Lite',
    secure_transaction: '100% 安全交易',
    shop_by_category: '按类别购物',
    view_all: '查看全部',
    curated_collections: '精选系列',
    shop_now: '立即购买',
    new_arrivals: '新品上市',
    curated_for_you: '为您精选',
    explore_collections: '探索系列',
  },
}
