import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FolderKanban, 
  FileText, 
  Mail, 
  Award, 
  Trophy, 
  Users, 
  Activity, 
  Eye, 
  CheckCircle2 
} from 'lucide-react';
import { api } from '../../services/api.js';
import { DashboardStats, AuditLog } from '../../types/index.js';

export const AdminDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const [statsData, logsData] = await Promise.all([
          api.getDashboardStats(),
          api.getAuditLogs(),
        ]);
        setStats(statsData);
        setAuditLogs(Array.isArray(logsData) ? logsData.slice(0, 8) : []);
      } catch (err) {
        console.error('Failed to load admin stats:', err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center font-mono text-xs text-slate-500">
        Memuat ikhtisar statistik CMS...
      </div>
    );
  }

  const statCards = [
    { label: 'Total Proyek', val: stats?.totalProjects || 0, sub: `${stats?.publishedProjects} dipublikasikan`, link: '/admin/projects', icon: FolderKanban },
    { label: 'Jurnal & Artikel', val: stats?.totalArticles || 0, sub: `${stats?.publishedArticles} terbit`, link: '/admin/articles', icon: FileText },
    { label: 'Pesan Masuk', val: stats?.totalMessages || 0, sub: `${stats?.unreadMessages} belum dibaca`, link: '/admin/messages', icon: Mail, highlight: (stats?.unreadMessages || 0) > 0 },
    { label: 'Sertifikasi', val: stats?.totalCertificates || 0, sub: 'Kredensial resmi', link: '/admin/certificates', icon: Award },
    { label: 'Prestasi & Penghargaan', val: stats?.totalAchievements || 0, sub: 'Rekognisi kompetitif', link: '/admin/achievements', icon: Trophy },
    { label: 'Organisasi & Peran', val: stats?.totalOrganizations || 0, sub: 'Kepemimpinan', link: '/admin/organizations', icon: Users },
  ];

  return (
    <div className="space-y-10">
      {/* Welcome Banner */}
      <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-sky-600 dark:text-sky-400 font-semibold block uppercase">
            // Sistem Konten Terpusat
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mt-1">
            Selamat Datang, Titan Alfatah
          </h1>
          <p className="text-xs text-slate-500 font-mono mt-1">
            Kelola seluruh konten, proyek, artikel, dan pengaturan platform tanpa perlu redeployment kode.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/admin/projects"
            className="px-4 py-2 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-mono font-medium hover:opacity-90"
          >
            + Tambah Proyek
          </Link>
          <Link
            to="/admin/articles"
            className="px-4 py-2 rounded border border-slate-300 dark:border-slate-700 text-xs font-mono font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            + Tulis Artikel
          </Link>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <Link
              key={i}
              to={card.link}
              className={`p-6 rounded-xl border bg-white dark:bg-[#11131A] transition-all hover:border-slate-400 dark:hover:border-slate-700 ${
                card.highlight
                  ? 'border-sky-500/50 bg-sky-50/20 dark:bg-sky-950/20'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-500">{card.label}</span>
                <Icon className="w-4 h-4 text-slate-400" />
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-bold font-mono text-slate-900 dark:text-slate-100">
                  {card.val}
                </span>
                <span className="text-xs font-mono text-slate-500">{card.sub}</span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Audit Logs Table */}
      <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A] space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-sky-500" />
            <h2 className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100 uppercase font-mono">
              Audit Aktivitas & Riwayat Perubahan (Security Log)
            </h2>
          </div>
          <span className="text-[11px] font-mono text-slate-500">Principle of Least Privilege</span>
        </div>

        {auditLogs.length === 0 ? (
          <p className="text-xs font-mono text-slate-500 py-4">Belum ada riwayat aktivitas mutasi tercatat.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <tr>
                  <th className="py-2.5 font-medium">Aksi</th>
                  <th className="py-2.5 font-medium">Koleksi</th>
                  <th className="py-2.5 font-medium">Dokumen ID</th>
                  <th className="py-2.5 font-medium">Pelaksana</th>
                  <th className="py-2.5 font-medium text-right">Waktu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {auditLogs.map((log) => (
                  <tr key={log.id} className="text-slate-700 dark:text-slate-300">
                    <td className="py-2.5">
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold">
                        {log.action}
                      </span>
                    </td>
                    <td className="py-2.5 text-sky-600 dark:text-sky-400">{log.collection}</td>
                    <td className="py-2.5">{log.documentId}</td>
                    <td className="py-2.5 text-slate-500">{log.adminEmail}</td>
                    <td className="py-2.5 text-right text-slate-400">
                      {log.timestamp ? new Date(log.timestamp).toLocaleTimeString() : 'Recent'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
