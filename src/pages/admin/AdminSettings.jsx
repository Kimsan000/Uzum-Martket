import { useState } from 'react';
import { Palette, RotateCcw, Save } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

const ACCENTS = [
  { id: 'uzum', label: 'Uzum Violet (Signature)', color: '#7000ff' },
  { id: 'lime', label: 'Acid Lime (Cyber)', color: '#9ef01a' },
  { id: 'coral', label: 'Electric Coral', color: '#ff5e3a' },
  { id: 'cyan', label: 'Cyan Pulse', color: '#00b4d8' },
];

export default function AdminSettings() {
  const { settings, updateSettings, resetDemoData } = useStore();
  const [draft, setDraft] = useState(null);
  const form = draft ?? settings;

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form };
    if (!payload.adminPassword || !payload.adminPassword.trim()) {
      delete payload.adminPassword;
    }
    updateSettings(payload);
    setDraft(null);
  };

  return (
    <div>
      <div style={{ marginBottom: '22px' }}>
        <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
          VIZUAL USLUB VA KONFIGURATSIYA
        </span>
        <h1 className="font-display" style={{ fontSize: '30px', margin: '4px 0 0' }}>
          Sayt sozlamalari
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="surface-panel" style={{ display: 'grid', gap: '20px', maxWidth: '760px' }}>
        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', fontWeight: 600, marginBottom: '12px' }}>
            <Palette size={16} color="var(--accent)" /> Sayt aksent rangi (Real vaqtda o‘zgaradi)
          </label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {ACCENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`cat-chip ${form.accentTheme === item.id ? 'active' : ''}`}
                onClick={() => {
                  setDraft({ ...form, accentTheme: item.id });
                  updateSettings({ accentTheme: item.id });
                }}
              >
                <span
                  style={{
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    background: item.color,
                    display: 'inline-block',
                  }}
                />
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-field">
          <label>Brend nomi</label>
          <input
            className="input-ctrl"
            value={form.brandName}
            onChange={(e) => setDraft({ ...form, brandName: e.target.value })}
          />
        </div>

        <div className="form-field">
          <label>Yangi admin paroli (bo‘sh qoldirsangiz o‘zgarmaydi)</label>
          <input
            type="password"
            className="input-ctrl"
            value={draft?.adminPassword ?? ''}
            onChange={(e) => setDraft({ ...form, adminPassword: e.target.value })}
            placeholder="••••••••"
            autoComplete="new-password"
          />
        </div>

        <div className="form-field">
          <label>Bosh sahifa sarlavhasi (Hero)</label>
          <input
            className="input-ctrl"
            value={form.heroHeadline}
            onChange={(e) => setDraft({ ...form, heroHeadline: e.target.value })}
          />
        </div>

        <div className="form-field">
          <label>Bosh sahifa tavsifi</label>
          <textarea
            rows={2}
            className="input-ctrl"
            value={form.heroSubtext}
            onChange={(e) => setDraft({ ...form, heroSubtext: e.target.value })}
          />
        </div>

        <div className="form-field">
          <label>Yuqori yuguruvchi satr (Ticker)</label>
          <input
            className="input-ctrl"
            value={form.tickerText}
            onChange={(e) => setDraft({ ...form, tickerText: e.target.value })}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', paddingTop: '8px' }}>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => {
              setDraft(null);
              resetDemoData();
            }}
          >
            <RotateCcw size={15} /> Demo ma’lumotlarni tiklash
          </button>

          <button type="submit" className="btn btn-accent">
            <Save size={16} /> O‘zgarishlarni saqlash
          </button>
        </div>
      </form>
    </div>
  );
}
