import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit2, ExternalLink, Check, X } from 'lucide-react';
import { api } from '../../services/api.js';
import { Project } from '../../types/index.js';
import { Badge } from '../../components/common/Badge.js';
import { ImageUploadInput } from '../../components/admin/ImageUploadInput.js';

export const AdminProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  async function loadProjects() {
    setLoading(true);
    try {
      const data = await api.getAdminProjects();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  const handleOpenCreate = () => {
    setEditingProject({
      title: '',
      slug: '',
      summary: '',
      problemStatement: '',
      solutionOverview: '',
      technologies: ['TypeScript', 'Node.js', 'React.js'],
      category: 'Full-Stack',
      status: 'Production',
      isFeatured: false,
      isPublished: true,
      order: projects.length + 1,
      thumbnailUrl: '',
      galleryUrls: [],
      demoUrl: '',
      githubUrl: '',
      clientName: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: Project) => {
    setEditingProject({ ...p });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus proyek ini?')) return;
    try {
      await api.deleteProject(id);
      await loadProjects();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    try {
      if (editingProject.id) {
        await api.updateProject(editingProject.id, editingProject);
      } else {
        await api.createProject(editingProject);
      }
      setIsModalOpen(false);
      await loadProjects();
    } catch (err: any) {
      alert(err.message || 'Gagal menyimpan proyek');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Manajemen Proyek & Studi Kasus
          </h1>
          <p className="text-xs font-mono text-slate-500 mt-1">
            Kelola artefak software engineering, status publikasi, dan tautan demo live.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-mono font-medium hover:opacity-90"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Tambah Proyek Baru</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 text-center font-mono text-xs text-slate-500">Memuat katalog proyek...</div>
      ) : (
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-[#11131A]">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <tr>
                <th className="p-4 font-medium">Judul Proyek</th>
                <th className="p-4 font-medium">Kategori</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Publikasi</th>
                <th className="p-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {projects.map((proj) => (
                <tr key={proj.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                  <td className="p-4 font-sans font-bold text-slate-900 dark:text-slate-100">
                    <div>{proj.title}</div>
                    <span className="text-[11px] font-mono text-slate-400">/{proj.slug}</span>
                  </td>
                  <td className="p-4"><Badge variant="default">{proj.category}</Badge></td>
                  <td className="p-4">{proj.status}</td>
                  <td className="p-4">
                    {proj.isPublished ? (
                      <span className="text-emerald-500 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Published
                      </span>
                    ) : (
                      <span className="text-slate-400 flex items-center gap-1">
                        <X className="w-3.5 h-3.5" /> Draft
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(proj)}
                      className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(proj.id!)}
                      className="p-1.5 rounded hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-500"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal Form */}
      {isModalOpen && editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="max-w-2xl w-full bg-white dark:bg-[#11131A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 md:p-8 space-y-6 my-8">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              {editingProject.id ? 'Edit Data Proyek' : 'Tambah Proyek Baru'}
            </h2>

            <form onSubmit={handleSave} className="space-y-4 text-xs font-mono">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Judul Proyek *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.title || ''}
                    onChange={(e) => {
                      const title = e.target.value;
                      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                      setEditingProject({ ...editingProject, title, slug });
                    }}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Slug URL *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.slug || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Ringkasan Singkat (Summary) *</label>
                <input
                  type="text"
                  required
                  value={editingProject.summary || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Problem Statement *</label>
                <textarea
                  required
                  rows={3}
                  value={editingProject.problemStatement || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, problemStatement: e.target.value })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Solusi Arsitektur *</label>
                <textarea
                  required
                  rows={3}
                  value={editingProject.solutionOverview || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, solutionOverview: e.target.value })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Kategori</label>
                  <select
                    value={editingProject.category || 'Full-Stack'}
                    onChange={(e: any) => setEditingProject({ ...editingProject, category: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-neutral-800 bg-[#121215] text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="Full-Stack" className="bg-[#1a1a1f] text-white">Full-Stack</option>
                    <option value="Systems & Backend" className="bg-[#1a1a1f] text-white">Systems & Backend</option>
                    <option value="Mobile" className="bg-[#1a1a1f] text-white">Mobile</option>
                    <option value="Cloud & DevOps" className="bg-[#1a1a1f] text-white">Cloud & DevOps</option>
                    <option value="Research" className="bg-[#1a1a1f] text-white">Research</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Status</label>
                  <select
                    value={editingProject.status || 'Production'}
                    onChange={(e: any) => setEditingProject({ ...editingProject, status: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-neutral-800 bg-[#121215] text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="In Development" className="bg-[#1a1a1f] text-white">In Development</option>
                    <option value="Production" className="bg-[#1a1a1f] text-white">Production</option>
                    <option value="Archived" className="bg-[#1a1a1f] text-white">Archived</option>
                  </select>
                </div>
              </div>

              <ImageUploadInput
                label="Thumbnail Image"
                required
                value={editingProject.thumbnailUrl || ''}
                onChange={(val) => setEditingProject({ ...editingProject, thumbnailUrl: val })}
                placeholder="Pilih file dari komputer atau tempelkan URL..."
                helperText="Upload gambar dari komputer Anda (PNG/JPG) atau masukkan URL web."
              />

              <div className="space-y-1">
                <label className="text-slate-700 dark:text-slate-300">Nama Klien / Mitra (Opsional — untuk hitung Happy Clients otomatis)</label>
                <input
                  type="text"
                  placeholder="Contoh: PT Teknologi Nusantara"
                  value={editingProject.clientName || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, clientName: e.target.value })}
                  className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">Demo URL</label>
                  <input
                    type="text"
                    value={editingProject.demoUrl || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, demoUrl: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-slate-700 dark:text-slate-300">GitHub Repo URL</label>
                  <input
                    type="text"
                    value={editingProject.githubUrl || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                    className="w-full p-2 rounded border border-slate-200 dark:border-slate-800 bg-transparent"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProject.isPublished !== false}
                    onChange={(e) => setEditingProject({ ...editingProject, isPublished: e.target.checked })}
                  />
                  <span>Publikasikan (Live)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!editingProject.isFeatured}
                    onChange={(e) => setEditingProject({ ...editingProject, isFeatured: e.target.checked })}
                  />
                  <span>Tampilkan di Homepage (Featured)</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold hover:opacity-90"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
