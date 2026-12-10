import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatSum } from '../../data/seedData';

export default function AdminPromos() {
  const { promos, addPromoCode, togglePromoCode, deletePromoCode } = useStore();
  const [code, setCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(10);
  const [minOrder, setMinOrder] = useState(500000);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    addPromoCode({
      code,
      discountPercent: Number(discountPercent) || 10,
      minOrder: Number(minOrder) || 0,
    });
    setCode('');
  };

  return (
    <div>
      <div style={{ marginBottom: '22px' }}>
        <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
          MARKETING VA CHEGIRMALAR
        </span>
        <h1 className="font-display" style={{ fontSize: '30px', margin: '4px 0 0' }}>
          Promokodlar boshqaruvi
        </h1>
      </div>

      <form
        onSubmit={handleCreate}
        className="surface-panel"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '14px',
          alignItems: 'end',
          marginBottom: '22px',
        }}
      >
        <div className="form-field">
          <label>Yangi promokod</label>
          <input
            required
            className="input-ctrl"
            placeholder="SALE25"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label>Chegirma (%)</label>
          <input
            type="number"
            min="1"
            max="90"
            className="input-ctrl"
            value={discountPercent}
            onChange={(e) => setDiscountPercent(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label>Minimal xarid (so‘m)</label>
          <input
            type="number"
            min="0"
            className="input-ctrl"
            value={minOrder}
            onChange={(e) => setMinOrder(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-accent">
          <Plus size={16} /> Qo‘shish
        </button>
      </form>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Kod</th>
              <th>Chegirma</th>
              <th>Minimal xarid</th>
              <th>Holat</th>
              <th style={{ textAlign: 'right' }}>O‘chirish</th>
            </tr>
          </thead>
          <tbody>
            {promos.map((p) => (
              <tr key={p.code}>
                <td className="font-mono" style={{ fontWeight: 700, color: 'var(--accent)' }}>
                  {p.code}
                </td>
                <td className="font-mono">-{p.discountPercent}%</td>
                <td className="font-mono">{formatSum(p.minOrder)}</td>
                <td>
                  <button
                    type="button"
                    className={`btn btn-sm ${p.active ? 'btn-accent' : 'btn-ghost'}`}
                    onClick={() => togglePromoCode(p.code)}
                  >
                    {p.active ? 'Faol' : 'O‘chirilgan'}
                  </button>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => deletePromoCode(p.code)}
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
