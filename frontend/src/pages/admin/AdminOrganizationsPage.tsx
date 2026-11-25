import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { api } from '../../services/api.js';
import { Organization } from '../../types/index.js';
import { Badge } from '../../components/common/Badge.js';

export const AdminOrganizationsPage: React.FC = () => {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingOrg, setEditingOrg] = useState<Partial<Organization> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  async function loadOrganizations() {
    setLoading(true);
    try {
      const data = await api.getAdminOrganizations();
      setOrganizations(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrganizations();
  }, []);

  const handleOpenCreate = () => {
    setEditingOrg({
      role: '',
      organization: '',
      period: '2023 - 2024',
      type: 'Leadership',
      description: ['Memimpin inisiatif teknologi.'],
      highlights: '',
      order: organizations.length + 1,
      isPublished: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (o: Organization) => {
    setEditingOrg({ ...o });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Hapus entri organisasi ini?')) return;
    try {
      await api.deleteOrganization(id);
      await loadOrganizations();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOrg) return;

    try {
      if (editingOrg.id) {
        await api.updateOrganization(editingOrg.id, editingOrg);
      } else {
        await api.createOrganization(editingOrg);
      }
      setIsModalOpen(false);
      await loadOrganizations();
    } catch (err: any) {
      alert(err.message || 'Gagal menyimpan');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Manajemen Pengalaman Organisasi & Kepanitiaan
          </h1>
          <p className="text-xs font-mono text-slate-500 mt-1">
            Kelola kontribusi kepemimpinan organisasi, himpunan, dan komite.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-mono font-medium hover:opacity-90"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tambah Organisasi</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center font-mono text-xs text-slate-500">Memuat organisasi...</div>
      ) : (
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-[#11131A]">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <tr>
                <th className="p-4 font-medium">Peran & Organisasi</th>
                <th className="p-4 font-medium">Kategori</th>
                <th className="p-4 font-medium">Periode</th>
                <th className="p-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {organizations.map((org) => (
                <tr key={org.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="p-4 font-sans font-bold text-slate-900 dark:text-slate-100">
                    <div>{org.role}</div>
                    <span className="text-[11px] font-mono text-slate-400">{org.organization}</span>
                  </td>
                  <td className="p-4"><Badge variant="default">{org.type}</Badge></td>
                  <td className="p-4">{org.period}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => handleOpenEdit(org)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(org.id!)} className="p-1.5 rounded hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-500">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && editingOrg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="max-w-xl w-full bg-white dark:bg-[#11131A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 my-8">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {editingOrg.id ? 'Edit Organisasi' : 'Tambah Organisasi Baru'}
            </h2>
            <form onSubmit={handleSave} className="space-y-3 text-xs font-mono">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Peran (Role) *</label>
                  <input
                    type="text"
                    required
                    value={editingOrg.role || ''}
                    onChange={(e) => setEditingOrg({ ...editingOrg, role: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Nama Organisasi *</label>
                  <input
                    type="text"
                    required
                    value={editingOrg.organization || ''}
                    onChange={(e) => setEditingOrg({ ...editingOrg, organization: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Periode *</label>
                  <input
                    type="text"
                    required
                    value={editingOrg.period || ''}
                    onChange={(e) => setEditingOrg({ ...editingOrg, period: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Kategori</label>
                  <select
                    value={editingOrg.type || 'Leadership'}
                    onChange={(e: any) => setEditingOrg({ ...editingOrg, type: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-neutral-800 bg-[#121215] text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="Leadership" className="bg-[#1a1a1f] text-white">Leadership</option>
                    <option value="Committee" className="bg-[#1a1a1f] text-white">Committee</option>
                    <option value="Volunteering" className="bg-[#1a1a1f] text-white">Volunteering</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Deskripsi (1 baris per poin)</label>
                <textarea
                  rows={3}
                  value={editingOrg.description?.join('\n') || ''}
                  onChange={(e) => setEditingOrg({ ...editingOrg, description: e.target.value.split('\n').filter(Boolean) })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Highlights</label>
                <input
                  type="text"
                  value={editingOrg.highlights || ''}
                  onChange={(e) => setEditingOrg({ ...editingOrg, highlights: e.target.value })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded border border-slate-300 dark:border-slate-700">
                  Batal
                </button>
                <button type="submit" className="px-4 py-2 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold">
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
