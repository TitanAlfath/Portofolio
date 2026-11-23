import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Edit2, Mail, Check, Archive } from 'lucide-react';
import { api } from '../../services/api.js';
import { ContactMessage } from '../../types/index.js';
import { Badge } from '../../components/common/Badge.js';

export const AdminMessagesPage: React.FC = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [archivedView, setArchivedView] = useState(false);

  async function loadMessages() {
    setLoading(true);
    try {
      const data = await api.getAdminMessages(archivedView);
      setMessages(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMessages();
  }, [archivedView]);

  const handleToggleRead = async (id: string, currentRead: boolean) => {
    try {
      await api.markMessageRead(id, !currentRead);
      await loadMessages();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleArchive = async (id: string) => {
    try {
      await api.archiveMessage(id, !archivedView);
      await loadMessages();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Hapus pesan ini secara permanen?')) return;
    try {
      await api.deleteMessage(id);
      await loadMessages();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Kotak Masuk Pesan & Inquiry Kolaborasi
          </h1>
          <p className="text-xs font-mono text-slate-500 mt-1">
            Daftar formulir kontak masuk dari klien, perekrut, dan kolaborator.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setArchivedView(false)}
            className={`px-3 py-1.5 rounded text-xs font-mono ${
              !archivedView ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold' : 'border border-slate-300 dark:border-slate-700'
            }`}
          >
            Aktif (Inbox)
          </button>
          <button
            onClick={() => setArchivedView(true)}
            className={`px-3 py-1.5 rounded text-xs font-mono ${
              archivedView ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold' : 'border border-slate-300 dark:border-slate-700'
            }`}
          >
            Arsip
          </button>
        </div>
      </div>

      {loading ? (
        <div className="py-12 text-center font-mono text-xs text-slate-500">Memuat pesan...</div>
      ) : messages.length === 0 ? (
        <div className="py-16 text-center font-mono text-xs text-slate-500 border border-slate-200 dark:border-slate-800 rounded-xl">
          Tidak ada pesan di folder ini.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-6 rounded-xl border transition-colors ${
                msg.isRead
                  ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11131A]'
                  : 'border-sky-500/50 bg-sky-50/10 dark:bg-sky-950/20'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800/60">
                <div className="flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full ${msg.isRead ? 'bg-slate-300 dark:bg-slate-700' : 'bg-sky-500'}`} />
                  <span className="font-bold text-sm text-slate-900 dark:text-slate-100">{msg.name}</span>
                  <a href={`mailto:${msg.email}`} className="text-xs font-mono text-sky-600 dark:text-sky-400 hover:underline">
                    &lt;{msg.email}&gt;
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="accent">{msg.inquiryType}</Badge>
                  <span className="text-[11px] font-mono text-slate-400">
                    {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString() : 'Baru saja'}
                  </span>
                </div>
              </div>

              <div className="py-4 space-y-2">
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-200">{msg.subject}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {msg.message}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleToggleRead(msg.id!, msg.isRead)}
                    className="hover:underline text-slate-500 flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{msg.isRead ? 'Tandai Belum Dibaca' : 'Tandai Dibaca'}</span>
                  </button>
                  <button
                    onClick={() => handleArchive(msg.id!)}
                    className="hover:underline text-slate-500 flex items-center gap-1"
                  >
                    <Archive className="w-3.5 h-3.5" />
                    <span>{archivedView ? 'Keluarkan dari Arsip' : 'Arsipkan'}</span>
                  </button>
                </div>
                <button
                  onClick={() => handleDelete(msg.id!)}
                  className="text-rose-500 hover:underline flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
