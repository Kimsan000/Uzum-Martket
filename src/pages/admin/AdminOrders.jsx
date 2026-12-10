import { useState } from 'react';
import { Eye, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatSum } from '../../data/seedData';

const STATUSES = ['Yangi', 'Tayyorlanmoqda', "Yo'lda", 'Yetkazildi', 'Bekor qilindi'];

const STATUS_CLASS = {
  Yangi: 'status-yangi',
  Tayyorlanmoqda: 'status-tayyorlanmoqda',
  "Yo'lda": 'status-yolda',
  Yetkazildi: 'status-yetkazildi',
  'Bekor qilindi': 'status-bekor',
};

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useStore();
  const [statusFilter, setStatusFilter] = useState('Barchasi');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const visible =
    statusFilter === 'Barchasi'
      ? orders
      : orders.filter((o) => o.status === statusFilter);

  return (
    <div>
      <div style={{ marginBottom: '22px' }}>
        <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
          BUYURTMALAR LOGISTIKASI
        </span>
        <h1 className="font-display" style={{ fontSize: '30px', margin: '4px 0 0' }}>
          Buyurtmalar ({orders.length})
        </h1>
      </div>

      <div className="category-dock" style={{ marginBottom: '20px' }}>
        {['Barchasi', ...STATUSES].map((st) => (
          <button
            key={st}
            type="button"
            className={`cat-chip ${statusFilter === st ? 'active' : ''}`}
            onClick={() => setStatusFilter(st)}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Mijoz</th>
              <th>To‘lov / Yetkazish</th>
              <th>Summa</th>
              <th>Holatni o‘zgartirish</th>
              <th style={{ textAlign: 'right' }}>Ko‘rish</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((o) => (
              <tr key={o.id}>
                <td className="font-mono" style={{ fontWeight: 700 }}>
                  {o.id}
                </td>
                <td>
                  <div style={{ fontWeight: 600 }}>{o.customerName}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{o.phone}</div>
                </td>
                <td>
                  <div>{o.paymentMethod}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{o.deliveryType}</div>
                </td>
                <td className="font-mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                  {formatSum(o.total)}
                </td>
                <td>
                  <select
                    className={`input-ctrl ${STATUS_CLASS[o.status] || ''}`}
                    style={{ width: 'auto', padding: '7px 12px', fontSize: '12.5px' }}
                    value={o.status}
                    onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                  >
                    {STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setSelectedOrder(o)}
                  >
                    <Eye size={14} /> Tafsilot
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <div className="modal-backdrop" onClick={() => setSelectedOrder(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <div>
                <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
                  BUYURTMA TAFSILOTI
                </span>
                <h2 className="font-display" style={{ margin: '4px 0 0' }}>
                  {selectedOrder.id}
                </h2>
              </div>
              <button type="button" className="btn btn-ghost btn-icon" onClick={() => setSelectedOrder(null)}>
                <X size={17} />
              </button>
            </div>

            <div style={{ display: 'grid', gap: '12px', fontSize: '14px' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Mijoz:</span>{' '}
                <strong>{selectedOrder.customerName}</strong> ({selectedOrder.phone})
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Manzil:</span> {selectedOrder.city}
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Yetkazish:</span> {selectedOrder.deliveryType}
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>To‘lov:</span> {selectedOrder.paymentMethod}
              </div>

              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '12px' }}>
                <div className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)', marginBottom: '8px' }}>
                  MAHSULOTLAR
                </div>
                {selectedOrder.items.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '8px 0',
                      borderBottom: '1px dashed var(--border-subtle)',
                    }}
                  >
                    <span>
                      {item.title} ({item.variant}) × {item.qty}
                    </span>
                    <span className="font-mono">{formatSum(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 700, paddingTop: '8px' }}>
                <span>Jami summa:</span>
                <span className="font-mono" style={{ color: 'var(--accent)' }}>
                  {formatSum(selectedOrder.total)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
