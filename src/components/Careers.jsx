import React from 'react';
import Layout from './Layout';
import { Link } from 'react-router-dom';

export default function Careers() {
    return (
        <Layout>
            <div className="min-h-screen bg-white py-16 px-6 md:px-20">
                <div className="max-w-7xl mx-auto text-gray-800">
                    <h1 className="text-5xl font-extrabold tracking-tight mb-6 text-center text-blue-600">
                        Join the Future of Decentralized Banking
                    </h1>

                    {/* Introduction Section */}
                    <section className="mb-16 text-center">
                        <p className="text-xl mb-6 text-gray-600">
                            Dbank is a decentralized banking application that redefines personal finance management using blockchain technology. The platform provides users with secure and transparent solutions for depositing funds, peer-to-peer transfers, and time-locked withdrawals. Built on Ethereum, with a React-based frontend, Dbank offers a user-friendly interface to make decentralized banking accessible to everyone. The mission of Dbank is to enable financial autonomy by eliminating intermediaries and ensuring transparency through blockchain.
                        </p>
                    </section>

                    <p className="text-xl mb-10 text-center text-gray-600">
                        At Dbank, we’re redefining the future of finance with cutting-edge technology and a commitment to empowering users worldwide. We're looking for passionate, driven individuals to help us build the next generation of secure, transparent, and borderless financial services.
                    </p>

                    {/* Vision Section */}
                    <section className="mb-16">
                        <h2 className="text-4xl font-semibold text-gray-800 mb-6">Our Vision</h2>
                        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
                            <p className="text-lg text-gray-600 mb-4 md:w-1/2">
                                We envision a world where financial services are decentralized, secure, and accessible to everyone. Our platform bridges traditional and crypto assets, creating an ecosystem where individuals can manage their wealth with ease and full control.
                            </p>
                            <div className="bg-gray-100 rounded-lg p-8 shadow-lg text-gray-800 md:w-1/2 animate__animated animate__fadeInRight">
                                <p className="text-lg">
                                    With blockchain technology, Dbank empowers users to make transactions that are fast, secure, and transparent. We are transforming the way people think about banking, and we want you to help us shape the future.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Why Work With Us Section */}
                    <section className="mb-16">
                        <h2 className="text-4xl font-semibold text-gray-800 mb-6">Why Work With Us?</h2>
                        <p className="text-lg text-gray-600 mb-6">
                            At Dbank, we are more than just a company; we are a movement. Our team is driven by a passion for technology and a desire to innovate the financial space. Here's why you should consider joining us:
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                            <div className="p-6 bg-white rounded-lg shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                                <h3 className="text-2xl font-semibold mb-4 text-gray-800">Impactful Work</h3>
                                <p className="text-lg text-gray-700">
                                    Play an essential role in building a platform that will impact millions by changing the way people interact with their finances.
                                </p>
                            </div>
                            <div className="p-6 bg-white rounded-lg shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                                <h3 className="text-2xl font-semibold mb-4 text-gray-800">Innovative Environment</h3>
                                <p className="text-lg text-gray-700">
                                    Work with the latest blockchain technologies and decentralized finance solutions to push the boundaries of what's possible.
                                </p>
                            </div>
                            <div className="p-6 bg-white rounded-lg shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-lg">
                                <h3 className="text-2xl font-semibold mb-4 text-gray-800">Growth Opportunities</h3>
                                <p className="text-lg text-gray-700">
                                    As we expand, you'll have the chance to grow your career and shape your future in the fast-paced world of decentralized finance.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* The Dbank Platform Section */}
                    <section className="mb-16">
                        <h2 className="text-4xl font-semibold text-gray-800 mb-6">The Dbank Platform</h2>
                        <p className="text-lg text-gray-600 mb-6">
                            Our platform gives users full control over their financial assets in a secure and transparent environment. From deposits to transfers, our system ensures that every action is safe, fast, and seamless.
                        </p>
                        <div className="bg-gray-100 p-8 rounded-lg shadow-lg">
                            <ul className="space-y-4">
                                <li className="text-lg text-gray-700">
                                    <strong className="text-blue-600">Secure Deposits:</strong> With top-grade encryption and real-time verification, your assets are always safe.
                                </li>
                                <li className="text-lg text-gray-700">
                                    <strong className="text-blue-600">Instant Transfers:</strong> Send funds to other users instantly with minimal transaction fees and real-time tracking.
                                </li>
                                <li className="text-lg text-gray-700">
                                    <strong className="text-blue-600">Flexible Withdrawals:</strong> Withdraw your funds whenever you need, with full control and no hidden fees.
                                </li>
                                <li className="text-lg text-gray-700">
                                    <strong className="text-blue-600">Blockchain Security:</strong> Built on the Ethereum blockchain for unmatched security and transparency.
                                </li>
                            </ul>
                        </div>
                    </section>

                    {/* Technology & Security Section */}
                    <section>
                        <h2 className="text-4xl font-semibold text-gray-800 mb-6">Technology & Security</h2>
                        <p className="text-lg text-gray-600 mb-6">
                            Security is at the heart of our platform. We utilize end-to-end encryption, multi-factor authentication, and rigorous smart contract testing to ensure that your digital assets are always safe.
                        </p>
                        <div className="bg-gray-100 p-8 rounded-lg shadow-lg">
                            <ul className="space-y-4">
                                <li className="text-lg text-gray-700">
                                    <strong className="text-blue-600">Blockchain:</strong> Ethereum smart contracts written in Solidity handle core financial operations like deposits, withdrawals, and transfers.
                                </li>
                                <li className="text-lg text-gray-700">
                                    <strong className="text-blue-600">Blockchain Built:</strong> Every transaction is secured by Ethereum’s blockchain, ensuring transparency and immutability.
                                </li>
                                <li className="text-lg text-gray-700">
                                    <strong className="text-blue-600">Integration:</strong> The ethers.js library connects the frontend to Ethereum for seamless wallet interactions.
                                </li>
                                <li className="text-lg text-gray-700">
                                    <strong className="text-blue-600">Multi-Factor Authentication:</strong> Protect your account with an extra layer of security for peace of mind.
                                </li>
                                <li className="text-lg text-gray-700">
                                    <strong className="text-blue-600">Smart Contract Audits:</strong> Our contracts undergo regular security audits to minimize vulnerabilities.
                                </li>
                            </ul>
                        </div>
                    </section>

                    {/* Call to Action */}
                    <section className="mt-16 text-center">
                        <h2 className="text-4xl font-semibold text-gray-800 mb-6">Join Us in Building the Future</h2>
                        <p className="text-lg text-gray-600 mb-8">
                            If you're excited about the future of decentralized finance and want to be part of an innovative, fast-growing company, Dbank is the place for you. Let's build the future of banking together.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-blue-500 transition duration-300 transform hover:scale-105"
                        >
                            Get in Touch
                        </Link>
                    </section>
                </div>
            </div>
        </Layout>
    );
}
