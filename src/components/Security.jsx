import React from 'react';
import Layout from '../components/Layout';
import { FaShieldAlt, FaLock, FaUserCheck, FaKey } from 'react-icons/fa';

export default function Security() {
  return (
    <Layout>
      <section className="bg-white text-black py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-16 mt-20">
            <h1 className="text-4xl sm:text-5xl font-bold text-blue-700">Your Security is Our Priority</h1>
            <p className="text-lg sm:text-xl mt-4 max-w-3xl mx-auto text-gray-600">
              At Dbank, we go above and beyond to keep your information and funds safe. Our platform is built with enterprise-grade security standards to ensure you’re protected 24/7.
            </p>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div className="flex items-start">
              <FaShieldAlt className="text-4xl text-blue-600 mr-6" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Bank-Level Encryption</h3>
                <p className="text-gray-600">
                  Your data is protected using 256-bit SSL encryption — the same standard used by banks and global payment systems.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <FaLock className="text-4xl text-blue-600 mr-6" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Two-Factor Authentication</h3>
                <p className="text-gray-600">
                  Enable 2FA for an added layer of protection on your account. We support TOTP-based apps for maximum control.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <FaUserCheck className="text-4xl text-blue-600 mr-6" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Verified Transactions</h3>
                <p className="text-gray-600">
                  Each transaction undergoes verification checks to avoid fraud and unauthorized activity. Only you control your funds.
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <FaKey className="text-4xl text-blue-600 mr-6" />
              <div>
                <h3 className="text-xl font-semibold mb-2">Private Key Protection</h3>
                <p className="text-gray-600">
                  We never store your private keys. Your wallet is secured on-chain and only accessible by you — not even Dbank can access it.
                </p>
              </div>
            </div>
          </div>

          {/* Commitment Banner */}
          <div className="bg-blue-50 rounded-xl p-10 text-center shadow-md">
            <h2 className="text-3xl font-semibold text-blue-800 mb-4">We Never Compromise on Security</h2>
            <p className="text-gray-700 max-w-2xl mx-auto text-lg">
              Whether you’re sending crypto or simply storing it, your peace of mind is our mission. Our infrastructure is monitored 24/7 and routinely audited for vulnerabilities.
            </p>
          </div>

          {/* FAQs */}
          <div className="mt-20">
            <h2 className="text-3xl font-semibold text-center text-blue-800 mb-8">Frequently Asked Questions (FAQs)</h2>
            <div className="max-w-3xl mx-auto space-y-8 text-left">
              <div>
                <h3 className="font-semibold text-lg text-blue-700">Is my personal information safe?</h3>
                <p className="text-gray-600">Yes. We use industry-standard encryption, and your data is never sold or shared with third parties.</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg text-blue-700">Do you store my private keys?</h3>
                <p className="text-gray-600">No. You fully control your private keys and wallet. We cannot access your funds even if we wanted to.</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg text-blue-700">How does 2FA work?</h3>
                <p className="text-gray-600">Two-Factor Authentication uses time-based apps (like Google Authenticator) to secure your login beyond just a password.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
