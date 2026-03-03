import { useState, useRef, useCallback } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

const QR_SIZE = 240;

export default function QRGenerator({ onToast }) {
  const [input, setInput] = useState('');
  const [qrValue, setQrValue] = useState('');
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef(null);

  const generate = useCallback(() => {
    if (!input.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setQrValue(input.trim());
      setLoading(false);
    }, 400);
  }, [input]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') generate();
  };

  const clear = () => {
    setInput('');
    setQrValue('');
  };

  const download = () => {
    const canvas = canvasRef.current?.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'qr-code.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
    onToast('QR code downloaded successfully');
  };

  return (
    <div className="glass rounded-2xl shadow-2xl shadow-black/40 w-full max-w-md p-8 sm:p-10 animate-slide-up">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          QR Generator
        </h1>
        <p className="text-slate-400 text-sm mt-2">
          Paste any URL or text to generate a QR code
        </p>
      </div>

      <div className="space-y-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter URL or text..."
          aria-label="Text or URL input"
          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 outline-none transition-all duration-300 focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20 text-sm"
        />

        <div className="flex gap-3">
          <button
            onClick={generate}
            disabled={!input.trim() || loading}
            aria-label="Generate QR code"
            className="flex-1 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold transition-all duration-300 hover:bg-indigo-500 hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-500/25 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Generating...
              </span>
            ) : (
              'Generate QR'
            )}
          </button>

          {qrValue && (
            <button
              onClick={clear}
              aria-label="Clear QR code"
              className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-medium transition-all duration-300 hover:bg-white/10 hover:scale-[1.02] active:scale-[0.98]"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {qrValue && (
        <div className="mt-8 flex flex-col items-center gap-5 animate-fade-in">
          <div
            ref={canvasRef}
            className="bg-white rounded-2xl p-4 shadow-lg shadow-black/20"
          >
            <QRCodeCanvas
              value={qrValue}
              size={QR_SIZE}
              level="H"
              marginSize={0}
              bgColor="#ffffff"
              fgColor="#0f172a"
            />
          </div>

          <button
            onClick={download}
            aria-label="Download QR code as PNG"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold transition-all duration-300 hover:bg-emerald-500 hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-500/25 active:scale-[0.98]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3" />
            </svg>
            Download PNG
          </button>
        </div>
      )}
    </div>
  );
}
