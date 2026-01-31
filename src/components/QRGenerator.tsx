// QR Code Generator Component

'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { HealthCard } from '@/lib/types';
import { hashCard, shortHash } from '@/lib/hash';

interface Props {
  card: HealthCard;
}

type QRMode = 'link' | 'embedded';

export function QRGenerator({ card }: Props) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [mode, setMode] = useState<QRMode>('link');
  const [hash, setHash] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    generateQR();
  }, [card, mode]);

  const generateQR = async () => {
    setLoading(true);
    try {
      const cardHash = await hashCard(card);
      setHash(cardHash);

      let data: string;
      const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';

      if (mode === 'link') {
        // Link mode: just URL to verify page
        data = `${baseUrl}/verify/${cardHash}`;
      } else {
        // Embedded mode: full card data in base64
        const cardData = {
          ...card,
          hash: cardHash,
        };
        const encoded = btoa(JSON.stringify(cardData));
        data = `${baseUrl}/view/${encoded}`;
      }

      const url = await QRCode.toDataURL(data, {
        width: 280,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#ffffff',
        },
        errorCorrectionLevel: mode === 'embedded' ? 'L' : 'M',
      });

      setQrDataUrl(url);
    } catch (error) {
      console.error('QR generation error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.download = `health-card-qr-${mode}.png`;
    link.href = qrDataUrl;
    link.click();
  };

  const handleCopyHash = async () => {
    await navigator.clipboard.writeText(hash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 max-w-md mx-auto">
      <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
        📱 Share Your Health Card
      </h3>

      {/* Mode Toggle */}
      <div className="flex rounded-lg bg-gray-100 p-1 mb-6">
        <button
          onClick={() => setMode('link')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            mode === 'link'
              ? 'bg-white text-gray-900 shadow'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          🔗 Link Only
        </button>
        <button
          onClick={() => setMode('embedded')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            mode === 'embedded'
              ? 'bg-white text-gray-900 shadow'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          📦 Offline Data
        </button>
      </div>

      {/* Mode Description */}
      <div className={`mb-4 p-3 rounded-lg text-sm ${
        mode === 'link' 
          ? 'bg-blue-50 text-blue-800' 
          : 'bg-amber-50 text-amber-800'
      }`}>
        {mode === 'link' ? (
          <p>
            <strong>Link Mode:</strong> Compact QR that links to verification page. 
            Requires internet to view full card.
          </p>
        ) : (
          <p>
            <strong>⚠️ Offline Mode:</strong> Contains full card data. Works without internet, 
            but anyone who scans can read your medical info.
          </p>
        )}
      </div>

      {/* QR Code */}
      <div className="flex justify-center mb-6">
        {loading ? (
          <div className="w-[280px] h-[280px] bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="animate-spin w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full"></div>
          </div>
        ) : (
          <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
            <img src={qrDataUrl} alt="Health Card QR Code" className="w-[280px] h-[280px]" />
          </div>
        )}
      </div>

      {/* Hash Display */}
      <div className="bg-gray-50 rounded-lg p-3 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">Verification Hash:</span>
          <button
            onClick={handleCopyHash}
            className="text-xs text-blue-600 hover:underline"
          >
            {copied ? '✓ Copied!' : 'Copy'}
          </button>
        </div>
        <code className="text-xs text-gray-700 font-mono break-all">
          {shortHash(hash)}
        </code>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleDownload}
          disabled={loading}
          className="px-4 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          ⬇️ Download
        </button>
        <button
          onClick={() => window.print()}
          className="px-4 py-3 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors"
        >
          🖨️ Print
        </button>
      </div>
    </div>
  );
}
