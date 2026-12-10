import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  Percent,
  ShieldCheck,
  Shirt,
  Sparkles,
  Truck,
  Zap,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/seedData';
import ProductCard from '../components/ProductCard';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    badge: 'YANGI MAVSUM • -40% GACHA',
    title: 'Moda va Kiyimlar: Kuz–Qish Premium Kolleksiya',
    subtitle:
      'Kashmir paltolar, oversize xudilar, krossovkalar va charm aksessuarlar — 1 kunda uyingizgacha bepul.',
    ctaText: 'Kiyimlarni ko‘rish',
    ctaLink: '/catalog/moda',
    gradient: 'linear-gradient(125deg, #1b0538 0%, #4800a8 52%, #7000ff 100%)',
    image:
      'https://images.unsplash.com/photo-1483985988635-f677e1e928a5?auto=format&fit=crop&w=1100&q=80',
  },
  {
    id: 'slide-2',
    badge: 'BEAUTY20 • -20% PROMOKOD',
    title: 'Go‘zallik & Original Parfyumeriya Olami',
    subtitle:
      'Dyson Airwrap, La Roche-Posay zardoblari, YSL, Dior va Tom Ford — 100% original sertifikatlangan mahsulotlar.',
    ctaText: 'Go‘zallik bo‘limi',
    ctaLink: '/catalog/gozallik',
    gradient: 'linear-gradient(125deg, #2b0736 0%, #7a095b 52%, #c9184a 100%)',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1100&q=80',
  },
  {
    id: 'slide-3',
    badge: '0% FOIZ • 12 OYGACHA NASIYA',
    title: 'Flagman Smartfonlar va Gaming Texnika',
    subtitle:
      'iPhone 16 Pro Max, MacBook Air M3, PlayStation 5 Slim — boshlang‘ich to‘lovsiz qulay oylik to‘lov.',
    ctaText: 'Elektronikaga o‘tish',
    ctaLink: '/catalog/elektronika',
    gradient: 'linear-gradient(125deg, #0b1026 0%, #1d2671 52%, #4f46e5 100%)',
    image:
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1100&q=80',
  },
];

