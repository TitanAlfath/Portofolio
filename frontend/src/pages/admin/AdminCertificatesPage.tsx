import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { api } from '../../services/api.js';
import { Certificate } from '../../types/index.js';
import { Badge } from '../../components/common/Badge.js';

export const AdminCertificatesPage: React.FC = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingCert, setEditingCert] = useState<Partial<Certificate> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  async function loadCertificates() {
    setLoading(true);
    try {
      const data = await api.getAdminCertificates();
      setCertificates(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCertificates();
  }, []);

  const handleOpenCreate = () => {
    setEditingCert({
      title: '',
      issuer: '',
      issueDate: '2023-01',
      credentialId: '',
      credentialUrl: '',
      skills: ['Cloud Architecture'],
      order: certificates.length + 1,
      isPublished: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (c: Certificate) => {
    setEditingCert({ ...c });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Hapus sertifikat ini?')) return;
    try {
      await api.deleteCertificate(id);
      await loadCertificates();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCert) return;

    try {
      if (editingCert.id) {
        await api.updateCertificate(editingCert.id, editingCert);
      } else {
        await api.createCertificate(editingCert);
      }
      setIsModalOpen(false);
      await loadCertificates();
    } catch (err: any) {
      alert(err.message || 'Gagal menyimpan');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Manajemen Sertifikat & Kredensial
          </h1>
          <p className="text-xs font-mono text-slate-500 mt-1">
            Kelola sertifikasi profesional berlisensi dan tautan verifikasi.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-mono font-medium hover:opacity-90"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tambah Sertifikat</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center font-mono text-xs text-slate-500">Memuat sertifikat...</div>
      ) : (
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-[#11131A]">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <tr>
                <th className="p-4 font-medium">Nama Sertifikasi</th>
                <th className="p-4 font-medium">Penerbit</th>
                <th className="p-4 font-medium">Tanggal Terbit</th>
                <th className="p-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {certificates.map((cert) => (
                <tr key={cert.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="p-4 font-sans font-bold text-slate-900 dark:text-slate-100">
                    <div>{cert.title}</div>
                    <span className="text-[11px] font-mono text-slate-400">ID: {cert.credentialId || '-'}</span>
                  </td>
                  <td className="p-4">{cert.issuer}</td>
                  <td className="p-4">{cert.issueDate}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => handleOpenEdit(cert)} className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => handleDelete(cert.id!)} className="p-1.5 rounded hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-500">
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
      {isModalOpen && editingCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="max-w-xl w-full bg-white dark:bg-[#11131A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 my-8">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {editingCert.id ? 'Edit Sertifikat' : 'Tambah Sertifikat Baru'}
            </h2>
            <form onSubmit={handleSave} className="space-y-3 text-xs font-mono">
              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Nama Sertifikasi *</label>
                <input
                  type="text"
                  required
                  value={editingCert.title || ''}
                  onChange={(e) => setEditingCert({ ...editingCert, title: e.target.value })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Institusi Penerbit *</label>
                  <input
                    type="text"
                    required
                    value={editingCert.issuer || ''}
                    onChange={(e) => setEditingCert({ ...editingCert, issuer: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Tanggal Terbit *</label>
                  <input
                    type="text"
                    required
                    value={editingCert.issueDate || ''}
                    onChange={(e) => setEditingCert({ ...editingCert, issueDate: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Credential ID</label>
                  <input
                    type="text"
                    value={editingCert.credentialId || ''}
                    onChange={(e) => setEditingCert({ ...editingCert, credentialId: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Verification URL</label>
                  <input
                    type="text"
                    value={editingCert.credentialUrl || ''}
                    onChange={(e) => setEditingCert({ ...editingCert, credentialUrl: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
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
