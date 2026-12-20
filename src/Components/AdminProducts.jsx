import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { authFetch, getCurrentUserRole } from '../utils/authClient';
import { PLACEHOLDER_IMAGE } from '../utils/placeholder';

const MAX_BYTES = 5 * 1024 * 1024;
const emptyForm = { name: '', description: '', price: '', stock: '' };

// Admin screen: add / edit / delete products, including the product picture.
// The picture goes to Cloudflare R2 through the API; the DB only stores its URL.
export default function AdminProducts() {
  const isAdmin = getCurrentUserRole() === 'Admin';

  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [status, setStatus] = useState(null); // { type: 'ok' | 'error', text }
  const [saving, setSaving] = useState(false);

  const loadProducts = () =>
    fetch('/api/Products')
      .then((res) => (res.ok ? res.json() : []))
      .then(setProducts)
      .catch((e) => console.error(e));

  useEffect(() => {
    let cancelled = false;
    fetch('/api/Products')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => { if (!cancelled) setProducts(data); })
      .catch((e) => console.error(e));
    return () => { cancelled = true; };
  }, []);

  // Free the temporary blob URL when the preview changes / component unmounts.
  useEffect(() => {
    return () => {
      if (preview?.startsWith('blob:')) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3">
        <p className="text-lg font-semibold">Admins only.</p>
        <Link to="/Login" className="underline">Go to login</Link>
      </div>
    );
  }

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStatus({ type: 'error', text: 'Please choose an image file.' });
      return;
    }
    if (file.size > MAX_BYTES) {
      setStatus({ type: 'error', text: 'Image must be 5 MB or smaller.' });
      return;
    }
    setStatus(null);
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const reset = () => {
    setForm(emptyForm);
    setEditingId(null);
    setImageFile(null);
    setPreview(null);
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      description: p.description,
      price: String(p.price),
      stock: String(p.stock),
    });
    setImageFile(null);
    setPreview(p.imageUrl || null);
    setStatus(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const readError = async (res) => {
    try {
      const data = await res.json();
      if (data.message) return data.message;
      if (data.errors) return Object.values(data.errors).flat().join(' ');
    } catch { /* not JSON */ }
    return `Request failed (${res.status})`;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);

    const body = new FormData();
    body.append('Name', form.name);
    body.append('Description', form.description);
    body.append('Price', form.price);
    body.append('Stock', form.stock);
    if (imageFile) body.append('Image', imageFile);

    try {
      const res = await authFetch(
        editingId ? `/api/Products/${editingId}` : '/api/Products',
        { method: editingId ? 'PUT' : 'POST', body }
      );
      if (!res.ok) {
        setStatus({ type: 'error', text: await readError(res) });
        return;
      }
      setStatus({ type: 'ok', text: editingId ? 'Product updated.' : 'Product added.' });
      reset();
      loadProducts();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async (p) => {
    if (!window.confirm(`Delete "${p.name}"?`)) return;
    try {
      const res = await authFetch(`/api/Products/${p.id}`, { method: 'DELETE' });
      if (!res.ok) {
        setStatus({ type: 'error', text: await readError(res) });
        return;
      }
      if (editingId === p.id) reset();
      loadProducts();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const input = 'w-full px-4 py-3 rounded-[62px] border border-[#E0E0E0] bg-[#F0F0F5] text-[14px] outline-none box-border';

  return (
    <div className="animate-page-enter min-h-screen bg-[#F2F0F1] px-4 sm:px-5 py-6 sm:py-10 font-sans">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-[28px] font-black">Manage Products</h1>
          <Link to="/" className="underline text-sm">Back to store</Link>
        </div>

        <form onSubmit={onSubmit} className="bg-white rounded-[24px] p-6 mb-8 grid gap-4 md:grid-cols-[160px_1fr]">
          <div className="flex flex-col items-center gap-3">
            <img
              src={preview || PLACEHOLDER_IMAGE}
              alt="Preview"
              className="w-[140px] h-[140px] rounded-2xl object-cover border border-[#E0E0E0]"
            />
            <label className="px-4 py-2 bg-[#F0F0F0] rounded-[20px] text-[13px] font-semibold cursor-pointer">
              {preview ? 'Change image' : 'Choose image'}
              <input type="file" accept="image/jpeg,image/png,image/gif,image/webp,image/avif" onChange={onFile} className="hidden" />
            </label>
          </div>

          <div className="grid gap-3">
            <input name="name" value={form.name} onChange={onChange} placeholder="Name" required className={input} />
            <textarea
              name="description" value={form.description} onChange={onChange}
              placeholder="Description" required rows={3}
              className="w-full px-4 py-3 rounded-[24px] border border-[#E0E0E0] bg-[#F0F0F5] text-[14px] outline-none box-border"
            />
            <div className="grid grid-cols-2 gap-3">
              <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={onChange} placeholder="Price" required className={input} />
              <input name="stock" type="number" min="0" step="1" value={form.stock} onChange={onChange} placeholder="Stock" required className={input} />
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={saving} className={`px-8 py-3 bg-black text-white rounded-[62px] font-semibold ${saving ? 'opacity-70' : ''}`}>
                {saving ? 'Saving...' : editingId ? 'Update product' : 'Add product'}
              </button>
              {editingId && (
                <button type="button" onClick={reset} className="px-8 py-3 border border-black rounded-[62px] font-semibold">Cancel</button>
              )}
            </div>
            {status && (
              <div className={`p-3 rounded-[12px] text-[13px] font-medium ${status.type === 'error' ? 'bg-[#FEE2E2] text-[#991B1B]' : 'bg-[#DCFCE7] text-[#166534]'}`}>
                {status.text}
              </div>
            )}
          </div>
        </form>

        <div className="bg-white rounded-[24px] p-4">
          {products.length === 0 && <p className="p-4 text-gray-500">No products yet.</p>}
          {products.map((p, idx) => (
            <div key={p.id} style={{ animationDelay: `${idx * 45}ms` }} className="animate-fade-in-up flex items-center gap-4 p-3 border-b last:border-b-0 border-[#EEE]">
              <img src={p.imageUrl || PLACEHOLDER_IMAGE} alt={p.name} className="w-16 h-16 rounded-xl object-cover bg-[#F0F0F0]" />
              <div className="flex-1 min-w-0">
                <p className="font-bold truncate">{p.name}</p>
                <p className="text-sm text-gray-500">${p.price} · stock {p.stock}</p>
              </div>
              <button onClick={() => startEdit(p)} className="px-4 py-2 text-sm border border-black rounded-[62px]">Edit</button>
              <button onClick={() => onDelete(p)} className="px-4 py-2 text-sm bg-[#FEE2E2] text-[#991B1B] rounded-[62px]">Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
