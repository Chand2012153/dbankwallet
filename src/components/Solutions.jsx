import React from 'react';
import Layout from './Layout';
import solutionImage from '../assets/problem.jpg';
import secureImage from '../assets/fund.jpg';
import p2pImage from '../assets/p2p.jpeg';
import lockImage from '../assets/lock.png';
import accessImage from '../assets/acces.avif';
import transpareImage from '../assets/transpare.png';
import { Link } from 'react-router-dom';

export default function Solutions() {
  return (
    <Layout>
      <section className="bg-white text-gray-800 py-16">
        <div className="container mx-auto px-6 mt-14">

          {/* Title Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-semibold text-blue-600 sm:text-5xl">Our Solutions</h1>
            <p className="mt-4 text-lg text-gray-600 sm:text-xl max-w-3xl mx-auto">
              Dbank solves the inefficiencies of traditional finance systems and decentralized tools by offering a simplified and user-friendly platform.
            </p>
          </div>

          {/* Solution Details */}
          <div className="space-y-12">
            {/* Secure Fund Management */}
            <div className="flex flex-col sm:flex-row bg-blue-50 p-8 rounded-xl shadow-md">
              <div className="flex-1">
                <h2 className="text-3xl font-semibold text-blue-600 mb-4">Secure Fund Management</h2>
                <p className="text-lg text-gray-700">
                  At Dbank, we leverage blockchain technology to ensure that your funds are managed securely and transparently. Funds are handled via smart contracts, which guarantee that transactions are trustless, reducing the risk of fraud or error. This eliminates the need for intermediaries and gives users more control over their financial transactions.
                </p>
              </div>
              <div className="mt-6 sm:mt-0 sm:ml-8 flex-1">
                <img 
                  src={secureImage} 
                  alt="Secure Fund Management" 
                  className="w-full h-auto rounded-lg shadow-lg" 
                />
              </div>
            </div>

            {/* Peer-to-Peer Transfers */}
            <div className="flex flex-col sm:flex-row-reverse bg-white p-8 rounded-xl shadow-md border-t-4 border-blue-600">
              <div className="flex-1">
                <h2 className="text-3xl font-semibold text-blue-600 mb-4">Peer-to-Peer Transfers</h2>
                <p className="text-lg text-gray-700">
                  Our peer-to-peer transfer system allows users to send and receive funds directly between accounts without the involvement of third-party intermediaries. This reduces transfer fees and processing times, providing a more cost-effective and efficient way to manage money. 
                </p>
              </div>
              <div className="mt-6 sm:mt-0 sm:mr-8 flex-1">
                <img 
                  src={p2pImage} 
                  alt="Peer-to-Peer Transfers" 
                  className="w-full h-auto rounded-lg shadow-lg" 
                />
              </div>
            </div>

            {/* Time-Locked Withdrawals */}
            <div className="flex flex-col sm:flex-row bg-blue-50 p-8 rounded-xl shadow-md">
              <div className="flex-1">
                <h2 className="text-3xl font-semibold text-blue-600 mb-4">Time-Locked Withdrawals</h2>
                <p className="text-lg text-gray-700">
                  Dbank offers time-locked withdrawals, a unique feature that allows users to secure funds for a set duration. This feature is perfect for people who want to instill disciplined financial habits by locking away funds for specific goals or durations, helping with long-term savings or investment strategies.
                </p>
              </div>
              <div className="mt-6 sm:mt-0 sm:ml-8 flex-1">
                <img 
                  src={lockImage} 
                  alt="Time-Locked Withdrawals" 
                  className="w-full h-[300px] rounded-lg shadow-lg" 
                />
              </div>
            </div>

            {/* Accessibility */}
            <div className="flex flex-col sm:flex-row-reverse bg-white p-8 rounded-xl shadow-md border-t-4 border-blue-600">
              <div className="flex-1">
                <h2 className="text-3xl font-semibold text-blue-600 mb-4">Accessibility</h2>
                <p className="text-lg text-gray-700">
                  One of our core principles is accessibility. Dbank simplifies blockchain interactions by offering an intuitive interface that requires no prior blockchain knowledge. Anyone with an internet connection can easily access the platform and take advantage of all the features, regardless of their technical expertise.
                </p>
              </div>
              <div className="mt-6 sm:mt-0 sm:mr-8 flex-1">
                <img 
                  src={accessImage} 
                  alt="Accessibility" 
                  className="w-full h-[400px] rounded-lg shadow-lg" 
                />
              </div>
            </div>

            {/* Transparency */}
            <div className="flex flex-col sm:flex-row bg-blue-50 p-8 rounded-xl shadow-md">
              <div className="flex-1">
                <h2 className="text-3xl font-semibold text-blue-600 mb-4">Transparency</h2>
                <p className="text-lg text-gray-700">
                  Transparency is at the heart of our solution. All transactions on Dbank are recorded immutably on the Ethereum blockchain, allowing users to verify and trace their transactions in real-time. This builds trust and provides complete visibility into the flow of funds, ensuring a high level of confidence in the platform.
                </p>
              </div>
              <div className="mt-6 sm:mt-0 sm:ml-8 flex-1">
                <img 
                  src={transpareImage} 
                  alt="Transparency" 
                  className="w-full h-auto rounded-lg shadow-lg" 
                />
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <h2 className="text-3xl font-semibold text-blue-600 mb-6 sm:text-4xl">Experience the Future of Finance with Dbank</h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Dbank offers a revolutionary platform that simplifies the complexity of decentralized finance. Join us today to experience secure, efficient, and transparent financial services.
            </p>
            <Link 
              to="/deposit" 
              className="inline-block bg-blue-600 text-white text-lg font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              Get Started Now
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
