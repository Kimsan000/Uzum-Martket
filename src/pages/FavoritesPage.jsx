import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function FavoritesPage() {
  const { products, favorites } = useStore();
  const favProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      <div style={{ marginBottom: '24px' }}>
        <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
          SAQLANGANLAR
        </span>
        <h1 className="font-display" style={{ fontSize: '32px', margin: '6px 0 0' }}>
          Sevimli mahsulotlar ({favProducts.length})
        </h1>
      </div>

      {favProducts.length === 0 ? (
        <div className="surface-panel" style={{ textAlign: 'center', padding: '60px 24px' }}>
          <Heart size={38} color="var(--accent)" style={{ marginBottom: '12px' }} />
          <h3 className="font-display">Sevimlilar ro‘yxati bo‘sh</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Yoqtirgan mahsulotlaringizdagi yurakcha belgisini bosing.
          </p>
          <Link to="/catalog" className="btn btn-accent">
            Katalogga qaytish
          </Link>
        </div>
      ) : (
        <div className="products-grid">
          {favProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
