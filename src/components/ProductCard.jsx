import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatSum } from '../data/seedData';

export default function ProductCard({ product }) {
  const { favorites, toggleFavorite, addToCart, t } = useStore();
  const isFav = favorites.includes(product.id);

  const discountPct =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;

  const monthly = Math.round(product.price / 12);

  return (
    <article className="product-card">
      <div className="product-media">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src =
                'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80';
            }}
          />
        </Link>

        <div className="product-badges">
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {discountPct > 0 && <span className="discount-tag">-{discountPct}%</span>}
            {product.badge && (
              <span
                style={{
                  background: 'rgba(8,10,15,0.78)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: '#fff',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10.5px',
                  fontWeight: 700,
                  padding: '4px 9px',
                  borderRadius: '999px',
                }}
              >
                {product.badge}
              </span>
            )}
          </div>

          <button
            type="button"
            className={`fav-float-btn ${isFav ? 'active' : ''}`}
            onClick={() => toggleFavorite(product.id)}
            aria-label="Sevimlilarga qo'shish"
          >
            <Heart size={16} fill={isFav ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <div className="product-body">
        <div className="product-meta-row">
          <span className="font-mono" style={{ textTransform: 'uppercase' }}>
            {product.category}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#fbbf24', fontWeight: 600 }}>
            <Star size={13} fill="#fbbf24" />
            {product.rating}
            <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>
              ({product.reviewsCount})
            </span>
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="product-title">
          {product.title}
        </Link>

        {product.variants?.length > 0 && (
          <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
            {product.variants.slice(0, 3).map((v) => (
              <span
                key={v}
                style={{
                  fontSize: '11px',
                  color: 'var(--text-secondary)',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border-subtle)',
                  padding: '2px 7px',
                  borderRadius: '6px',
                }}
              >
                {v}
              </span>
            ))}
          </div>
        )}

        <div className="nasiya-pill">
          {t.perMonth} {formatSum(monthly)} • 12 {t.monthShort}
        </div>

        <div className="product-footer">
          <div>
            {product.oldPrice > product.price && (
              <div className="price-old">{formatSum(product.oldPrice)}</div>
            )}
            <div className="price-now">{formatSum(product.price)}</div>
          </div>

          <button
            type="button"
            className="btn btn-accent btn-icon"
            disabled={product.stock <= 0}
            onClick={() => addToCart(product)}
            title={product.stock > 0 ? "Savatga qo'shish" : 'Tugagan'}
          >
            <ShoppingBag size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}
