import React from 'react';
import Layout from './Layout';
import { FaCookieBite, FaShieldAlt, FaTimesCircle, FaEnvelope } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Cookies() {
  return (
    <Layout>
      <div className="bg-white text-black px-6 py-16">
        {/* Header */}
        <motion.div
          className="text-center mb-16 mt-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-extrabold">Our Cookie Policy</h1>
          <p className="text-lg mt-4 text-gray-700 max-w-2xl mx-auto">
            Learn how Dbank uses cookies to enhance your experience and keep your data secure.
          </p>
        </motion.div>

        {/* Sections */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* What are Cookies */}
          <motion.div
            className="p-8 bg-blue-50 rounded-xl shadow-md"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <FaCookieBite className="text-4xl text-blue-600 mb-4" />
            <h2 className="text-2xl font-semibold mb-2">What Are Cookies?</h2>
            <p className="text-gray-700">
              Cookies are small text files stored on your device to help websites function and gather insights about usage. They do not store personal info like passwords.
            </p>
          </motion.div>

          {/* Why We Use Cookies */}
          <motion.div
            className="p-8 bg-blue-50 rounded-xl shadow-md"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <FaShieldAlt className="text-4xl text-green-600 mb-4" />
            <h2 className="text-2xl font-semibold mb-2">Why We Use Cookies</h2>
            <p className="text-gray-700">
              To improve site performance, enhance your experience, analyze traffic, and secure your account from threats or unauthorized access.
            </p>
          </motion.div>

          {/* Your Control */}
          <motion.div
            className="p-8 bg-blue-50 rounded-xl shadow-md"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <FaTimesCircle className="text-4xl text-red-500 mb-4" />
            <h2 className="text-2xl font-semibold mb-2">Your Choices</h2>
            <p className="text-gray-700">
              You can disable cookies in your browser settings. However, this may limit certain features of our platform that rely on cookies for optimal function.
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div
            className="p-8 bg-blue-50 rounded-xl shadow-md"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <FaEnvelope className="text-4xl text-indigo-600 mb-4" />
            <h2 className="text-2xl font-semibold mb-2">Contact Us</h2>
            <p className="text-gray-700">
              Have questions about our cookie policy? Reach out at{' '}
              <a
                href="mailto:shaann950@gmail.com"
                className="text-blue-600 underline"
              >
                privacy@dbank.com
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
