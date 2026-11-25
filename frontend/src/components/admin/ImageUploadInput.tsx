import React, { useRef } from 'react';
import { Upload, Image as ImageIcon, Trash2 } from 'lucide-react';

interface ImageUploadInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
  helperText?: string;
}

export const ImageUploadInput: React.FC<ImageUploadInputProps> = ({
  label,
  value,
  onChange,
  required = false,
  placeholder = 'https://... atau klik tombol Upload dari Komputer',
  helperText = 'Mendukung format PNG, JPG, WebP, SVG (Maks. 10MB)',
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Pilih file gambar yang valid (PNG, JPG, WebP, SVG).');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert('Ukuran gambar maksimal 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      onChange(base64String);
    };
    reader.readAsDataURL(file);
    // Reset file input value so re-selecting same file triggers change
    e.target.value = '';
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-mono uppercase tracking-wider text-neutral-300 font-semibold">
          {label} {required && <span className="text-orange-500">*</span>}
        </label>
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="text-[11px] font-mono text-rose-400 hover:text-rose-300 inline-flex items-center gap-1 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Hapus Gambar</span>
          </button>
        )}
      </div>

      {/* Input Group: URL Text Input + Upload from Local Button */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <input
            type="text"
            required={required && !value}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#08080A] text-white text-xs font-mono placeholder-neutral-600 focus:outline-none focus:border-orange-500 transition-colors"
          />
        </div>

        {/* Hidden Native File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />

        {/* Upload Button */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500/15 hover:bg-orange-500/25 border border-orange-500/30 text-orange-400 hover:text-orange-300 font-mono text-xs font-semibold transition-colors shrink-0"
        >
          <Upload className="w-4 h-4" />
          <span>Upload dari Komputer</span>
        </button>
      </div>

      {/* Helper text */}
      <p className="text-[10px] font-mono text-neutral-500">
        {helperText}
      </p>

      {/* Live Thumbnail Preview */}
      {value && (
        <div className="relative mt-2 p-2 rounded-2xl bg-[#08080A] border border-neutral-800 max-w-sm">
          <div className="relative aspect-video rounded-xl overflow-hidden bg-neutral-900 flex items-center justify-center">
            <img
              src={value}
              alt="Preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                // If invalid URL, display placeholder icon
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="absolute top-2 left-2 px-2 py-1 rounded bg-black/70 backdrop-blur text-[10px] font-mono text-neutral-300 flex items-center gap-1">
              <ImageIcon className="w-3 h-3 text-orange-500" />
              <span>Preview Terpasang</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
