import { useState } from 'react';
import { Edit3, Plus, Search, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES, formatSum } from '../../data/seedData';

const EMPTY_FORM = {
  title: '',
  sku: '',
  category: 'elektronika',
  price: '',
  oldPrice: '',
  stock: 15,
  badge: 'YANGI',
  image:
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
  variants: 'Standart',
  description: '',
  featured: true,
  flashDrop: false,
};

export default function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const visible = products.filter((p) => {
    const matchCat = catFilter === 'all' || p.category === catFilter;
    const matchQ =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.sku?.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQ;
  });

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      sku: p.sku || '',
      category: p.category,
      price: p.price,
      oldPrice: p.oldPrice || '',
      stock: p.stock,
      badge: p.badge || '',
      image: p.image,
      variants: Array.isArray(p.variants) ? p.variants.join(', ') : 'Standart',
      description: p.description || '',
      featured: Boolean(p.featured),
      flashDrop: Boolean(p.flashDrop),
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const payload = {
      title: form.title.trim(),
      sku: form.sku.trim(),
      category: form.category,
      price: Number(form.price) || 0,
      oldPrice: Number(form.oldPrice) || 0,
      stock: Number(form.stock) || 0,
      badge: form.badge.trim(),
      image: form.image.trim() || EMPTY_FORM.image,
      variants: form.variants
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean),
      description: form.description.trim(),
      featured: form.featured,
      flashDrop: form.flashDrop,
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    setModalOpen(false);
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '22px',
        }}
      >
        <div>
          <span className="font-mono" style={{ fontSize: '12px', color: 'var(--accent)' }}>
            MAHSULOTLAR BOSHQARUVI (CRUD)
          </span>
          <h1 className="font-display" style={{ fontSize: '30px', margin: '4px 0 0' }}>
            Katalog ({products.length})
          </h1>
        </div>

        <button type="button" className="btn btn-accent" onClick={openCreate}>
          <Plus size={17} />
          <span>Yangi mahsulot qo‘shish</span>
        </button>
      </div>

      {/* Filters */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '18px',
          alignItems: 'center',
        }}
      >
        <div style={{ position: 'relative', flex: '1', minWidth: '220px', maxWidth: '340px' }}>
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
            style={{ paddingLeft: '36px' }}
            placeholder="Mahsulot nomi yoki SKU..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="input-ctrl"
          style={{ width: 'auto' }}
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Mahsulot</th>
              <th>Kategoriya</th>
              <th>Narx</th>
              <th>Ombor</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((p) => (
              <tr key={p.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img
                      src={p.image}
                      alt={p.title}
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '10px',
                        objectFit: 'cover',
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <div style={{ fontWeight: 600 }}>{p.title}</div>
                      <div className="font-mono" style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                        {p.sku}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="font-mono" style={{ textTransform: 'uppercase', fontSize: '12px' }}>
                  {p.category}
                </td>
                <td className="font-mono">
                  <div>{formatSum(p.price)}</div>
                  {p.oldPrice > p.price && (
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                      {formatSum(p.oldPrice)}
                    </div>
                  )}
                </td>
                <td className="font-mono">
                  <span style={{ color: p.stock <= 5 ? 'var(--warning)' : 'var(--text-primary)' }}>
                    {p.stock} dona
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className={`btn btn-sm ${p.featured ? 'btn-accent' : 'btn-ghost'}`}
                    onClick={() => updateProduct(p.id, { featured: !p.featured })}
                  >
                    {p.featured ? 'Tanlangan' : 'Oddiy'}
                  </button>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ display: 'inline-flex', gap: '8px' }}>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => openEdit(p)}
                    >
                      <Edit3 size={14} /> Tahrirlash
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteProduct(p.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 className="font-display" style={{ margin: 0, fontSize: '22px' }}>
                {editingId ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qo‘shish'}
              </h2>
              <button type="button" className="btn btn-ghost btn-icon" onClick={() => setModalOpen(false)}>
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'grid', gap: '14px' }}>
              <div className="form-field">
                <label>Mahsulot nomi *</label>
                <input
                  required
                  className="input-ctrl"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Masalan: Samsung Galaxy S25 Ultra 512GB"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-field">
                  <label>Kategoriya</label>
                  <select
                    className="input-ctrl"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                      <option key={c.id} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label>SKU kodi</label>
                  <input
                    className="input-ctrl"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    placeholder="NX-S25U"
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                <div className="form-field">
                  <label>Narxi (so‘m) *</label>
                  <input
                    required
                    type="number"
                    min="0"
                    className="input-ctrl"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label>Eski narxi (so‘m)</label>
                  <input
                    type="number"
                    min="0"
                    className="input-ctrl"
                    value={form.oldPrice}
                    onChange={(e) => setForm({ ...form, oldPrice: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label>Ombor soni</label>
                  <input
                    type="number"
                    min="0"
                    className="input-ctrl"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
                <div className="form-field">
                  <label>Rasm URL</label>
                  <input
                    className="input-ctrl"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label>Badge yorlig‘i</label>
                  <input
                    className="input-ctrl"
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="TOP DROP"
                  />
                </div>
              </div>

              <div className="form-field">
                <label>Variantlar (vergul bilan ajrating)</label>
                <input
                  className="input-ctrl"
                  value={form.variants}
                  onChange={(e) => setForm({ ...form, variants: e.target.value })}
                  placeholder="Black, Silver, Titanium"
                />
              </div>

              <div className="form-field">
                <label>Tavsif</label>
                <textarea
                  rows={3}
                  className="input-ctrl"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '18px', alignItems: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  />
                  Tanlanganlarda ko‘rsatish
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.flashDrop}
                    onChange={(e) => setForm({ ...form, flashDrop: e.target.checked })}
                  />
                  Flash Drop aksiyasi
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>
                  Bekor qilish
                </button>
                <button type="submit" className="btn btn-accent">
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
