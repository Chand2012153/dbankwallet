import React from 'react';
import Layout from './Layout';
import { FileText, ShieldCheck, TrendingUp, Globe, Users } from 'lucide-react';

export default function Whitepaper() {
  return (
    <Layout>
      <section className="bg-white text-gray-900 py-20">
        <div className="max-w-5xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-sky-700">
              Dbank Whitepaper
            </h1>
            <p className="text-lg mt-4 text-gray-600 max-w-2xl mx-auto">
              Explore our vision, tokenomics, and technology behind the Dbank decentralized banking revolution.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-16">
            {/* Introduction */}
            <div>
              <h2 className="text-2xl font-semibold text-sky-700 mb-3 flex items-center gap-2">
                <FileText /> Introduction
              </h2>
              <p className="text-gray-700">
                Dbank is redefining digital finance by offering a secure, transparent, and fully decentralized banking experience. Built for users, powered by blockchain.
              </p>
            </div>

            {/* Mission & Vision */}
            <div>
              <h2 className="text-2xl font-semibold text-sky-700 mb-3 flex items-center gap-2">
                <Globe /> Mission & Vision
              </h2>
              <p className="text-gray-700">
                Our mission is to empower individuals and businesses globally by removing traditional financial intermediaries. We envision a world where banking is borderless, fair, and open to everyone.
              </p>
            </div>

            {/* Security & Transparency */}
            <div>
              <h2 className="text-2xl font-semibold text-sky-700 mb-3 flex items-center gap-2">
                <ShieldCheck /> Security & Transparency
              </h2>
              <p className="text-gray-700">
                Dbank ensures on-chain transparency for all token movements. Smart contracts are audited and built for maximum safety, giving users peace of mind and complete control.
              </p>
            </div>

            {/* Token Utility */}
            <div>
              <h2 className="text-2xl font-semibold text-sky-700 mb-3 flex items-center gap-2">
                <TrendingUp /> Token Utility
              </h2>
              <p className="text-gray-700">
                The $DBNK token fuels the Dbank ecosystem. It is used for staking, governance, transaction fees, and unlocking premium platform features.
              </p>
            </div>

            {/* Community & Governance */}
            <div>
              <h2 className="text-2xl font-semibold text-sky-700 mb-3 flex items-center gap-2">
                <Users /> Community & Governance
              </h2>
              <p className="text-gray-700">
                We prioritize community-driven governance. Token holders can vote on proposals, contribute to decision-making, and shape the future of Dbank.
              </p>
            </div>
          </div>

          {/* Download Section */}
          {/* <div className="mt-24 text-center">
            <a
              href="/assets/dbank_whitepaper.pdf"
              className="inline-block bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 px-8 rounded-full text-lg shadow-md transition"
              download
            >
              Download Full Whitepaper
            </a>
          </div> */}
        </div>
      </section>
    </Layout>
  );
}
