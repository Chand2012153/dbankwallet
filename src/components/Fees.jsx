import React from 'react';
import Layout from './Layout';
import { FaCheckCircle, FaExclamationCircle, FaArrowRight } from 'react-icons/fa';

export default function Fees() {
  return (
    <Layout>
      <section className="bg-white p-1">
        <div className="max-w-7xl mx-auto px-6 mt-28">
          {/* Page Header */}
          <div className="text-center text-black mb-16">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 tracking-tight">
              Transparent Fees. No Hidden Costs. Ever.
            </h1>
            <p className="text-lg sm:text-xl mt-4 max-w-3xl mx-auto text-gray-600">
              At Dbank, we ensure a seamless financial experience with transparent and competitive fees. No surprises, no hidden charges. You pay exactly what you need, and we take care of the rest.
            </p>
          </div>

          {/* Why Trust Us Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-6">
              Why Trust Dbank with Your Transactions?
            </h2>
            <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto">
              We believe in keeping things simple and transparent. Here's why you can trust Dbank for low-cost, high-security financial transactions:
            </p>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center text-gray-800">
                <FaCheckCircle className="text-4xl text-blue-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold">No Hidden Fees</h3>
                <p className="mt-2 text-lg text-gray-600">What you see is what you pay. We don’t charge any extra platform fees.</p>
              </div>
              <div className="text-center text-gray-800">
                <FaExclamationCircle className="text-4xl text-yellow-500 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold">Clear & Transparent</h3>
                <p className="mt-2 text-lg text-gray-600">We provide full clarity on fees so you know exactly where your money goes.</p>
              </div>
              <div className="text-center text-gray-800">
                <FaArrowRight className="text-4xl text-blue-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold">Low Network Fees</h3>
                <p className="mt-2 text-lg text-gray-600">We only pass on the network fees, which are minimal and based on the blockchain's current congestion.</p>
              </div>
            </div>
          </div>

          {/* How Our Fees Work Section */}
          <div className="bg-blue-50 p-12 rounded-3xl shadow-lg mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-blue-700 text-center mb-6">
              How Our Fees Work
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 text-center">
              We operate with total transparency. Here’s what you need to know about our fees:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
              <div className="flex flex-col sm:flex-row items-center">
                <div className="w-14 h-14 bg-blue-700 text-white rounded-full flex items-center justify-center mr-6">
                  <FaCheckCircle className="text-2xl" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-700 text-center mt-4 sm:m-0">Network Fees Only</h3>
                  <p className="mt-2 text-lg text-gray-600">Our platform does not impose additional charges. Only network fees apply, based on blockchain conditions.</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center">
                <div className="w-14 h-14 bg-blue-700 text-white rounded-full flex items-center justify-center mr-6">
                  <FaExclamationCircle className="text-2xl" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-blue-700 text-center mt-4 sm:m-0">Low, Fluctuating Fees</h3>
                  <p className="mt-2 text-lg text-gray-600">Gas fees change according to network congestion but are generally low. We only pass the necessary fees along to you.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Fee Breakdown Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-blue-700 mb-6">
              Fee Breakdown at a Glance
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Here’s a quick overview of how our fees are structured:
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center mt-8">
              <div className="bg-blue-100 p-8 rounded-xl shadow-lg mx-4 w-full sm:w-96">
                <h3 className="text-2xl font-semibold text-blue-700 mb-4">Network Fee (Gas Fee)</h3>
                <p className="text-lg text-gray-600">The blockchain network determines the gas fee. These fees are typically low and vary based on network congestion at the time of your transaction.</p>
              </div>
              <div className="bg-blue-100 p-8 rounded-xl shadow-lg mx-4 w-full sm:w-96">
                <h3 className="text-2xl font-semibold text-blue-700 mb-4">No Platform Fee</h3>
                <p className="text-lg text-gray-600">We charge no additional platform fees. Only the necessary gas fee will be applied. We believe in total transparency.</p>
              </div>
            </div>
          </div>

          {/* Closing Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-blue-700 mb-6">
              Our Promise to You: Transparency & Simplicity
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              At Dbank, we’re committed to providing a seamless and secure experience, with clear, transparent pricing. Our goal is to make your financial journey as simple and straightforward as possible.
            </p>
          </div>

          {/* FAQ Section */}
          <div className="bg-blue-50 py-12 rounded-xl shadow-md mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-blue-700 text-center mb-6">
              Frequently Asked Questions (FAQs)
            </h2>
            <div className="max-w-2xl mx-auto">
              <div className="text-left text-lg text-blue-700 mb-6">
                <strong>What are network (gas) fees?</strong>
                <p className="text-gray-600">
                  Gas fees are the transaction fees required by the blockchain network to process your transaction. These fees depend on network congestion at the time of your transaction and vary from low to moderate.
                </p>
              </div>

              <div className="text-left text-lg text-blue-700 mb-6">
                <strong>Are there any hidden fees?</strong>
                <p className="text-gray-600">
                  No, Dbank charges no hidden fees. We only pass along the network fees, which are completely transparent and fluctuate depending on the blockchain network’s conditions.
                </p>
              </div>

              <div className="text-left text-lg text-blue-700 mb-6">
                <strong>How can I check the network fees?</strong>
                <p className="text-gray-600">
                  You can always check the estimated network fees before confirming a transaction. Fees are displayed transparently and updated in real-time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
