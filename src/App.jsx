import { useState } from 'react';
import QRGenerator from './components/QRGenerator';
import Toast from './components/Toast';

export default function App() {
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black flex items-center justify-center px-4 py-8">
      <QRGenerator onToast={showToast} />
      {toast && <Toast message={toast} />}
    </div>
  );
}
