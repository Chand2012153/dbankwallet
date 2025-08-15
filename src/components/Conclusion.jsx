import React from 'react';
import Layout from './Layout';
import { ShieldCheck, Send, UserCheck, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Conclusion() {
  return (
    <Layout>
      <section className="bg-white text-gray-900 py-20">
        <div className="max-w-6xl mx-auto px-6">

          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-sky-700">
              Final Thoughts
            </h1>
            <p className="text-lg mt-4 text-gray-600 max-w-2xl mx-auto">
              Dbank is not just a platform — it's a movement redefining how we experience and control personal finance. With transparency, speed, and empowerment at its core, Dbank sets a new standard for modern digital banking.
            </p>
          </div>

          {/* Key Benefits Section */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center mb-24">
            <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
              <ShieldCheck className="w-10 h-10 text-sky-600 mx-auto mb-4" />
              <h3 className="text-sky-700 font-semibold text-lg mb-2">Trusted & Secure</h3>
              <p className="text-gray-600 text-sm">
                End-to-end encryption, blockchain immutability, and complete user control make Dbank the safest place for your money.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
              <Send className="w-10 h-10 text-sky-600 mx-auto mb-4" />
              <h3 className="text-sky-700 font-semibold text-lg mb-2">Instant Transfers</h3>
              <p className="text-gray-600 text-sm">
                Say goodbye to waiting. Move your money globally in seconds — anytime, anywhere, without hidden fees.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
              <UserCheck className="w-10 h-10 text-sky-600 mx-auto mb-4" />
              <h3 className="text-sky-700 font-semibold text-lg mb-2">User Empowerment</h3>
              <p className="text-gray-600 text-sm">
                Full autonomy over your finances. No intermediaries, no approvals, just financial freedom in your hands.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
              <TrendingUp className="w-10 h-10 text-sky-600 mx-auto mb-4" />
              <h3 className="text-sky-700 font-semibold text-lg mb-2">Future-Ready Finance</h3>
              <p className="text-gray-600 text-sm">
                Built for tomorrow, today. Scalable, sustainable, and always evolving to meet user needs and global trends.
              </p>
            </div>
          </div>

          {/* Extended Conclusion */}
          <div className="bg-blue-50 rounded-xl p-10 shadow-lg">
            <h2 className="text-3xl font-bold text-sky-700 text-center mb-4">Conclusion</h2>
            <p className="text-gray-700 text-lg text-center max-w-4xl mx-auto">
              Dbank revolutionizes personal finance by providing a secure, transparent, and user-friendly platform powered by blockchain technology. It eliminates middlemen, reducing costs and improving efficiency, while giving users full control over their funds. Whether you're saving securely, transferring money instantly, or ensuring financial transparency for your business, Dbank empowers you to fully embrace the benefits of decentralized banking.
            </p>
          </div>

          {/* Final CTA */}
          <div className="mt-16 text-center">
            <Link
              to="/deposit"
              className="inline-block bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 px-8 rounded-full text-lg shadow-md transition"
            >
              Get Started with Dbank
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
