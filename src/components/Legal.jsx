import React from 'react';
import Layout from './Layout';
import { FaLock, FaFileAlt, FaClipboardCheck } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Legal() {
  return (
    <>
      <Layout>
        <section className="bg-white w-full mx-auto px-6 py-12">
          {/* Page Header */}
          <div className="text-center text-black mb-16 mt-12">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-blue-700">
              Legal Information & Policies
            </h1>
            <p className="text-lg sm:text-xl mt-4 max-w-3xl mx-auto text-gray-600">
              Read through our legal documents and policies to understand your rights and how we protect your information.
            </p>
          </div>

          {/* Terms & Conditions Section */}
          <div className="bg-white shadow-lg rounded-xl p-8 mb-12 border border-gray-100">
            <h2 className="text-3xl sm:text-4xl font-semibold text-blue-700 mb-6">Terms & Conditions</h2>
            <p className="text-lg sm:text-xl text-gray-700 mb-4">
              Our Terms & Conditions outline the rules and guidelines for using our platform. By using our services, you agree to comply with these terms.
            </p>
            
          </div>

          {/* Privacy Policy Section */}
          <div className="bg-white shadow-lg rounded-xl p-8 mb-12 border border-gray-100">
            <h2 className="text-3xl sm:text-4xl font-semibold text-blue-700 mb-6">Privacy Policy</h2>
            <p className="text-lg sm:text-xl text-gray-700 mb-4">
              Your privacy is very important to us. We take all necessary steps to ensure your personal information is safe and secure.
            </p>
            <p className="text-lg text-gray-600">
              Read more about how we collect, use, and protect your data on our <a href='/privacy' className="text-blue-600 cursor-pointer hover:underline">Privacy Policy</a> page.
            </p>
          </div>

          {/* Cookie Policy Section */}
          <div className="bg-white shadow-lg rounded-xl p-8 mb-12 border border-gray-100">
            <h2 className="text-3xl sm:text-4xl font-semibold text-blue-700 mb-6">Cookie Policy</h2>
            <p className="text-lg sm:text-xl text-gray-700 mb-4">
              We use cookies to improve your experience on our site. By continuing to use our site, you consent to our use of cookies.
            </p>
            <p className="text-lg text-gray-600">
              Learn more about how we use cookies in our detailed <Link to={'/cookies'} className="text-blue-600 cursor-pointer hover:underline">Cookie Policy</Link>.
            </p>
          </div>

          {/* Legal Security & Data Protection */}
          <div className="bg-blue-50 shadow-lg rounded-xl p-8 mb-12 border border-gray-200">
            <h2 className="text-3xl sm:text-4xl font-semibold text-blue-700 mb-6">Security & Data Protection</h2>
            <div className="flex items-center space-x-6">
              <FaLock className="text-4xl text-blue-700" />
              <p className="text-lg text-gray-700">
                We use state-of-the-art security measures to protect your data, ensuring that your personal and transaction details are always secure.
              </p>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-blue-50 py-12 rounded-xl shadow-md mb-16 border border-gray-200">
            <h2 className="text-3xl sm:text-4xl font-semibold text-blue-700 text-center mb-6">
              Frequently Asked Questions (FAQs)
            </h2>
            <div className="max-w-2xl mx-auto">
              <div className="text-left text-lg text-blue-700 mb-6">
                <strong>What are Terms & Conditions?</strong>
                <p className="text-gray-600">
                  These are the rules and guidelines you must agree to in order to use our platform and services.
                </p>
              </div>

              <div className="text-left text-lg text-blue-700 mb-6">
                <strong>What is the Privacy Policy?</strong>
                <p className="text-gray-600">
                  Our Privacy Policy explains how we handle and protect your personal data and privacy when using our platform.
                </p>
              </div>

              <div className="text-left text-lg text-blue-700 mb-6">
                <strong>Why do you use Cookies?</strong>
                <p className="text-gray-600">
                  Cookies are used to enhance your browsing experience, track site performance, and provide personalized features.
                </p>
              </div>
            </div>
          </div>

          {/* Legal Footer */}
          <div className="text-center mt-12">
            <p className="text-lg text-gray-600">
              By using our services, you agree to abide by the Terms & Conditions and Privacy Policy outlined above.
            </p>
            <p className="text-lg text-gray-600 mt-4">
              For more information, please contact us or visit the full <Link to={'/privacy'} className="text-blue-600 cursor-pointer hover:underline">Privacy Policy</Link>.
            </p>
          </div>
        </section>
      </Layout>
    </>
  );
}
