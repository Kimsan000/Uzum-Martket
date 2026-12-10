import { useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/seedData';
import ProductCard from '../components/ProductCard';

export default function CatalogPage() {
  const { products, t } = useStore();
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const activeCategory = category || 'all';
  const queryParam = searchParams.get('q') || '';
  const [sortBy, setSortBy] = useState('featured');
  const [onlyDiscount, setOnlyDiscount] = useState(false);

  const filtered = useMemo(() => {
    const q = queryParam.trim().toLowerCase();
    let list = products.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      const queryMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku?.toLowerCase().includes(q);
      const discMatch = !onlyDiscount || (p.oldPrice && p.oldPrice > p.price);
      return catMatch && queryMatch && discMatch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [products, activeCategory, queryParam, sortBy, onlyDiscount]);

  const selectCategory = (slug) => {
    navigate(slug === 'all' ? '/catalog' : `/catalog/${slug}`);
  };

  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '16px',
          marginBottom: '24px',
        }}
      >
        <div>
          <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
            UZUM NEXUS KATALOG
          </span>
          <h1 className="font-display" style={{ fontSize: '34px', margin: '6px 0 0' }}>
            {t.categories?.[activeCategory] ||
              CATEGORIES.find((c) => c.slug === activeCategory)?.name ||
              t.allProducts}{' '}
            <span className="font-mono" style={{ fontSize: '18px', color: 'var(--text-muted)' }}>
              ({filtered.length})
            </span>
          </h1>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              className="input-ctrl"
              style={{ paddingLeft: '36px', width: '240px', borderRadius: '999px' }}
              placeholder="Nom yoki SKU bo'yicha..."
              value={queryParam}
              onChange={(e) => {
                const val = e.target.value;
                setSearchParams(val ? { q: val } : {});
              }}
            />
          </div>

          <button
            type="button"
            className={`btn btn-sm ${onlyDiscount ? 'btn-accent' : 'btn-ghost'}`}
            onClick={() => setOnlyDiscount((v) => !v)}
          >
            <SlidersHorizontal size={14} />
            <span>{t.onlyDiscounts}</span>
          </button>

          <select
            className="input-ctrl"
            style={{ width: 'auto', borderRadius: '999px', padding: '9px 16px' }}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="featured">{t.sortPopular}</option>
            <option value="price-asc">{t.sortAsc}</option>
            <option value="price-desc">{t.sortDesc}</option>
            <option value="rating">{t.sortRating}</option>
          </select>
        </div>
      </div>

      <div className="category-dock" style={{ marginBottom: '24px' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`cat-chip ${activeCategory === cat.slug ? 'active' : ''}`}
            onClick={() => selectCategory(cat.slug)}
          >
            {t.categories?.[cat.slug] || cat.name}
          </button>
        ))}
      </div>

      {queryParam && (
        <div
          style={{
            marginBottom: '18px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '14px',
            color: 'var(--text-secondary)',
          }}
        >
          <span>
            Qidiruv: <strong style={{ color: 'var(--text-primary)' }}>"{queryParam}"</strong> —{' '}
            {filtered.length} ta natija
          </span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setSearchParams({})}
          >
            <X size={13} /> Tozalash
          </button>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="surface-panel" style={{ textAlign: 'center', padding: '60px 24px' }}>
          <h3 className="font-display" style={{ marginTop: 0 }}>
            Hech qanday mahsulot topilmadi
          </h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Qidiruv so‘rovini yoki kategoriya filtrini o‘zgartirib ko‘ring.
          </p>
          <button
            type="button"
            className="btn btn-accent"
            onClick={() => {
              setOnlyDiscount(false);
              setSearchParams({});
              navigate('/catalog');
            }}
          >
            Filtrlarni tozalash
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
