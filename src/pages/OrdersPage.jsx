import { Link } from 'react-router-dom';
import { PackageCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatSum } from '../data/seedData';

const STATUS_CLASS = {
  Yangi: 'status-yangi',
  Tayyorlanmoqda: 'status-tayyorlanmoqda',
  "Yo'lda": 'status-yolda',
  Yetkazildi: 'status-yetkazildi',
  'Bekor qilindi': 'status-bekor',
};

export default function OrdersPage() {
  const { orders } = useStore();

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
            JONLI KUZATUV
          </span>
          <h1 className="font-display" style={{ fontSize: '32px', margin: '6px 0 0' }}>
            Buyurtmalar tarixi ({orders.length})
          </h1>
        </div>
        <Link to="/admin/orders" className="btn btn-ghost btn-sm">
          Admin Panelda boshqarish →
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="surface-panel" style={{ textAlign: 'center', padding: '56px 24px' }}>
          <PackageCheck size={38} color="var(--accent)" />
          <h3>Hali buyurtmalar yo‘q</h3>
          <Link to="/catalog" className="btn btn-accent">
            Xarid qilish
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {orders.map((order) => (
            <div key={order.id} className="surface-panel">
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  paddingBottom: '14px',
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                  <span className="font-mono" style={{ fontWeight: 700, fontSize: '16px' }}>
                    {order.id}
                  </span>
                  <span className={`status-pill ${STATUS_CLASS[order.status] || 'status-yangi'}`}>
                    {order.status}
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                    {new Date(order.createdAt).toLocaleString('uz-UZ')}
                  </span>
                </div>

                <div className="font-mono" style={{ fontSize: '18px', fontWeight: 700, color: 'var(--accent)' }}>
                  {formatSum(order.total)}
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '16px',
                  paddingTop: '14px',
                  fontSize: '13.5px',
                }}
              >
                <div>
                  <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Mijoz & Manzil</div>
                  <div style={{ fontWeight: 600 }}>{order.customerName}</div>
                  <div style={{ color: 'var(--text-secondary)' }}>{order.phone}</div>
                  <div style={{ color: 'var(--text-secondary)' }}>{order.city}</div>
                </div>

                <div>
                  <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Yetkazish & To‘lov</div>
                  <div>{order.deliveryType}</div>
                  <div style={{ color: 'var(--text-secondary)' }}>{order.paymentMethod}</div>
                </div>

                <div>
                  <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Mahsulotlar</div>
                  {order.items.map((item, idx) => (
                    <div key={idx} style={{ color: 'var(--text-secondary)' }}>
                      • {item.title} ({item.variant}) × {item.qty}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