export default function HomePage() {
  const { products, showToast, t } = useStore();
  const [selectedCat, setSelectedCat] = useState('all');
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(id);
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];
  const activeCatInfo = CATEGORIES.find((c) => c.id === selectedCat);

  const filteredProducts =
    selectedCat === 'all'
      ? products.filter((p) => p.featured).slice(0, 8)
      : products.filter((p) => p.category === selectedCat);

  const fashionProducts = products.filter((p) => p.category === 'moda').slice(0, 4);
  const beautyProducts = products.filter((p) => p.category === 'gozallik').slice(0, 4);
  const electronicsProducts = products.filter((p) => p.category === 'elektronika').slice(0, 4);
  const flashDrops = products.filter((p) => p.flashDrop).slice(0, 4);

  const copyPromo = (code) => {
    navigator.clipboard?.writeText(code);
    showToast(`${code} promokodi nusxalandi!`);
  };

  return (
    <div className="container">
      {/* Next-Gen Uzum Hero Carousel */}
      <section
        className="hero-carousel"
        style={{ background: currentSlide.gradient }}
      >
        <div className="hero-carousel-content">
          <span
            style={{
              display: 'inline-block',
              background: '#ffff00',
              color: '#14161c',
              fontFamily: 'var(--font-mono)',
              fontSize: '11.5px',
              fontWeight: 700,
              padding: '5px 12px',
              borderRadius: '999px',
              marginBottom: '16px',
            }}
          >
            {currentSlide.badge}
          </span>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(28px, 3.6vw, 46px)',
              lineHeight: 1.08,
              margin: '0 0 14px',
            }}
          >
            {currentSlide.title}
          </h1>

          <p
            style={{
              color: 'rgba(255,255,255,0.86)',
              fontSize: '15.5px',
              lineHeight: 1.55,
              maxWidth: '500px',
              margin: '0 0 26px',
            }}
          >
            {currentSlide.subtitle}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <Link
              to={currentSlide.ctaLink}
              className="btn"
              style={{ background: '#ffffff', color: '#14161c', fontWeight: 700 }}
            >
              <span>{currentSlide.ctaText}</span>
              <ArrowRight size={17} />
            </Link>

            <button
              type="button"
              className="btn"
              style={{
                background: 'rgba(255,255,255,0.14)',
                color: '#ffffff',
                borderColor: 'rgba(255,255,255,0.28)',
                backdropFilter: 'blur(8px)',
              }}
              onClick={() => copyPromo('NEXUS10')}
            >
              Promokod: NEXUS10
            </button>
          </div>
        </div>

        <div className="hero-carousel-media">
          <img src={currentSlide.image} alt={currentSlide.title} />
        </div>

        <button
          type="button"
          className="carousel-arrow"
          style={{ left: '14px' }}
          onClick={() =>
            setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          aria-label="Oldingi slayd"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          type="button"
          className="carousel-arrow"
          style={{ right: '14px' }}
          onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Keyingi slayd"
        >
          <ChevronRight size={20} />
        </button>

        <div className="carousel-dots">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className={`carousel-dot ${idx === slideIdx ? 'active' : ''}`}
              onClick={() => setSlideIdx(idx)}
              aria-label={`Slayd ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Quick Promo Action Tiles */}
      <section className="quick-tiles">
        <Link to="/catalog/gozallik" className="quick-tile">
          <div className="quick-tile-icon">
            <Sparkles size={20} />
          </div>
          <div>
            <div>Go‘zallik & Parfyum</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500 }}>
              22+ original mahsulot
            </div>
          </div>
        </Link>

        <Link to="/catalog/moda" className="quick-tile">
          <div className="quick-tile-icon">
            <Shirt size={20} />
          </div>
          <div>
            <div>Moda & Kiyimlar</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500 }}>
              22+ yangi kolleksiya
            </div>
          </div>
        </Link>

        <Link to="/catalog" className="quick-tile">
          <div className="quick-tile-icon">
            <Percent size={20} />
          </div>
          <div>
            <div>0% Halol Nasiya</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500 }}>
              12 oygacha bo‘lib to‘lash
            </div>
          </div>
        </Link>

        <Link to="/orders" className="quick-tile">
          <div className="quick-tile-icon">
            <Truck size={20} />
          </div>
          <div>
            <div>1 Kunda Yetkazish</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500 }}>
              Buyurtma kuzatuvi
            </div>
          </div>
        </Link>
      </section>

      {/* Category Filter Grid (strictly shows only selected category when chosen) */}
      <section style={{ marginTop: '44px' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '16px',
          }}
        >
          <h2 className="font-display" style={{ fontSize: '26px', margin: 0 }}>
            {selectedCat === 'all'
              ? t.popularTitle
              : `${t.categories?.[selectedCat] || activeCatInfo?.name} (${filteredProducts.length})`}
          </h2>

          <Link
            to={selectedCat === 'all' ? '/catalog' : `/catalog/${selectedCat}`}
            className="btn btn-ghost btn-sm"
          >
            <span>
              {selectedCat === 'all'
                ? `${t.allProducts} (${products.length})`
                : t.goToSection}
            </span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="category-dock" style={{ marginBottom: '20px' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`cat-chip ${selectedCat === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCat(cat.id)}
            >
              {t.categories?.[cat.slug] || cat.name}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Show separate curated section shelves only when viewing 'Barchasi' */}
      {selectedCat === 'all' && (
        <>
          <section className="collection-split">
            <Link to="/catalog/moda" className="collection-banner">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80"
                alt="Moda va Kiyimlar"
                className="collection-banner-bg"
              />
              <div className="collection-banner-overlay" />
              <div style={{ position: 'relative', zIndex: 2 }}>
                <span className="discount-tag">MODA & KIYIMLAR</span>
                <h3 className="font-display" style={{ fontSize: '25px', margin: '12px 0 6px' }}>
                  Kuz–Qish Editorial Kolleksiya
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', margin: 0, maxWidth: '360px' }}>
                  Kashmir paltolar, oversize xudilar, krossovkalar va charm aksessuarlar.
                </p>
              </div>
              <div style={{ position: 'relative', zIndex: 2, display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#ffff00', fontWeight: 700, fontSize: '14px' }}>
                <span>Kiyimlarni ko‘rish</span>
                <ArrowRight size={16} />
              </div>
            </Link>

            <Link to="/catalog/gozallik" className="collection-banner">
              <img
                src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=80"
                alt="Go'zallik va Parfyumeriya"
                className="collection-banner-bg"
              />
              <div className="collection-banner-overlay" />
              <div style={{ position: 'relative', zIndex: 2 }}>
                <span className="discount-tag">GO‘ZALLIK & PARFYUM</span>
                <h3 className="font-display" style={{ fontSize: '25px', margin: '12px 0 6px' }}>
                  Original Kosmetika & Parvarish
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px', margin: 0, maxWidth: '360px' }}>
                  Dyson Airwrap, La Roche-Posay zardoblari, YSL, Dior va Tom Ford parfyumlari.
                </p>
              </div>
              <div style={{ position: 'relative', zIndex: 2, display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#ffff00', fontWeight: 700, fontSize: '14px' }}>
                <span>Go‘zallik bo‘limiga</span>
                <ArrowRight size={16} />
              </div>
            </Link>
          </section>

          {beautyProducts.length > 0 && (
            <section style={{ marginTop: '54px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '18px',
                }}
              >
                <h2 className="font-display" style={{ fontSize: '25px', margin: 0 }}>
                  {t.beautyTitle}
                </h2>
                <Link to="/catalog/gozallik" className="btn btn-ghost btn-sm">
                  {t.allProducts} (22) <ArrowRight size={14} />
                </Link>
              </div>

              <div className="products-grid">
                {beautyProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}

          {fashionProducts.length > 0 && (
            <section style={{ marginTop: '54px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '18px',
                }}
              >
                <h2 className="font-display" style={{ fontSize: '25px', margin: 0 }}>
                  {t.fashionTitle}
                </h2>
                <Link to="/catalog/moda" className="btn btn-ghost btn-sm">
                  {t.allProducts} (22) <ArrowRight size={14} />
                </Link>
              </div>

              <div className="products-grid">
                {fashionProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}

          {electronicsProducts.length > 0 && (
            <section style={{ marginTop: '54px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '18px',
                }}
              >
                <h2 className="font-display" style={{ fontSize: '25px', margin: 0 }}>
                  {t.electronicsTitle}
                </h2>
                <Link to="/catalog/elektronika" className="btn btn-ghost btn-sm">
                  {t.allProducts} (22) <ArrowRight size={14} />
                </Link>
              </div>

              <div className="products-grid">
                {electronicsProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}

          {flashDrops.length > 0 && (
            <section style={{ marginTop: '54px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '18px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Flame size={22} color="var(--accent)" />
                  <h2 className="font-display" style={{ fontSize: '25px', margin: 0 }}>
                    {t.flashTitle}
                  </h2>
                </div>
                <Link to="/catalog" className="btn btn-ghost btn-sm">
                  {t.seeAll} <ArrowRight size={14} />
                </Link>
              </div>

              <div className="products-grid">
                {flashDrops.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* Admin / Ecosystem Banner */}
      <section
        className="surface-panel"
        style={{
          marginTop: '56px',
          padding: '32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '24px',
        }}
      >
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
          <Truck size={24} color="var(--accent)" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontWeight: 700, marginBottom: '4px' }}>1 kunda bepul yetkazish</div>
            <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              Buyurtmalarni shahar punktlari va kuryer orqali tezkor oling.
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
          <Zap size={24} color="var(--accent)" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontWeight: 700, marginBottom: '4px' }}>0% Halol Nasiya</div>
            <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              Har bir tovar sahifasida 3, 6, 12 va 24 oylik to‘lov kalkulyatori mavjud.
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <ShieldCheck size={24} color="var(--accent)" style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: 700, marginBottom: '4px' }}>Parol bilan himoyalangan Admin</div>
              <div style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                Tovar qo‘shish, buyurtma va ranglarni boshqaring.
              </div>
            </div>
          </div>
          <Link to="/admin" className="btn btn-accent btn-sm">
            Admin
          </Link>
        </div>
      </section>
    </div>
  );
}
