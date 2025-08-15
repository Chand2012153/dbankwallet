import React, { useState } from 'react';
import Layout from './Layout';
import { FaTelegramPlane, FaTwitter } from 'react-icons/fa';
import spotify from '../assets/spotify.png'
import grubhub from '../assets/grubhub.png'
import groupon from '../assets/Groupon-Logo.png'

export default function Contact() {
    const [activeFAQ, setActiveFAQ] = useState(null);

    const toggleFAQ = (index) => {
        if (activeFAQ === index) {
            setActiveFAQ(null);
        } else {
            setActiveFAQ(index);
        }
    };

    return (
        <Layout>
            <section className="bg-white text-gray-900 py-20">
                <div className="max-w-6xl mx-auto px-6">
                    {/* Page Header */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl sm:text-5xl font-bold text-sky-700">
                            Contact Us
                        </h1>
                        <p className="text-lg mt-4 text-gray-600 max-w-2xl mx-auto">
                            Have questions or need support? We're here to help. Get in touch with our team.
                        </p>
                    </div>

                    {/* Contact Information */}
                    <div className="grid sm:grid-cols-2 gap-12 mb-24">
                        <div className="bg-white border border-gray-200 rounded-xl shadow-md p-8">
                            <h2 className="text-2xl font-semibold text-sky-700 mb-6">
                                Our Contact
                            </h2>
                            <p className="text-gray-600 mb-4">
                                We are available through email for any inquiries.
                            </p>
                            <p className="text-gray-600 mt-4">
                                <strong>Email:</strong> <a href="mailto:shaann950@gmail.com" className="text-sky-600">shaann950@gmail.com</a>
                            </p>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-xl shadow-md p-8">
                            <h2 className="text-2xl font-semibold text-sky-700 mb-6">
                                Social Media
                            </h2>
                            <p className="text-gray-600 mb-4">
                                Follow us on social media for the latest updates, news, and community discussions.
                            </p>
                            <div className="flex gap-6">
                                <a href="https://t.me/Dbank_Insiders" target="_blank" className="text-sky-600 hover:text-sky-700">
                                    <FaTelegramPlane className="text-2xl" /> Telegram
                                </a>
                                <a href="https://twitter.com/official_dbank" target="_blank" className="text-sky-600 hover:text-sky-700">
                                    <FaTwitter className="text-2xl" /> X
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* FAQ Section */}
                    <div className="bg-blue-50 rounded-xl p-12 mb-24">
                        <h2 className="text-3xl font-semibold text-sky-700 text-center mb-6">
                            Frequently Asked Questions
                        </h2>
                        <div className="space-y-6">
                            {[
                                {
                                    question: "What is Dbank?",
                                    answer:
                                        "Dbank is a decentralized bank that allows users to manage their finances using blockchain technology. It eliminates intermediaries and provides a secure, transparent, and user-friendly platform.",
                                },
                                {
                                    question: "How does Dbank ensure security?",
                                    answer:
                                        "Dbank uses cutting-edge encryption and blockchain technology to ensure that all user data and transactions are fully secure and transparent. Users have full control over their funds.",
                                },
                                {
                                    question: "How can I contact support?",
                                    answer:
                                        "You can contact us via email at shaann950@gmail.com. Our team will respond as quickly as possible to assist you with your concerns.",
                                },
                            ].map((faq, index) => (
                                <div
                                    key={index}
                                    className="bg-white border border-gray-200 rounded-xl shadow-md"
                                >
                                    <div
                                        className="p-6 cursor-pointer"
                                        onClick={() => toggleFAQ(index)}
                                    >
                                        <h3 className="text-xl font-semibold text-sky-700 mb-4">
                                            {faq.question}
                                        </h3>
                                        {activeFAQ === index && (
                                            <p className="text-gray-600">{faq.answer}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Additional Information Section */}
                    <div className="mt-24 text-center">
                        <h2 className="text-3xl font-bold text-sky-700 mb-6">
                            We're Here to Help
                        </h2>
                        <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">
                            If you have any inquiries or need further assistance, feel free to contact us via email, and our support team will get back to you as soon as possible.
                        </p>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                            We appreciate your feedback and are always looking for ways to improve our services to better serve you.
                        </p>
                    </div>

                    {/* Trusted Partners Section */}
                    <div className="mt-24 text-center bg-gray-100 p-16 rounded-xl">
                        <h2 className="text-3xl font-bold text-sky-700 mb-6">
                            Trusted by Leading Companies
                        </h2>
                        <p className="text-lg text-gray-600 mb-6 max-w-3xl mx-auto">
                            Dbank partners with some of the most trusted names in the finance and tech industries. We prioritize security, transparency, and customer satisfaction.
                        </p>
                        <div className="flex justify-center gap-8">
                            <img src={spotify} alt="spotify" className="w-16 sm:w-32" />
                            <img src={grubhub} alt="Grubhub Partner" className="w-16 sm:w-32" />
                            <img src={groupon} alt="Groupon Partner" className="w-16 sm:w-32" />
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
