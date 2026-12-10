import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Globe,
  Heart,
  LayoutGrid,
  MapPin,
  Moon,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sun,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, formatSum } from '../data/seedData';

const CITIES = ['Toshkent', 'Samarqand', 'Buxoro', 'Andijon', 'Namangan', "Farg'ona"];
const LANGS = [
  { code: 'uz', label: "O'z" },
  { code: 'ru', label: 'Ru' },
  { code: 'en', label: 'En' },
];

export default function Navbar() {
  const { products, cartCount, favorites, settings, updateSettings, lang, t } = useStore();
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const navigate = useNavigate();

  const isDark = settings.colorMode === 'dark';

  const suggestions =
    query.trim().length > 0
      ? products
          .filter(
            (p) =>
              p.title.toLowerCase().includes(query.toLowerCase()) ||
              p.category.toLowerCase().includes(query.toLowerCase())
          )
          .slice(0, 5)
      : [];

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    navigate(trimmed ? `/catalog?q=${encodeURIComponent(trimmed)}` : '/catalog');
  };

  return (
    <>
      {/* Top Utility Bar (like uzum.uz) */}
      <div className="uzum-topbar">
        <div className="container uzum-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px', position: 'relative' }}>
            <button
              type="button"
              onClick={() => setCityOpen((v) => !v)}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--text-primary)',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer',
              }}
            >
              <MapPin size={14} color="var(--accent)" />
              <span>{settings.city || 'Toshkent'}</span>
              <ChevronDown size={13} />
            </button>

            {cityOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  marginTop: '8px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-strong)',
                  borderRadius: '12px',
                  padding: '6px',
                  zIndex: 95,
                  minWidth: '160px',
                  boxShadow: '0 18px 40px rgba(0,0,0,0.18)',
                }}
              >
                {CITIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      updateSettings({ city: c });
                      setCityOpen(false);
                    }}
                    style={{
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                      padding: '8px 12px',
                      border: 'none',
                      borderRadius: '8px',
                      background: settings.city === c ? 'var(--accent-soft)' : 'transparent',
                      color: settings.city === c ? 'var(--accent)' : 'var(--text-primary)',
                      fontWeight: settings.city === c ? 700 : 500,
                      cursor: 'pointer',
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}

            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Truck size={14} color="var(--accent)" />
              <span>{t.freeDelivery}</span>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/orders" style={{ fontWeight: 500 }}>
              {t.orderStatus}
            </Link>
            <Link to="/admin" style={{ fontWeight: 600, color: 'var(--accent)' }}>
              {t.sellerAdmin}
            </Link>

            {/* Language Switcher (Til) */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '2px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '999px',
                padding: '2px',
              }}
              aria-label="Tilni tanlash"
            >
              <Globe size={13} color="var(--accent)" style={{ marginLeft: '6px', marginRight: '2px' }} />
              {LANGS.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => updateSettings({ lang: item.code })}
                  style={{
                    border: 'none',
                    borderRadius: '999px',
                    padding: '3px 8px',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    background: lang === item.code ? 'var(--accent)' : 'transparent',
                    color: lang === item.code ? 'var(--accent-ink)' : 'var(--text-secondary)',
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Dark / Light Mode Button */}
            <button
              type="button"
              onClick={() =>
                updateSettings({ colorMode: isDark ? 'light' : 'dark' })
              }
              style={{
                background: isDark ? 'var(--accent)' : 'var(--bg-surface)',
                color: isDark ? 'var(--accent-ink)' : 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '999px',
                padding: '4px 11px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 700,
              }}
              title="Yorug' / Tungi rejim"
            >
              {isDark ? <Sun size={13} /> : <Moon size={13} />}
              <span>{isDark ? t.lightMode : t.darkMode}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="uzum-header-sticky">
        <div className="container">
          <div className="uzum-header-main">
            <Link to="/" className="brand-logo">
              <span className="brand-mark">U</span>
              <span>{settings.brandName}</span>
              <span className="brand-badge">PRO</span>
            </Link>

            <button
              type="button"
              className={`katalog-btn ${megaOpen ? 'open' : ''}`}
              onClick={() => setMegaOpen((v) => !v)}
            >
              {megaOpen ? <X size={17} /> : <LayoutGrid size={17} />}
              <span>{t.catalog}</span>
            </button>

            <form
              className="nav-search"
              onSubmit={handleSearch}
              onFocus={() => setSearchOpen(true)}
            >
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchOpen(true);
                }}
              />
              <button type="submit" className="nav-search-btn" aria-label="Qidirish">
                <Search size={17} />
              </button>

              {searchOpen && suggestions.length > 0 && (
                <div className="search-dropdown">
                  {suggestions.map((item) => (
                    <Link
                      key={item.id}
                      to={`/product/${item.id}`}
                      onClick={() => setSearchOpen(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '8px 10px',
                        borderRadius: '10px',
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '8px',
                          objectFit: 'cover',
                        }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: '13.5px',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {item.title}
                        </div>
                        <div className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
                          {formatSum(item.price)}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </form>

            <div className="nav-actions">
              <NavLink
                to="/orders"
                className={({ isActive }) =>
                  `nav-pill-link ${isActive ? 'active' : ''}`
                }
              >
                <PackageCheck size={17} />
                <span>{t.orders}</span>
              </NavLink>

              <NavLink
                to="/favorites"
                className={({ isActive }) =>
                  `nav-pill-link ${isActive ? 'active' : ''}`
                }
              >
                <Heart size={17} />
                <span>{t.favorites}</span>
                {favorites.length > 0 && (
                  <span className="count-badge">{favorites.length}</span>
                )}
              </NavLink>

              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  `nav-pill-link ${isActive ? 'active' : ''}`
                }
              >
                <ShoppingBag size={17} />
                <span>{t.cart}</span>
                {cartCount > 0 && <span className="count-badge">{cartCount}</span>}
              </NavLink>

              {/* Quick Dark Mode Button in Header too */}
              <button
                type="button"
                className="btn btn-ghost btn-icon"
                onClick={() => updateSettings({ colorMode: isDark ? 'light' : 'dark' })}
                title={isDark ? t.lightMode : t.darkMode}
                aria-label="Dark mode toggle"
              >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
              </button>

              <Link to="/admin" className="btn btn-accent btn-sm">
                <ShieldCheck size={15} />
                <span>{t.admin}</span>
              </Link>
            </div>
          </div>

          {/* Horizontal Category Strip */}
          <div className="uzum-cat-strip">
            <NavLink to="/catalog" end className="uzum-cat-link">
              🔥 {t.weeklyHits}
            </NavLink>
            {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
              <NavLink
                key={cat.id}
                to={`/catalog/${cat.slug}`}
                className={({ isActive }) =>
                  `uzum-cat-link ${isActive ? 'active' : ''}`
                }
              >
                {t.categories?.[cat.slug] || cat.name}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Mega Catalog Dropdown */}
        {megaOpen && (
          <div className="mega-menu">
            <div className="container">
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '14px',
                }}
              >
                {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
                  const count = products.filter((p) => p.category === cat.slug).length;
                  return (
                    <Link
                      key={cat.id}
                      to={`/catalog/${cat.slug}`}
                      onClick={() => setMegaOpen(false)}
                      style={{
                        padding: '14px 16px',
                        borderRadius: '14px',
                        background: 'var(--bg-surface-2)',
                        border: '1px solid var(--border-subtle)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                      }}
                    >
                      <span style={{ fontWeight: 700, fontSize: '14.5px' }}>
                        {t.categories?.[cat.slug] || cat.name}
                      </span>
                      <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
                        {count} ta →
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
