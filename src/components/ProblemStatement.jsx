import React from 'react';
import Layout from './Layout';
import problemSolve from '../assets/transpare.png';
import { Link } from 'react-router-dom';

export default function ProblemStatement() {
  return (
    <Layout>
      <section className="bg-white text-gray-800 py-16">
        <div className="container mx-auto px-6">

          {/* Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-semibold text-blue-600 sm:text-5xl">Problem Statement</h1>
            <p className="mt-4 text-lg text-gray-600 sm:text-xl max-w-3xl mx-auto">
              Traditional banking systems and decentralized finance tools have their limitations. Our goal is to address these inefficiencies and empower users with a simpler, more transparent solution.
            </p>
          </div>

          {/* Problem Details */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-blue-600 mb-4 sm:text-3xl text-center sm:text-start">Key Issues</h2>
              <ul className="space-y-4 text-lg text-gray-700">
                <li className="flex items-start flex-col sm:flex-row">
                  <span className="text-blue-600 font-semibold mr-4">High Fees:</span>
                  Traditional banks and intermediaries increase transaction costs, making financial services expensive for everyday users.
                </li>
                <li className="flex items-start flex-col sm:flex-row">
                  <span className="text-blue-600 font-semibold mr-4">Accessibility:</span>
                  Banking services are not universally available, leaving many individuals without reliable access to basic financial tools.
                </li>
                <li className="flex items-start flex-col sm:flex-row">
                  <span className="text-blue-600 font-semibold mr-4">Lack of Transparency:</span>
                  Users often have little control or insight into the flow of their funds, which can lead to confusion and a lack of trust.
                </li>
                <li className="flex items-start flex-col sm:flex-row">
                  <span className="text-blue-600 font-semibold mr-4">Complexity of Decentralized Tools:</span>
                  Blockchain-based solutions are often too complex for everyday users, deterring adoption and broad usage.
                </li>
              </ul>
            </div>

            {/* Impact of the Problem */}
            <div className="mt-12 bg-blue-50 p-8 rounded-xl shadow-md">
              <h2 className="text-3xl font-semibold text-center text-blue-600 mb-6 sm:text-4xl">Impact of the Problem</h2>
              <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto">
                These issues result in a fragmented financial system that limits accessibility and reduces trust in financial services. 
                Millions of people are unable to fully engage in the global economy due to the inefficiencies and complexity of the current system.
              </p>
              <div className="mt-8 text-center">
                <img 
                  src={problemSolve}
                  alt="Impact of the Problem" 
                  className="mx-auto w-full h-auto max-w-3xl rounded-lg"
                />
              </div>
            </div>

            {/* Solution Overview */}
            <div className="mt-12 bg-white p-8 rounded-xl shadow-md border-t-4 border-blue-600">
              <h2 className="text-3xl font-semibold text-center text-blue-600 mb-6 sm:text-4xl">Our Solution</h2>
              <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto">
                Dbank aims to simplify decentralized finance with a user-friendly platform that eliminates the inefficiencies of traditional banking systems and complex blockchain solutions. We provide lower transaction fees, universal accessibility, transparency, and a seamless experience for all users.
              </p>
            </div>

            {/* Why Choose Us Section */}
            <div className="mt-16 bg-blue-50 p-12 rounded-xl shadow-md">
              <h2 className="text-3xl font-semibold text-center text-blue-600 mb-6 sm:text-4xl">Why Choose Us</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-blue-600 mb-4">Lower Fees</h3>
                  <p className="text-lg text-gray-700">
                    We eliminate middlemen, ensuring that fees are as low as possible, giving users more control over their money.
                  </p>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-blue-600 mb-4">Accessibility for All</h3>
                  <p className="text-lg text-gray-700">
                    Dbank is available to anyone with internet access, ensuring that financial services are available worldwide.
                  </p>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-blue-600 mb-4">Transparency</h3>
                  <p className="text-lg text-gray-700">
                    Blockchain technology ensures complete transparency, giving users visibility and control over their financial activities.
                  </p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-16 text-center">
              <h2 className="text-3xl font-semibold text-blue-600 mb-6 sm:text-4xl">Join Us in Revolutionizing Finance</h2>
              <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
                Be part of the solution. Start using Dbank today and experience financial freedom with a secure, transparent, and user-friendly platform.
              </p>
              <Link 
                to="/deposit" 
                className="inline-block bg-blue-600 text-white text-lg font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition duration-300"
              >
                Get Started Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
