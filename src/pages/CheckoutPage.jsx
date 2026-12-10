import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle2, CreditCard, MapPin, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatSum } from '../data/seedData';

export default function CheckoutPage() {
  const { cart, cartSubtotal, placeOrder } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  const promoCode = location.state?.promoCode || '';
  const discountAmount = location.state?.discountAmount || 0;
  const finalTotal = Math.max(0, cartSubtotal - discountAmount);

  const [form, setForm] = useState({
    customerName: '',
    phone: '+998 ',
    city: 'Toshkent, ',
    deliveryType: 'Kuryer (24 soat)',
    paymentMethod: 'Uzum Nasiya (12 oy)',
  });

  if (cart.length === 0) {
    return (
      <div className="container" style={{ paddingTop: '56px', textAlign: 'center' }}>
        <div className="surface-panel">
          <h2>Savat bo‘sh</h2>
          <Link to="/catalog" className="btn btn-accent">
            Mahsulot tanlash
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.customerName.trim() || form.phone.trim().length < 7) return;
    placeOrder({
      ...form,
      promoCode,
      discountAmount,
      total: finalTotal,
    });
    navigate('/orders');
  };

  return (
    <div className="container" style={{ paddingTop: '32px' }}>
      <div style={{ marginBottom: '24px' }}>
        <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
          YAKUNIY BOSQICH
        </span>
        <h1 className="font-display" style={{ fontSize: '32px', margin: '6px 0 0' }}>
          Buyurtmani rasmiylashtirish
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.45fr) minmax(300px, 1fr)',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        <div className="surface-panel" style={{ display: 'grid', gap: '18px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            <div className="form-field">
              <label>Ism va familiyangiz *</label>
              <input
                required
                className="input-ctrl"
                placeholder="Masalan: Azizbek Rahimov"
                value={form.customerName}
                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label>Telefon raqamingiz *</label>
              <input
                required
                className="input-ctrl"
                placeholder="+998 90 123 45 67"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="form-field">
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={14} color="var(--accent)" /> Yetkazib berish manzili *
            </label>
            <input
              required
              className="input-ctrl"
              placeholder="Shahar, tuman, ko‘cha va uy raqami"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
          </div>

          <div className="form-field">
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Truck size={14} color="var(--accent)" /> Yetkazib berish usuli
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
              {['Kuryer (24 soat)', 'Uzum Punkti (Bepul)'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`cat-chip ${form.deliveryType === opt ? 'active' : ''}`}
                  style={{ justifyContent: 'center' }}
                  onClick={() => setForm({ ...form, deliveryType: opt })}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="form-field">
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <CreditCard size={14} color="var(--accent)" /> To‘lov turi
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px' }}>
              {[
                'Uzum Nasiya (12 oy)',
                'Payme / Uzcard / Humo',
                'Click',
                'Naqd / Terminal',
              ].map((pay) => (
                <button
                  key={pay}
                  type="button"
                  className={`cat-chip ${form.paymentMethod === pay ? 'active' : ''}`}
                  style={{ justifyContent: 'center', fontSize: '12.5px' }}
                  onClick={() => setForm({ ...form, paymentMethod: pay })}
                >
                  {pay}
                </button>
              ))}
            </div>
          </div>
        </div>

        <aside className="surface-panel">
          <div className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)', marginBottom: '14px' }}>
            SIZNING BUYURTMANGIZ
          </div>

          <div style={{ display: 'grid', gap: '10px', marginBottom: '16px' }}>
            {cart.map((c) => (
              <div
                key={`${c.productId}-${c.variant}`}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '10px',
                  fontSize: '13.5px',
                  paddingBottom: '8px',
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                <span style={{ color: 'var(--text-secondary)' }}>
                  {c.title} × {c.qty}
                </span>
                <span className="font-mono" style={{ whiteSpace: 'nowrap' }}>
                  {formatSum(c.price * c.qty)}
                </span>
              </div>
            ))}
          </div>

          {discountAmount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)', fontSize: '13.5px', marginBottom: '8px' }}>
              <span>Promokod ({promoCode}):</span>
              <span className="font-mono">-{formatSum(discountAmount)}</span>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              margin: '14px 0 22px',
            }}
          >
            <span style={{ fontWeight: 700 }}>Jami:</span>
            <span className="font-mono" style={{ fontSize: '22px', fontWeight: 700, color: 'var(--accent)' }}>
              {formatSum(finalTotal)}
            </span>
          </div>

          <button type="submit" className="btn btn-accent" style={{ width: '100%' }}>
            <CheckCircle2 size={18} />
            <span>Buyurtmani tasdiqlash</span>
          </button>
        </aside>
      </form>
    </div>
  );
}
