import React from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import icon from "../assets/metamask.svg";
import About from "./About";
import securePayment from '../assets/fund.jpg'
import transferPay from '../assets/transfer.jpeg'
import withdraw from '../assets/withdraw2.avif'


const FeatureSection = ({ title, description, image, reverse }) => (
  <div className={`flex flex-col md:flex-row ${reverse ? 'md:flex-row-reverse' : ''} items-center gap-10 py-16`}> 
    <img src={image} alt={title} className="w-full md:w-1/2 rounded-xl" />
    <div className="w-full md:w-1/2 text-black">
      <h2 className="text-3xl font-bold mb-4">{title}</h2>
      <p className="text-lg mb-4">{description}</p>
      <Link 
       to={`/guidance/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")}`}
        className="inline-block bg-white text-blue-900 font-semibold py-2 px-5 rounded-lg hover:bg-blue-200 transition duration-300"
      >
        Read More
      </Link>
    </div>
  </div>
);

const Hero = () => {
  return (
    <Layout>
      <div className=" h-screen bg-[#1c3d97] text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center ">
          <h1 className="text-4xl md:text-6xl font-bold mt-24">Welcome to <span className="text-yellow-300">Decentralized Bank</span></h1>
          <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto">
            The future of finance is here. Manage your cryptocurrencies and
            traditional assets in one secure, decentralized platform.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-blue-900 px-5 py-3 rounded-lg font-semibold hover:bg-blue-200 transition">
              <img src={icon} alt="MetaMask" className="w-6 h-5 inline-block mr-2" /> Connect with MetaMask
            </button>
            <a
              href="#learn-more"
              className="border border-white text-white hover:bg-white hover:text-blue-900 px-5 py-3 rounded-lg font-semibold transition"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

      <div className=" px-4 md:px-10 py-16 bg-white">
        <FeatureSection 
          title="Secure Deposits" 
          description="Easily deposit your crypto assets into our secure smart contracts, featuring top-grade encryption, real-time verification, and complete transparency to ensure your assets are always safe and accessible."
          image={securePayment} 
        />
        <FeatureSection 
          title="Instant Transfers" 
          description="Send funds to other users instantly with minimal transaction fees, real-time tracking, and full transaction history — making every transfer seamless, fast, and secure."
          image={transferPay}
          reverse
        />
        <FeatureSection 
          title="Flexible Withdrawals" 
          description="Withdraw anytime, anywhere with complete control over your digital assets. Enjoy instant processing, transparent operations, and zero hidden fees for total peace of mind."
          image={withdraw}
        />
      </div>
      <About />
    </Layout>
  );
};

export default Hero;
