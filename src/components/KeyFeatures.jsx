import React from 'react';
import Layout from './Layout';
import {
  ShieldCheck,
  Clock,
  RefreshCw,
  Send,
  FileText,
  Lock,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function KeyFeatures() {
  const features = [
    {
      icon: <ShieldCheck className="text-sky-600 w-12 h-12" />,
      title: 'Secure Deposits',
      description:
        'Your funds are protected by audited Ethereum smart contracts. Dbank ensures transparent and secure deposits using the power of decentralized finance.',
    },
    {
      icon: <Clock className="text-sky-600 w-12 h-12" />,
      title: 'Time-Locked Withdrawals',
      description:
        'Withdraw only when it matters. Time-locks promote healthy savings habits, allowing users to plan and access their funds responsibly.',
    },
    {
      icon: <Send className="text-sky-600 w-12 h-12" />,
      title: 'Peer-to-Peer Transfers',
      description:
        'Send funds globally in seconds with zero intermediaries. Our P2P transfer system is seamless, fast, and decentralized to its core.',
    },
    {
      icon: <FileText className="text-sky-600 w-12 h-12" />,
      title: 'Immutable Event Logs',
      description:
        'Every transaction is permanently recorded. Dbank’s immutable logs provide unmatched transparency and auditability.',
    },
    {
      icon: <Lock className="text-sky-600 w-12 h-12" />,
      title: 'Smart Contract Security',
      description:
        'Dbank’s contracts are fortified with reentrancy guards, secure patterns, and ongoing audits to protect every transaction.',
    },
    {
      icon: <RefreshCw className="text-sky-600 w-12 h-12" />,
      title: 'Real-Time Sync',
      description:
        'Track balances and transactions live. Our web3-enabled interface ensures up-to-the-second updates for all activities.',
    },
  ];

  return (
    <Layout>
      <section className="bg-gradient-to-b from-white via-slate-50 to-white text-gray-800 py-24">
        <div className="max-w-7xl mx-auto px-6 mt-14">

          <div className="text-center mb-24">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-sky-700 tracking-tight leading-tight">
              Unlock Premium Decentralized Banking
            </h1>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              Explore elite-grade financial tools powered by Ethereum. Dbank delivers modern decentralized services with unmatched security and precision.
            </p>
          </div>

          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`flex flex-col md:flex-row items-center justify-between gap-10 py-16 px-6 md:px-14 rounded-3xl mb-20 shadow-xl ${
                idx % 2 === 0 ? 'bg-white/80 backdrop-blur-lg border' : 'bg-gradient-to-r from-sky-50 via-white to-sky-100'
              } border-gray-100 hover:scale-[1.015] transition-all duration-300`}
            >
              <div className="flex-shrink-0 bg-sky-100 p-6 rounded-full shadow-md">
                {feature.icon}
              </div>
              <div className="text-center md:text-left max-w-3xl">
                <h2 className="text-3xl font-bold text-sky-700 mb-4">
                  {feature.title}
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}

          <div className="my-28 border-t border-gray-200"></div>

          <div className="text-center max-w-4xl mx-auto mb-24">
            <h2 className="text-4xl font-extrabold text-sky-700 mb-4">
              Why Choose Dbank?
            </h2>
            <p className="text-gray-700 text-lg">
              Dbank isn't just a tool — it's a revolution in how you interact with your finances. With built-in security protocols, instant global access, and cutting-edge decentralized technologies, you're always in control.
            </p>
          </div>

          <div className="text-center">
            <Link
              to="/deposit"
              className="inline-block bg-gradient-to-r from-sky-500 to-blue-600 hover:from-blue-600 hover:to-sky-500 transition-all text-white font-bold py-4 px-10 rounded-full text-xl shadow-lg hover:shadow-xl"
            >
              Join the Revolution
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}