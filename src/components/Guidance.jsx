import React from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import secureImg from '../assets/fund.jpg';
import transferImg from '../assets/transfer.jpeg';
import withdrawImg from '../assets/withdraw2.avif';

const contentMap = {
  "secure-deposits": {
    title: "Secure Deposits",
    subTitle: "Your money is safe with bank-level security",
    image: secureImg,
    description: `
      Our Secure Deposits feature uses smart contracts and AES-256 encryption to protect your digital assets. Every transaction is transparent, auditable, and permanently stored on the blockchain.
    `,
    howItWorks: [
      "Navigate to the deposit page.",
      "Choose your cryptocurrency (e.g., ETH, BTC, USDT).",
      "Enter the amount and confirm your wallet.",
      "Your funds will be securely stored and logged instantly."
    ],
    benefits: [
      "Real-time tracking & audit logs",
      "Military-grade encryption",
      "No hidden charges or delays",
      "Perfect for individuals & enterprises"
    ]
  },
  "instant-transfers": {
    title: "Instant Transfers",
    subTitle: "Send crypto globally in seconds",
    image: transferImg,
    description: `
      Transfer funds across borders instantly. With our high-speed infrastructure, your crypto reaches the recipient almost immediately with lower gas fees.
    `,
    howItWorks: [
      "Open the Transfer section.",
      "Enter the recipient’s wallet address.",
      "Select the amount to send and confirm.",
      "Get real-time delivery confirmation."
    ],
    benefits: [
      "Near-zero gas fees",
      "Live transaction tracking",
      "Available 24/7, globally",
      "User-friendly for all levels"
    ]
  },
  "flexible-withdrawals": {
    title: "Flexible Withdrawals",
    subTitle: "Your funds, your control — anytime",
    image: withdrawImg,
    description: `
      Withdraw your crypto with zero restrictions. Access your funds anytime without middlemen or delays. Designed for speed, simplicity, and control.
    `,
    howItWorks: [
      "Visit the Withdrawal section.",
      "Enter the amount to withdraw.",
      "Confirm your wallet address.",
      "Funds are sent instantly to your wallet."
    ],
    benefits: [
      "Withdraw anytime — no holds",
      "Zero fees, no surprises",
      "Instant processing",
      "Designed for pros & everyday users"
    ]
  }
};

const Guidance = () => {
  const { section } = useParams();
  const content = contentMap[section];
  

  if (!content) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center text-center text-red-600 font-bold text-2xl">
          Section not found.
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-[#f9fbff] py-16 px-6 md:px-20">
        {/* Header Section */}
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <img
            src={content.image}
            alt={content.title}
            className="w-full md:w-1/2 rounded-2xl"
          />
          <div className="w-full md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-4">{content.title}</h1>
            <h2 className="text-xl text-blue-700 font-medium mb-6">{content.subTitle}</h2>
            <p className="text-gray-700 text-lg leading-relaxed">{content.description}</p>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="max-w-6xl mx-auto mt-20">
          <h3 className="text-2xl font-semibold text-blue-900 mb-6">Why Use This Feature?</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-800">
            {content.benefits.map((benefit, idx) => (
              <li
                key={idx}
                className="bg-white shadow-md rounded-xl p-4 border-l-4 border-blue-600"
              >
                ✅ {benefit}
              </li>
            ))}
          </ul>
        </div>

        {/* How It Works */}
        <div className="max-w-6xl mx-auto mt-20">
          <h3 className="text-2xl font-semibold text-blue-900 mb-6">How It Works</h3>
          <ol className="list-decimal list-inside space-y-3 text-gray-800 text-lg">
            {content.howItWorks.map((step, idx) => (
              <li key={idx} className="bg-white p-3 rounded-xl shadow-sm">
                {step}
              </li>
            ))}
          </ol>
        </div>

        {/* Call to Action */}
        <div className="max-w-6xl mx-auto mt-24 bg-blue-900 text-white rounded-2xl p-10 text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-lg mb-6">
            Access the <strong>{content.title}</strong> feature directly from your Section. Experience the future of crypto finance with full control, speed, and security.
          </p>
          {/* <button className="bg-white text-blue-900 font-semibold px-6 py-3 rounded-full hover:bg-blue-100 transition duration-300">
            Go to Dashboard
          </button> */}
        </div>
      </div>
    </Layout>
  );
};

export default Guidance;
