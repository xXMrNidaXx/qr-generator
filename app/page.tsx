'use client';
import { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';

type QRType = 'url' | 'text' | 'wifi' | 'email' | 'phone';

export default function Home() {
  const [type, setType] = useState<QRType>('url');
  const [input, setInput] = useState('https://');
  const [wifiName, setWifiName] = useState('');
  const [wifiPass, setWifiPass] = useState('');
  const [wifiType, setWifiType] = useState('WPA');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [color, setColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateQR = async () => {
    let data = input;
    
    if (type === 'wifi') {
      data = 'WIFI:T:' + wifiType + ';S:' + wifiName + ';P:' + wifiPass + ';;';
    } else if (type === 'email') {
      data = 'mailto:' + input;
    } else if (type === 'phone') {
      data = 'tel:' + input;
    }

    if (!data || data === 'https://') return;

    try {
      const url = await QRCode.toDataURL(data, {
        width: 300,
        margin: 2,
        color: { dark: color, light: bgColor }
      });
      setQrDataUrl(url);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const timer = setTimeout(generateQR, 300);
    return () => clearTimeout(timer);
  }, [input, wifiName, wifiPass, wifiType, type, color, bgColor]);

  const downloadPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = qrDataUrl;
    link.click();
  };

  const downloadSvg = async () => {
    let data = input;
    if (type === 'wifi') data = 'WIFI:T:' + wifiType + ';S:' + wifiName + ';P:' + wifiPass + ';;';
    else if (type === 'email') data = 'mailto:' + input;
    else if (type === 'phone') data = 'tel:' + input;

    const svg = await QRCode.toString(data, { type: 'svg', width: 300, margin: 2, color: { dark: color, light: bgColor } });
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = 'qrcode.svg';
    link.href = url;
    link.click();
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">📱 QR Code Generator</h1>
        <p className="text-gray-400">Create QR codes instantly. Download as PNG or SVG.</p>
      </div>

      {/* Type selector */}
      <div className="flex flex-wrap gap-2 justify-center mb-6">
        {(['url', 'text', 'wifi', 'email', 'phone'] as QRType[]).map((t) => (
          <button
            key={t}
            onClick={() => { setType(t); setInput(t === 'url' ? 'https://' : ''); }}
            className={'px-4 py-2 rounded-lg transition ' + (type === t ? 'bg-purple-600' : 'bg-gray-800 hover:bg-gray-700')}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Input fields */}
      <div className="space-y-4 mb-6">
        {type === 'wifi' ? (
          <>
            <input
              type="text"
              placeholder="Network Name (SSID)"
              value={wifiName}
              onChange={(e) => setWifiName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-purple-500 focus:outline-none"
            />
            <input
              type="text"
              placeholder="Password"
              value={wifiPass}
              onChange={(e) => setWifiPass(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-purple-500 focus:outline-none"
            />
            <select
              value={wifiType}
              onChange={(e) => setWifiType(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700"
            >
              <option value="WPA">WPA/WPA2</option>
              <option value="WEP">WEP</option>
              <option value="nopass">No Password</option>
            </select>
          </>
        ) : (
          <input
            type={type === 'email' ? 'email' : type === 'phone' ? 'tel' : 'text'}
            placeholder={type === 'url' ? 'https://example.com' : type === 'email' ? 'email@example.com' : type === 'phone' ? '+1234567890' : 'Enter text...'}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 focus:border-purple-500 focus:outline-none"
          />
        )}
      </div>

      {/* Color pickers */}
      <div className="flex gap-4 justify-center mb-6">
        <label className="flex items-center gap-2">
          <span className="text-sm text-gray-400">QR Color</span>
          <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-10 h-10 rounded cursor-pointer" />
        </label>
        <label className="flex items-center gap-2">
          <span className="text-sm text-gray-400">Background</span>
          <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-10 h-10 rounded cursor-pointer" />
        </label>
      </div>

      {/* QR Display */}
      <div className="flex flex-col items-center mb-6">
        {qrDataUrl ? (
          <img src={qrDataUrl} alt="QR Code" className="rounded-lg shadow-lg" />
        ) : (
          <div className="w-[300px] h-[300px] bg-gray-900 rounded-lg flex items-center justify-center text-gray-500">
            Enter content to generate QR
          </div>
        )}
      </div>

      {/* Download buttons */}
      <div className="flex gap-3 justify-center mb-12">
        <button onClick={downloadPng} disabled={!qrDataUrl} className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 rounded-lg font-semibold transition">
          Download PNG
        </button>
        <button onClick={downloadSvg} disabled={!qrDataUrl} className="px-6 py-3 bg-gray-800 hover:bg-gray-700 disabled:bg-gray-700 rounded-lg font-semibold transition">
          Download SVG
        </button>
      </div>

      <footer className="text-center text-gray-500 text-sm">
        Built by <a href="https://twitter.com/MyBossisAI" className="text-purple-400 hover:underline">@MyBossisAI</a> 🤖
        <br /><a href="https://revolutionai.io/apps" className="hover:text-white">More AI Tools</a>
      </footer>
    </main>
  );
}
