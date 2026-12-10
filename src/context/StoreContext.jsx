import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  SEED_ORDERS,
  SEED_PRODUCTS,
  SEED_PROMOS,
  SEED_SETTINGS,
} from '../data/seedData';
import { TRANSLATIONS } from '../data/translations';

const STORAGE_KEY = 'uzum_nexus_store_v5';
const ADMIN_AUTH_KEY = 'uzum_nexus_admin_auth';

const loadInitialState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        products: parsed.products ?? SEED_PRODUCTS,
        orders: parsed.orders ?? SEED_ORDERS,
        promos: parsed.promos ?? SEED_PROMOS,
        settings: { ...SEED_SETTINGS, ...(parsed.settings || {}) },
        cart: parsed.cart ?? [],
        favorites: parsed.favorites ?? ['prd-moda-01', 'prd-gozallik-01'],
      };
    }
  } catch {
    // Fallback to seed state if storage is unreadable
  }
  return {
    products: SEED_PRODUCTS,
    orders: SEED_ORDERS,
    promos: SEED_PROMOS,
    settings: SEED_SETTINGS,
    cart: [],
    favorites: ['prd-moda-01', 'prd-gozallik-01'],
  };
};

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [toasts, setToasts] = useState([]);
  const [adminAuth, setAdminAuth] = useState(() => {
    try {
      return sessionStorage.getItem(ADMIN_AUTH_KEY) === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    const theme = state.settings?.accentTheme || 'uzum';
    const mode = state.settings?.colorMode || 'light';
    document.documentElement.setAttribute('data-accent', theme);
    document.documentElement.setAttribute('data-mode', mode);
  }, [state.settings?.accentTheme, state.settings?.colorMode]);

  const showToast = (message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  // Cart Actions
  const addToCart = (product, variant, qty = 1) => {
    const chosenVariant = variant || product.variants?.[0] || 'Standart';
    setState((prev) => {
      const existing = prev.cart.find(
        (item) => item.productId === product.id && item.variant === chosenVariant
      );
      const nextCart = existing
        ? prev.cart.map((item) =>
            item.productId === product.id && item.variant === chosenVariant
              ? { ...item, qty: Math.min(item.qty + qty, product.stock || 99) }
              : item
          )
        : [
            ...prev.cart,
            {
              productId: product.id,
              title: product.title,
              price: product.price,
              oldPrice: product.oldPrice,
              image: product.image,
              variant: chosenVariant,
              qty,
            },
          ];
      return { ...prev, cart: nextCart };
    });
    showToast(`"${product.title.slice(0, 28)}..." savatga qo'shildi`);
  };

  const updateCartQty = (productId, variant, delta) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart
        .map((item) =>
          item.productId === productId && item.variant === variant
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0),
    }));
  };

  const removeFromCart = (productId, variant) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter(
        (item) => !(item.productId === productId && item.variant === variant)
      ),
    }));
  };

  const clearCart = () => setState((prev) => ({ ...prev, cart: [] }));

  // Favorites
  const toggleFavorite = (productId) => {
    setState((prev) => {
      const exists = prev.favorites.includes(productId);
      const favorites = exists
        ? prev.favorites.filter((id) => id !== productId)
        : [...prev.favorites, productId];
      showToast(exists ? 'Sevimlilardan olib tashlandi' : 'Sevimlilarga saqlandi');
      return { ...prev, favorites };
    });
  };

  // Orders
  const placeOrder = ({
    customerName,
    phone,
    city,
    deliveryType,
    paymentMethod,
    promoCode,
    discountAmount,
    total,
  }) => {
    const newOrder = {
      id: `ORD-${Math.floor(8945 + Math.random() * 1000)}`,
      createdAt: new Date().toISOString(),
      customerName,
      phone,
      city,
      deliveryType,
      paymentMethod,
      status: 'Yangi',
      promoCode: promoCode || '',
      discountAmount: discountAmount || 0,
      total,
      items: state.cart.map((c) => ({
        productId: c.productId,
        title: c.title,
        variant: c.variant,
        price: c.price,
        qty: c.qty,
      })),
    };

    setState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      cart: [],
      products: prev.products.map((p) => {
        const bought = prev.cart
          .filter((c) => c.productId === p.id)
          .reduce((sum, c) => sum + c.qty, 0);
        return bought > 0 ? { ...p, stock: Math.max(0, p.stock - bought) } : p;
      }),
    }));

    showToast(`Buyurtma ${newOrder.id} qabul qilindi!`);
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
    showToast(`${orderId} holati "${status}" ga o'zgartirildi`);
  };

  // Admin: Products CRUD
  const addProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: `prd-${Date.now().toString().slice(-5)}`,
      sku:
        productData.sku ||
        `NX-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
      rating: productData.rating ?? 4.9,
      reviewsCount: productData.reviewsCount ?? 1,
    };
    setState((prev) => ({
      ...prev,
      products: [newProduct, ...prev.products],
    }));
    showToast(`"${newProduct.title}" katalogga qo'shildi`);
  };

  const updateProduct = (id, updates) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
    showToast('Mahsulot ma’lumotlari yangilandi');
  };

  const deleteProduct = (id) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
      cart: prev.cart.filter((c) => c.productId !== id),
      favorites: prev.favorites.filter((fid) => fid !== id),
    }));
    showToast("Mahsulot o'chirildi");
  };

  // Admin: Promo Codes
  const addPromoCode = (promo) => {
    const code = promo.code.trim().toUpperCase();
    setState((prev) => ({
      ...prev,
      promos: [
        { ...promo, code, active: true },
        ...prev.promos.filter((p) => p.code !== code),
      ],
    }));
    showToast(`Promo-kod ${code} yaratildi`);
  };

  const togglePromoCode = (code) => {
    setState((prev) => ({
      ...prev,
      promos: prev.promos.map((p) =>
        p.code === code ? { ...p, active: !p.active } : p
      ),
    }));
  };

  const deletePromoCode = (code) => {
    setState((prev) => ({
      ...prev,
      promos: prev.promos.filter((p) => p.code !== code),
    }));
    showToast(`Promo-kod ${code} o'chirildi`);
  };

  const validatePromo = (rawCode, subtotal) => {
    const code = rawCode.trim().toUpperCase();
    const found = state.promos.find((p) => p.code === code && p.active);
    if (!found) return { ok: false, error: 'Promo-kod topilmadi yoki faol emas' };
    if (subtotal < found.minOrder) {
      return {
        ok: false,
        error: `Minimal xarid ${found.minOrder.toLocaleString('uz-UZ')} so'm bo'lishi kerak`,
      };
    }
    return { ok: true, promo: found };
  };

  // Admin: Settings & Reset
  const loginAdmin = (password) => {
    const expected = state.settings?.adminPassword || 'admin2026';
    if (password === expected) {
      setAdminAuth(true);
      try {
        sessionStorage.setItem(ADMIN_AUTH_KEY, '1');
      } catch {
        // ignore storage errors
      }
      showToast('Admin panelga muvaffaqiyatli kirdingiz');
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setAdminAuth(false);
    try {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
    } catch {
      // ignore storage errors
    }
    showToast('Admin paneldan chiqildi');
  };

  const updateSettings = (updates) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
    }));
    showToast('Sayt sozlamalari saqlandi');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({
      products: SEED_PRODUCTS,
      orders: SEED_ORDERS,
      promos: SEED_PROMOS,
      settings: SEED_SETTINGS,
      cart: [],
      favorites: ['prd-moda-01', 'prd-gozallik-01'],
    });
    showToast('Barcha ma’lumotlar boshlang‘ich holatga qaytarildi');
  };

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.qty, 0),
    [state.cart]
  );

  const cartSubtotal = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [state.cart]
  );

  const lang = state.settings?.lang || 'uz';
  const t = TRANSLATIONS[lang] || TRANSLATIONS.uz;

  const value = {
    ...state,
    lang,
    t,
    cartCount,
    cartSubtotal,
    toasts,
    showToast,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleFavorite,
    placeOrder,
    updateOrderStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    addPromoCode,
    togglePromoCode,
    deletePromoCode,
    validatePromo,
    adminAuth,
    loginAdmin,
    logoutAdmin,
    updateSettings,
    resetDemoData,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};
