import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpRight,
  DollarSign,
  Package,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES, formatSum } from '../../data/seedData';

const WEEKLY_DATA = [
  { day: 'Du', rev: 4200000 },
  { day: 'Se', rev: 6850000 },
  { day: 'Ch', rev: 5400000 },
  { day: 'Pa', rev: 9100000 },
  { day: 'Ju', rev: 11800000 },
  { day: 'Sh', rev: 14500000 },
  { day: 'Ya', rev: 16400000 },
];

export default function AdminDashboard() {
  const { products, orders } = useStore();

  const totalRevenue = orders
    .filter((o) => o.status !== 'Bekor qilindi')
    .reduce((sum, o) => sum + o.total, 0);

  const avgOrder = orders.length ? Math.round(totalRevenue / orders.length) : 0;
  const lowStock = products.filter((p) => p.stock <= 10);
  const maxBar = Math.max(...WEEKLY_DATA.map((d) => d.rev));

  const categoryCounts = CATEGORIES.filter((c) => c.id !== 'all').map((c) => ({
    name: c.name,
    count: products.filter((p) => p.category === c.slug).length,
  }));

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '26px',
        }}
      >
        <div>
          <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
            ANALITIKA VA NAZORAT
          </span>
          <h1 className="font-display" style={{ fontSize: '30px', margin: '4px 0 0' }}>
            Boshqaruv Paneli
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to="/admin/products" className="btn btn-accent btn-sm">
            + Yangi mahsulot
          </Link>
          <Link to="/" className="btn btn-ghost btn-sm">
            Vitrinani ko‘rish <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="kpi-grid" style={{ marginBottom: '24px' }}>
        <div className="surface-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '13px' }}>
            <span>Umumiy tushum</span>
            <DollarSign size={17} color="var(--accent)" />
          </div>
          <div className="font-mono" style={{ fontSize: '22px', fontWeight: 700, marginTop: '10px', color: 'var(--accent)' }}>
            {formatSum(totalRevenue)}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--success)', marginTop: '6px' }}>
            +18.4% o‘tgan haftaga nisbatan
          </div>
        </div>

        <div className="surface-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '13px' }}>
            <span>Buyurtmalar soni</span>
            <ShoppingBag size={17} color="var(--accent)" />
          </div>
          <div className="font-mono" style={{ fontSize: '26px', fontWeight: 700, marginTop: '10px' }}>
            {orders.length} ta
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '6px' }}>
            {orders.filter((o) => o.status === 'Yangi').length} ta yangi kutilmoqda
          </div>
        </div>

        <div className="surface-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '13px' }}>
            <span>O‘rtacha chek</span>
            <TrendingUp size={17} color="var(--accent)" />
          </div>
          <div className="font-mono" style={{ fontSize: '22px', fontWeight: 700, marginTop: '10px' }}>
            {formatSum(avgOrder)}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '6px' }}>
            Nasiya ulushi: 46%
          </div>
        </div>

        <div className="surface-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '13px' }}>
            <span>Katalogdagi tovarlar</span>
            <Package size={17} color="var(--accent)" />
          </div>
          <div className="font-mono" style={{ fontSize: '26px', fontWeight: 700, marginTop: '10px' }}>
            {products.length} ta
          </div>
          <div style={{ fontSize: '12px', color: lowStock.length ? 'var(--warning)' : 'var(--success)', marginTop: '6px' }}>
            {lowStock.length} ta tovar kam qolgan
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.55fr) minmax(280px, 1fr)',
          gap: '20px',
          marginBottom: '24px',
        }}
      >
        <div className="surface-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <div className="font-mono" style={{ fontSize: '11.5px', color: 'var(--accent)' }}>
                HAFTALIK SAVDO DINAMIKASI
              </div>
              <h3 style={{ margin: '4px 0 0' }}>Kunlik tushum grafigi</h3>
            </div>
            <span className="font-mono" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              UZS
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, 1fr)',
              gap: '12px',
              alignItems: 'end',
              height: '200px',
              paddingTop: '20px',
            }}
          >
            {WEEKLY_DATA.map((d) => {
              const heightPct = Math.round((d.rev / maxBar) * 100);
              return (
                <div
                  key={d.day}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    height: '100%',
                    justifyContent: 'flex-end',
                    gap: '8px',
                  }}
                >
                  <div
                    title={formatSum(d.rev)}
                    style={{
                      width: '100%',
                      maxWidth: '46px',
                      height: `${heightPct}%`,
                      borderRadius: '10px 10px 4px 4px',
                      background:
                        heightPct > 80
                          ? 'var(--accent)'
                          : 'linear-gradient(180deg, rgba(255,255,255,0.22), rgba(255,255,255,0.06))',
                      transition: 'height 0.3s ease',
                    }}
                  />
                  <span className="font-mono" style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                    {d.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="surface-panel">
          <div className="font-mono" style={{ fontSize: '11.5px', color: 'var(--accent)' }}>
            KATEGORIYA ULUSHI
          </div>
          <h3 style={{ margin: '4px 0 18px' }}>Tovarlar taqsimoti</h3>

          <div style={{ display: 'grid', gap: '13px' }}>
            {categoryCounts.map((c) => {
              const pct = products.length ? Math.round((c.count / products.length) * 100) : 0;
              return (
                <div key={c.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
                    <span>{c.name}</span>
                    <span className="font-mono" style={{ color: 'var(--text-secondary)' }}>
                      {c.count} ta ({pct}%)
                    </span>
                  </div>
                  <div
                    style={{
                      height: '7px',
                      borderRadius: '99px',
                      background: 'rgba(255,255,255,0.06)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        background: 'var(--accent)',
                        borderRadius: '99px',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Tables: Recent Orders & Low Stock */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.4fr) minmax(280px, 1fr)',
          gap: '20px',
        }}
      >
        <div className="data-table-wrap">
          <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong>So‘nggi buyurtmalar</strong>
            <Link to="/admin/orders" style={{ fontSize: '13px', color: 'var(--accent)' }}>
              Barchasi →
            </Link>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Mijoz</th>
                <th>Summa</th>
                <th>Holat</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((o) => (
                <tr key={o.id}>
                  <td className="font-mono">{o.id}</td>
                  <td>{o.customerName}</td>
                  <td className="font-mono">{formatSum(o.total)}</td>
                  <td>
                    <span className="status-pill status-yolda">{o.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="surface-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <AlertTriangle size={18} color="var(--warning)" />
            <strong>Omborda kam qolganlar (≤ 10)</strong>
          </div>
          {lowStock.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px' }}>
              Barcha mahsulotlar zaxirasi yetarli.
            </p>
          ) : (
            <div style={{ display: 'grid', gap: '10px' }}>
              {lowStock.map((p) => (
                <div
                  key={p.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 12px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.03)',
                  }}
                >
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>{p.title}</span>
                  <span className="font-mono" style={{ color: 'var(--warning)', fontWeight: 700 }}>
                    {p.stock} dona
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
