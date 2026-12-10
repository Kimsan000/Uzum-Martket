import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatSum } from '../data/seedData';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, favorites, toggleFavorite } = useStore();

  const product = products.find((p) => p.id === id);
  const [chosenVariant, setChosenVariant] = useState('');
  const [months, setMonths] = useState(12);

  const selectedVariant =
    product?.variants?.includes(chosenVariant)
      ? chosenVariant
      : product?.variants?.[0] || 'Standart';

  if (!product) {
    return (
      <div className="container" style={{ paddingTop: '60px', textAlign: 'center' }}>
        <div className="surface-panel">
          <h2>Mahsulot topilmadi</h2>
          <Link to="/catalog" className="btn btn-accent">
            Katalogga qaytish
          </Link>
        </div>
      </div>
    );
  }

  const isFav = favorites.includes(product.id);
  const monthlyPrice = Math.round(product.price / months);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleInstantBuy = () => {
    addToCart(product, selectedVariant, 1);
    navigate('/checkout');
  };

  return (
    <div className="container" style={{ paddingTop: '28px' }}>
      <button
        type="button"
        className="btn btn-ghost btn-sm"
        style={{ marginBottom: '22px' }}
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={15} /> Orqaga
      </button>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '32px',
          alignItems: 'start',
        }}
      >
        {/* Image Frame */}
        <div
          className="bento-card"
          style={{ padding: '16px', background: 'var(--bg-surface)' }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: '100%',
              aspectRatio: '1 / 1',
              objectFit: 'cover',
              borderRadius: '20px',
              display: 'block',
            }}
          />
        </div>

        {/* Info & Purchase Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span className="discount-tag">{product.category.toUpperCase()}</span>
            <span className="font-mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              SKU: {product.sku}
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                color: '#fbbf24',
                fontSize: '13.5px',
                fontWeight: 600,
              }}
            >
              <Star size={14} fill="#fbbf24" /> {product.rating} ({product.reviewsCount} ta sharh)
            </span>
          </div>

          <h1 className="font-display" style={{ fontSize: 'clamp(26px, 3.2vw, 38px)', margin: 0, lineHeight: 1.12 }}>
            {product.title}
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: 1.65, margin: 0 }}>
            {product.description}
          </p>

          {/* Variants */}
          {product.variants?.length > 0 && (
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '10px' }}>
                Variantni tanlang: <span style={{ color: 'var(--text-primary)' }}>{selectedVariant}</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {product.variants.map((v) => (
                  <button
                    key={v}
                    type="button"
                    className={`cat-chip ${selectedVariant === v ? 'active' : ''}`}
                    style={{ padding: '8px 15px', fontSize: '13px' }}
                    onClick={() => setChosenVariant(v)}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Price + Installment Calculator */}
          <div className="surface-panel" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', flexWrap: 'wrap' }}>
              <span className="font-mono" style={{ fontSize: '30px', fontWeight: 700, color: 'var(--accent)' }}>
                {formatSum(product.price)}
              </span>
              {product.oldPrice > product.price && (
                <span className="price-old" style={{ fontSize: '16px' }}>
                  {formatSum(product.oldPrice)}
                </span>
              )}
            </div>

            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Zap size={15} color="var(--accent)" /> Uzum Nasiya (0%):
                </span>
                <span className="font-mono" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                  {formatSum(monthlyPrice)} / oy
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                {[3, 6, 12, 24].map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`btn btn-sm ${months === m ? 'btn-accent' : 'btn-ghost'}`}
                    onClick={() => setMonths(m)}
                  >
                    {m} oy
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-accent"
              style={{ flex: 1, minWidth: '190px' }}
              disabled={product.stock <= 0}
              onClick={() => addToCart(product, selectedVariant, 1)}
            >
              <ShoppingBag size={18} />
              <span>{product.stock > 0 ? "Savatga qo'shish" : 'Omborda tugagan'}</span>
            </button>

            <button
              type="button"
              className="btn btn-ghost"
              disabled={product.stock <= 0}
              onClick={handleInstantBuy}
            >
              Hoziroq xarid
            </button>

            <button
              type="button"
              className="btn btn-ghost btn-icon"
              onClick={() => toggleFavorite(product.id)}
              title="Sevimlilarga"
            >
              <Heart size={18} fill={isFav ? '#ff4d5e' : 'none'} color={isFav ? '#ff4d5e' : 'currentColor'} />
            </button>
          </div>

          {/* Specs & Guarantees */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Truck size={15} color="var(--accent)" /> Ertaga yetkazib beriladi
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={15} color="var(--accent)" /> Omborda: {product.stock} dona
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Check size={15} color="var(--accent)" /> 12 oy kafolat
            </span>
          </div>

          {product.specs && (
            <div className="surface-panel" style={{ padding: '18px 20px' }}>
              <div className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)', marginBottom: '12px' }}>
                TEXNIK XUSUSIYATLAR
              </div>
              <div style={{ display: 'grid', gap: '10px' }}>
                {Object.entries(product.specs).map(([key, val]) => (
                  <div
                    key={key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '12px',
                      fontSize: '13.5px',
                      borderBottom: '1px dashed var(--border-subtle)',
                      paddingBottom: '6px',
                    }}
                  >
                    <span style={{ color: 'var(--text-muted)' }}>{key}</span>
                    <span style={{ fontWeight: 600, textAlign: 'right' }}>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section style={{ marginTop: '64px' }}>
          <h2 className="font-display" style={{ fontSize: '24px', marginBottom: '20px' }}>
            O‘xshash mahsulotlar
          </h2>
          <div className="products-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
