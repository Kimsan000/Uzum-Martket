import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatSum } from '../data/seedData';

export default function CartPage() {
  const {
    cart,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    validatePromo,
  } = useStore();
  const navigate = useNavigate();

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = validatePromo(promoInput, cartSubtotal);
    if (!res.ok) {
      setPromoError(res.error);
      setAppliedPromo(null);
    } else {
      setPromoError('');
      setAppliedPromo(res.promo);
    }
  };

  const discountAmount = appliedPromo
    ? Math.round((cartSubtotal * appliedPromo.discountPercent) / 100)
    : 0;
  const finalTotal = Math.max(0, cartSubtotal - discountAmount);

  if (cart.length === 0) {
    return (
      <div className="container" style={{ paddingTop: '56px' }}>
        <div className="surface-panel" style={{ textAlign: 'center', padding: '64px 24px' }}>
          <ShoppingBag size={42} color="var(--accent)" style={{ marginBottom: '14px' }} />
          <h1 className="font-display" style={{ marginTop: 0 }}>
            Savatingiz hozircha bo‘sh
          </h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '420px', margin: '0 auto 24px' }}>
            Katalogdan o‘zingizga yoqqan gadjetlar, kiyimlar yoki uy texnikasini tanlang.
          </p>
          <Link to="/catalog" className="btn btn-accent">
            Katalogga o‘tish <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      <div style={{ marginBottom: '24px' }}>
        <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
          XARID SAVATI
        </span>
        <h1 className="font-display" style={{ fontSize: '32px', margin: '6px 0 0' }}>
          Tanlangan mahsulotlar ({cart.length})
        </h1>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.55fr) minmax(300px, 1fr)',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {cart.map((item) => (
            <div
              key={`${item.productId}-${item.variant}`}
              className="surface-panel"
              style={{
                padding: '16px',
                display: 'flex',
                gap: '16px',
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: '92px',
                  height: '92px',
                  objectFit: 'cover',
                  borderRadius: '14px',
                }}
              />

              <div style={{ flex: 1, minWidth: '180px' }}>
                <Link
                  to={`/product/${item.productId}`}
                  style={{ fontWeight: 700, fontSize: '15.5px', display: 'block', marginBottom: '4px' }}
                >
                  {item.title}
                </Link>
                <div className="font-mono" style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
                  Variant: {item.variant}
                </div>
                <div className="price-now">{formatSum(item.price)}</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    background: 'var(--input-bg)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '999px',
                    padding: '4px 10px',
                  }}
                >
                  <button
                    type="button"
                    className="btn btn-ghost btn-icon"
                    style={{ width: '28px', height: '28px', border: 'none' }}
                    onClick={() => updateCartQty(item.productId, item.variant, -1)}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="font-mono" style={{ fontWeight: 700, minWidth: '18px', textAlign: 'center' }}>
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-icon"
                    style={{ width: '28px', height: '28px', border: 'none' }}
                    onClick={() => updateCartQty(item.productId, item.variant, 1)}
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-danger btn-icon"
                  style={{ width: '36px', height: '36px' }}
                  onClick={() => removeFromCart(item.productId, item.variant)}
                  title="O'chirish"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="surface-panel" style={{ position: 'sticky', top: '96px' }}>
          <div className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)', marginBottom: '14px' }}>
            BUYURTMA HISOBI
          </div>

          <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
            <input
              type="text"
              className="input-ctrl"
              placeholder="Promokod (masalan: NEXUS10)"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
            />
            <button type="submit" className="btn btn-ghost btn-sm">
              <Tag size={14} /> Qo‘llash
            </button>
          </form>

          {promoError && (
            <div style={{ color: 'var(--danger)', fontSize: '12.5px', marginBottom: '12px' }}>
              {promoError}
            </div>
          )}
          {appliedPromo && (
            <div style={{ color: 'var(--success)', fontSize: '12.5px', marginBottom: '12px' }}>
              {appliedPromo.code} qo‘llandi (-{appliedPromo.discountPercent}%)
            </div>
          )}

          <div style={{ display: 'grid', gap: '12px', margin: '18px 0', fontSize: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Mahsulotlar qiymati:</span>
              <span className="font-mono">{formatSum(cartSubtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                <span>Promokod chegirmasi:</span>
                <span className="font-mono">-{formatSum(discountAmount)}</span>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
              <span>Yetkazib berish:</span>
              <span style={{ color: 'var(--accent)', fontWeight: 600 }}>Bepul</span>
            </div>
            <div
              style={{
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
              }}
            >
              <span style={{ fontWeight: 700 }}>Jami to‘lov:</span>
              <span className="font-mono" style={{ fontSize: '22px', fontWeight: 700, color: 'var(--accent)' }}>
                {formatSum(finalTotal)}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-accent"
            style={{ width: '100%' }}
            onClick={() =>
              navigate('/checkout', {
                state: {
                  promoCode: appliedPromo?.code || '',
                  discountAmount,
                },
              })
            }
          >
            <span>Rasmiylashtirishga o‘tish</span>
            <ArrowRight size={17} />
          </button>
        </aside>
      </div>
    </div>
  );
}
