import React from 'react';
import Layout from './Layout';
import { ShieldCheck, Eye, Lock, FileText, Globe, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Privacy() {
    return (
        <Layout>
            <section className="bg-white text-black py-16 px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Page Header */}
                    <div className="text-center mb-16 mt-12">
                        <motion.h1
                            className="text-4xl font-bold text-blue-700"
                            initial={{ opacity: 0, y: -30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            Privacy Policy
                        </motion.h1>
                        <motion.p
                            className="mt-4 text-gray-600 text-lg max-w-3xl mx-auto"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            We value your trust. Learn how Dbank safeguards your information and ensures complete transparency in data handling.
                        </motion.p>
                    </div>

                    {/* Sections */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-gray-700">
                        <motion.div
                            className="flex gap-4"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <ShieldCheck className="text-blue-600 w-10 h-10" />
                            <div>
                                <h2 className="text-xl font-semibold mb-2">Your Data is Protected</h2>
                                <p>We use end-to-end encryption to keep your data secure, whether it's stored or in transit. Your trust is our top priority.</p>
                            </div>
                        </motion.div>

                        <motion.div
                            className="flex gap-4"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <Eye className="text-blue-600 w-10 h-10" />
                            <div>
                                <h2 className="text-xl font-semibold mb-2">Transparent Practices</h2>
                                <p>We clearly explain how and why we collect data. No hidden terms. No surprises. You stay in control at all times.</p>
                            </div>
                        </motion.div>

                        <motion.div
                            className="flex gap-4"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            viewport={{ once: true }}
                        >
                            <Lock className="text-blue-600 w-10 h-10" />
                            <div>
                                <h2 className="text-xl font-semibold mb-2">Bank-Level Security</h2>
                                <p>Your data is secured using the same technologies used by major financial institutions. Regular audits ensure compliance and safety.</p>
                            </div>
                        </motion.div>

                        <motion.div
                            className="flex gap-4"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <FileText className="text-blue-600 w-10 h-10" />
                            <div>
                                <h2 className="text-xl font-semibold mb-2">Full Access & Control</h2>
                                <p>You can view, update, download, or delete your personal data anytime. We empower you with full data control rights.</p>
                            </div>
                        </motion.div>

                        <motion.div
                            className="flex gap-4"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.9 }}
                            viewport={{ once: true }}
                        >
                            <Globe className="text-blue-600 w-10 h-10" />
                            <div>
                                <h2 className="text-xl font-semibold mb-2">Global Compliance</h2>
                                <p>Our policies follow GDPR, CCPA, and other international privacy regulations. Your rights are respected across all regions.</p>
                            </div>
                        </motion.div>

                        <motion.div
                            className="flex gap-4"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            viewport={{ once: true }}
                        >
                            <UserCheck className="text-blue-600 w-10 h-10" />
                            <div>
                                <h2 className="text-xl font-semibold mb-2">Your Rights Matter</h2>
                                <p>We honor your rights to access, modify, or erase your data. You can reach out anytime to privacy@dbank.com for help.</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Footer Note */}
                    <div className="mt-16 text-center text-sm text-gray-500">
                        <p>Last Updated: April 7, 2025</p>
                        <p className="mt-2">
                            For any questions, contact us at{" "}
                            <a
                                href="mailto:shaann950@gmail.com"
                                className="text-blue-600 hover:underline"
                            >
                                privacy@dbank.com
                            </a>
                        </p>
                    </div>
                </div>
            </section>
        </Layout>
    );
}