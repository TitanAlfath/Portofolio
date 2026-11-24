import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in component:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#08080A] text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md p-8 rounded-[28px] bg-[#121215] border border-neutral-800 space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-orange-950/50 border border-orange-800 flex items-center justify-center mx-auto text-orange-500 font-bold text-xl">
              !
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Terjadi Kesalahan Tampilan
            </h2>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Sistem mendeteksi kendala rendering komponen. Silakan klik tombol di bawah untuk memuat ulang aplikasi.
            </p>
            <button
              onClick={() => {
                localStorage.removeItem('titan_profile_cache');
                window.location.reload();
              }}
              className="px-6 py-2.5 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-mono text-xs font-semibold transition-all shadow-lg hover:shadow-orange-500/25"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
