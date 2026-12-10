import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Package,
  Settings,
  ShoppingCart,
  Tag,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function AdminLayout() {
  const { settings, orders, products, adminAuth, loginAdmin, logoutAdmin, t } = useStore();
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const pendingOrders = orders.filter((o) => o.status === 'Yangi').length;

  const handleLogin = (e) => {
    e.preventDefault();
    const ok = loginAdmin(password);
    if (!ok) {
      setError(t.wrongPass);
    } else {
      setError('');
      setPassword('');
    }
  };

  if (!adminAuth) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: '24px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          className="surface-panel"
          style={{
            width: '100%',
            maxWidth: '420px',
            padding: '34px 30px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '14px',
                background: 'var(--accent-soft)',
                color: 'var(--accent)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Lock size={22} />
            </div>
            <div>
              <div className="font-mono" style={{ fontSize: '11.5px', color: 'var(--accent)' }}>
                {settings.brandName} ADMIN
              </div>
              <h1 className="font-display" style={{ fontSize: '24px', margin: '2px 0 0' }}>
                {t.adminLoginTitle}
              </h1>
            </div>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px', margin: '0 0 20px', lineHeight: 1.55 }}>
            {t.adminLoginSub}
          </p>

          <form onSubmit={handleLogin} style={{ display: 'grid', gap: '14px' }}>
            <div className="form-field">
              <label>{t.adminPassLabel}</label>
              <div style={{ position: 'relative' }}>
                <input
                  required
                  autoFocus
                  type={showPass ? 'text' : 'password'}
                  className="input-ctrl"
                  style={{ paddingRight: '44px' }}
                  placeholder="Parolni kiriting..."
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  style={{
                    position: 'absolute',
                    right: '8px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    padding: '4px',
                  }}
                  aria-label="Parolni ko'rsatish"
                >
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {error && (
              <div style={{ color: 'var(--danger)', fontSize: '13px', fontWeight: 600 }}>
                {error}
              </div>
            )}

            <button type="submit" className="btn btn-accent" style={{ width: '100%' }}>
              <Lock size={16} />
              <span>{t.enterBtn}</span>
            </button>
          </form>

          <div
            style={{
              marginTop: '18px',
              paddingTop: '16px',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: '13px',
            }}
          >
            <Link to="/" style={{ color: 'var(--accent)', fontWeight: 600 }}>
              ← {t.backToShop}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div>
          <Link to="/" className="brand-logo">
            <span className="brand-mark">U</span>
            <div>
              <div style={{ fontSize: '16px', lineHeight: 1.1 }}>{settings.brandName}</div>
              <div className="font-mono" style={{ fontSize: '10px', color: 'var(--accent)' }}>
                ADMIN CONSOLE
              </div>
            </div>
          </Link>

          <nav className="admin-nav">
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <BarChart3 size={18} />
              <span>Dashboard</span>
            </NavLink>

            <NavLink
              to="/admin/products"
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Package size={18} />
              <span>Mahsulotlar</span>
              <span
                className="font-mono"
                style={{
                  marginLeft: 'auto',
                  fontSize: '11px',
                  opacity: 0.75,
                }}
              >
                {products.length}
              </span>
            </NavLink>

            <NavLink
              to="/admin/orders"
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <ShoppingCart size={18} />
              <span>Buyurtmalar</span>
              {pendingOrders > 0 && (
                <span
                  className="count-badge"
                  style={{ marginLeft: 'auto' }}
                >
                  {pendingOrders}
                </span>
              )}
            </NavLink>

            <NavLink
              to="/admin/promos"
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Tag size={18} />
              <span>Promokodlar</span>
            </NavLink>

            <NavLink
              to="/admin/settings"
              className={({ isActive }) =>
                `admin-nav-link ${isActive ? 'active' : ''}`
              }
            >
              <Settings size={18} />
              <span>Sayt sozlamalari</span>
            </NavLink>
          </nav>
        </div>

        <div style={{ display: 'grid', gap: '8px' }}>
          <Link to="/" className="btn btn-ghost btn-sm" style={{ justifyContent: 'flex-start' }}>
            <ArrowLeft size={15} />
            <span>Do‘konga qaytish</span>
          </Link>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            style={{ justifyContent: 'flex-start' }}
            onClick={logoutAdmin}
          >
            <LogOut size={15} />
            <span>Chiqish (Bloklash)</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
