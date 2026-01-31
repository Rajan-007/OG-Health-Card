// Landing Page

import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-red-50 via-white to-gray-50">
      {/* Hero Section */}
      <div className="max-w-5xl mx-auto px-4 py-16 sm:py-24">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span className="animate-pulse">●</span>
            Privacy-First • AI-Powered • Verified
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            AI Emergency
            <span className="text-red-600"> Health Card</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Convert complex medical reports into simple, portable emergency health summaries.
            Share via QR code for instant access when it matters most.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/create"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-600 text-white rounded-xl text-lg font-semibold hover:bg-red-700 transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              <span className="text-2xl">🏥</span>
              Create Health Card
            </Link>
            <Link
              href="/cards"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-gray-300 text-gray-700 rounded-xl text-lg font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all"
            >
              <span className="text-2xl">📋</span>
              View My Cards
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🤖</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">AI-Powered Extraction</h3>
            <p className="text-gray-600">
              Paste your medical report and AI automatically extracts allergies, medications, and conditions.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📱</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">QR Code Sharing</h3>
            <p className="text-gray-600">
              Generate QR codes for emergency responders to instantly access your health information.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🔒</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Verified & Secure</h3>
            <p className="text-gray-600">
              Cryptographic hash ensures your health data integrity and hasn&apos;t been tampered with.
            </p>
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '1', icon: '📄', title: 'Paste Report', desc: 'Copy text from your medical report' },
              { step: '2', icon: '🤖', title: 'AI Extracts', desc: 'AI identifies key health information' },
              { step: '3', icon: '✏️', title: 'Review & Edit', desc: 'Verify and add any missing details' },
              { step: '4', icon: '📱', title: 'Share', desc: 'Get QR code for emergency access' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="relative inline-block">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">{item.icon}</span>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 text-white rounded-full text-sm font-bold flex items-center justify-center">
                    {item.step}
                  </div>
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center bg-gradient-to-r from-red-600 to-red-500 rounded-3xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Create Your Health Card?</h2>
          <p className="text-red-100 mb-8 max-w-xl mx-auto">
            Your health information stored locally, verified cryptographically, shareable instantly.
          </p>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-red-600 rounded-xl text-lg font-semibold hover:bg-red-50 transition-all"
          >
            Get Started Free →
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 mt-12">
        <div className="max-w-5xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>AI Emergency Health Card • Your data stays on your device • Not a substitute for professional medical advice</p>
        </div>
      </footer>
    </main>
  );
}
