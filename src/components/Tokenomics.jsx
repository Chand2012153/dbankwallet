import React from 'react';
import Layout from './Layout';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Link } from 'react-router-dom';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Tokenomics() {


  return (
    <Layout>
      <section className="bg-white text-gray-900 py-20">
        <div className="max-w-6xl mx-auto px-6">
          {/* Page Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-sky-700">
              Tokenomics Overview
            </h1>
            <p className="text-lg mt-4 text-gray-600 max-w-2xl mx-auto">
              The $DBNK token powers the Dbank ecosystem, combining decentralization with sustainable economics to support marketing, development, and long-term growth.
            </p>
          </div>

          {/* Token Info */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 text-center mb-20">
            <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
              <h2 className="text-sky-700 text-lg font-semibold mb-1">Project Name</h2>
              <p className="text-gray-600">Decentralised Banking</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
              <h2 className="text-sky-700 text-lg font-semibold mb-1">Token Name</h2>
              <p className="text-gray-600">$DBNK</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
              <h2 className="text-sky-700 text-lg font-semibold mb-1">Total Supply</h2>
              <p className="text-gray-600">10,000,000</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
              <h2 className="text-sky-700 text-lg font-semibold mb-1">Decimals</h2>
              <p className="text-gray-600">18</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
              <h2 className="text-sky-700 text-lg font-semibold mb-1">Tax for Marketing</h2>
              <p className="text-gray-600">2%</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
              <h2 className="text-sky-700 text-lg font-semibold mb-1">Tax for Development</h2>
              <p className="text-gray-600">2%</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6">
              <h2 className="text-sky-700 text-lg font-semibold mb-1">Team Allocation</h2>
              <p className="text-gray-600">1%</p>
            </div>
          </div>


          {/* Trust-Building Section */}
          <div className="mt-24 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-sky-700 mb-4">
              Built on Trust & Transparency
            </h2>
            <p className="text-gray-600 text-lg">
              Every transaction and token movement is recorded on-chain, verifiable by anyone. Our community-first approach, fair launch principles, and tax transparency set the foundation for long-term success.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <Link
              to="/whitepaper"
              className="inline-block bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 px-8 rounded-full text-lg shadow-md transition"
            >
              Read Whitepaper
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}