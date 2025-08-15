import React from 'react';
import Layout from './Layout';
import { Briefcase, Users, CreditCard, Globe, Activity, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UseCases() {
  const useCases = [
    {
      icon: <CreditCard className="w-8 h-8 text-sky-600" />,
      title: 'Personal Finance Management',
      description:
        'Safely lock your funds with smart contracts and create intentional saving habits by setting withdrawal time locks.',
    },
    {
      icon: <Users className="w-8 h-8 text-sky-600" />,
      title: 'Instant Peer-to-Peer Payments',
      description:
        'Transfer funds instantly to friends, family, or clients without traditional banking delays or third-party interference.',
    },
    {
      icon: <Shield className="w-8 h-8 text-sky-600" />,
      title: 'Transparent Business Operations',
      description:
        'Businesses can use Dbank for clear and immutable records of all financial transactions with partners and customers.',
    },
    {
      icon: <Briefcase className="w-8 h-8 text-sky-600" />,
      title: 'Small Business Payments',
      description:
        'Pay vendors, freelancers, or service providers in a secure and verifiable way with smart contract-based disbursement.',
    },
    {
      icon: <Globe className="w-8 h-8 text-sky-600" />,
      title: 'Borderless Transactions',
      description:
        'Enable global payments with no geographic restrictions—Dbank works anywhere blockchain is accessible.',
    },
    {
      icon: <Activity className="w-8 h-8 text-sky-600" />,
      title: 'Financial Automation',
      description:
        'Set rules for recurring payments, time delays, or investment triggers using programmable logic in smart contracts.',
    },
  ];

  return (
    <Layout>
      <section className="bg-white text-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-6 mt-14">
          {/* Title */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-sky-700">
              Real-World Use Cases of Dbank
            </h1>
            <p className="text-lg mt-4 text-gray-500 max-w-2xl mx-auto">
              Dbank isn’t just a crypto project. It’s a decentralized banking solution built for real-life scenarios—backed by blockchain transparency and trust.
            </p>
          </div>

          {/* Use Cases Grid */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition duration-300 p-6 text-center"
              >
                <div className="mb-4 flex justify-center">{item.icon}</div>
                <h2 className="text-xl font-semibold text-sky-700">{item.title}</h2>
                <p className="text-gray-600 mt-2">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Extra Section: How Dbank Helps Individuals & Businesses */}
          <div className="mt-24 text-center">
            <h2 className="text-3xl font-bold text-sky-700 mb-6">
              Empowering Individuals & Businesses
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Whether you're managing your personal savings or operating a company, Dbank enables you to handle funds with confidence and clarity.
              With trustless smart contracts, transparent logs, and fast transfers—Dbank simplifies modern finance.
            </p>
          </div>

          {/* Call To Action */}
          <div className="mt-16 text-center">
            <Link
              to="/deposit"
              className="inline-block bg-sky-600 hover:bg-sky-700 transition text-white font-semibold py-3 px-8 rounded-full text-lg shadow-md"
            >
              Get Started with Dbank
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
