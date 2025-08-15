import React from 'react';
import Layout from './Layout';

export default function Help() {
  return (
    <Layout>
      <section className="bg-white text-gray-900 py-20">
        <div className="max-w-6xl mx-auto px-6">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-sky-700">
              Help Center
            </h1>
            <p className="text-lg mt-4 text-gray-600 max-w-2xl mx-auto">
              Find answers to common questions or contact us for more assistance.
            </p>
          </div>

          {/* FAQ Section */}
          <div className="mb-24">
            <h2 className="text-3xl font-bold text-sky-700 text-center mb-10">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
              {/* FAQ 1 */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
                <h3 className="text-xl font-semibold text-sky-700 mb-4">
                  How do I deposit funds into my account?
                </h3>
                <p className="text-gray-600">
                  Depositing funds is easy! Just navigate to the "Deposit" section , enter the amount you wish to deposit, and follow the on-screen instructions.
                </p>
              </div>

              {/* FAQ 2 */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
                <h3 className="text-xl font-semibold text-sky-700 mb-4">
                  How can I withdraw funds?
                </h3>
                <p className="text-gray-600">
                  To withdraw funds, go to the "Withdraw" section, choose the withdrawal method, and follow the instructions. Note that there may be a delay for time-locked withdrawals.
                </p>
              </div>

              {/* FAQ 3 */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
                <h3 className="text-xl font-semibold text-sky-700 mb-4">
                  What is a time-locked withdrawal?
                </h3>
                <p className="text-gray-600">
                  A time-locked withdrawal allows you to request funds, but you can only claim them after a specified delay, encouraging savings and discipline.
                </p>
              </div>
            </div>
          </div>

          {/* How it Works Section */}
          <div className="bg-blue-50 rounded-xl p-12 mb-20">
            <h2 className="text-3xl font-bold text-sky-700 text-center mb-10">
              How Dbank Works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
              {/* Step 1 */}
              <div className="text-center">
                <div className="bg-sky-700 text-white p-6 rounded-xl mb-4">
                  <span className="text-4xl">🔒</span>
                </div>
                <h3 className="text-lg font-semibold text-sky-700 mb-4">Secure Deposits</h3>
                <p className="text-gray-600">
                  Securely deposit funds using Ethereum-based smart contracts with low fees and complete transparency.
                </p>
              </div>

              {/* Step 2 */}
              <div className="text-center">
                <div className="bg-sky-700 text-white p-6 rounded-xl mb-4">
                  <span className="text-4xl">💸</span>
                </div>
                <h3 className="text-lg font-semibold text-sky-700 mb-4">Instant Transfers</h3>
                <p className="text-gray-600">
                  Send funds instantly, directly from one wallet to another, without the need for intermediaries or delays.
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center">
                <div className="bg-sky-700 text-white p-6 rounded-xl mb-4">
                  <span className="text-4xl">🔑</span>
                </div>
                <h3 className="text-lg font-semibold text-sky-700 mb-4">Full Control</h3>
                <p className="text-gray-600">
                  With decentralized finance, you have full control over your funds. No more relying on traditional banks.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="mt-24 text-center">
            <h2 className="text-3xl font-bold text-sky-700 mb-6">
              Need Help? Contact Us
            </h2>
            <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">
              For any further inquiries or assistance, feel free to reach out to our team via email. We're always here to help!
            </p>
            <div className="mb-12">
              <a
                href="mailto:shaann950@gmail.com"
                className="inline-block bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 px-8 rounded-full text-lg shadow-md transition"
              >
                Contact Us via Email
              </a>
            </div>
          </div>

          {/* Trust & Transparency Section */}
          <div className="bg-gray-100 py-12 mt-24 text-center">
            <h2 className="text-3xl font-bold text-sky-700 mb-6">
              Built on Trust & Transparency
            </h2>
            <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">
              We value transparency. All transactions and operations on our platform are recorded on the blockchain, ensuring full accountability and security.
            </p>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our mission is to build a decentralized financial system that is accessible, secure, and transparent for everyone.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
