import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, Truck, Zap } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { settings } = useStore();

  return (
    <footer
      style={{
        marginTop: '80px',
        borderTop: '1px solid var(--border-subtle)',
        background: 'var(--bg-surface)',
      }}
    >
      <div className="container" style={{ padding: '48px 24px 32px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '32px',
            marginBottom: '40px',
          }}
        >
          <div>
            <div className="brand-logo" style={{ marginBottom: '12px' }}>
              <span className="brand-mark">U</span>
              <span>{settings.brandName}</span>
            </div>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '14px',
                lineHeight: 1.6,
              }}
            >
              Oddiy andozalardan tashqari, futuristik dizayn va tezkor xizmatga ega
              yangi avlod o‘zbek marketpleysi.
            </p>
          </div>

          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '12px',
                color: 'var(--accent)',
                marginBottom: '12px',
              }}
            >
              NAVIGATSIYA
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', fontSize: '14px', color: 'var(--text-secondary)' }}>
              <Link to="/">Bosh sahifa</Link>
              <Link to="/catalog">Barcha mahsulotlar</Link>
              <Link to="/favorites">Sevimlilar</Link>
              <Link to="/orders">Buyurtma holati</Link>
            </div>
          </div>

          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '12px',
                color: 'var(--accent)',
                marginBottom: '12px',
              }}
            >
              AFZALLIKLAR
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Truck size={15} color="var(--accent)" /> 24 soatda tezkor yetkazish
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Zap size={15} color="var(--accent)" /> 0% komissiyasiz nasiya
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={15} color="var(--accent)" /> 100% original kafolat
              </span>
            </div>
          </div>

          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '12px',
                color: 'var(--accent)',
                marginBottom: '12px',
              }}
            >
              BOSHQARUV
            </div>
            <Link to="/admin" className="btn btn-ghost btn-sm">
              <span>Admin Panelga kirish</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '12px',
            color: 'var(--text-muted)',
            fontSize: '13px',
          }}
        >
          <span>© 2026 {settings.brandName}. React Router SPA Architecture.</span>
          <span className="font-mono">PROMO: NEXUS10 / UZUM2026</span>
        </div>
      </div>
    </footer>
  );
}
