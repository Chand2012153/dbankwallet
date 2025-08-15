import payment from "../assets/fund.jpg";
import React from "react";
import { useNavigate } from "react-router-dom";

// Custom Card component with clean design and rounded corners
const Card = ({ children }) => (
  <div className="bg-white p-6 rounded-lg shadow-xl border border-gray-200 transition-all duration-300 hover:shadow-2xl hover:border-gray-300">
    {children}
  </div>
);

const CardContent = ({ children }) => <div className="p-6">{children}</div>;

export default function About() {
  const navigate = useNavigate();
  function todeposit() {
    navigate("/deposit");
  }

  return (
    <>
      {/* Hero Section */}
      <div className="relative isolate px-6 py-20 bg-gradient-to-br from-blue-900 to-indigo-800 text-white">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-5xl font-extrabold mb-6">Welcome to Dbank</h1>
          <p className="text-xl mb-8 opacity-80">
            A revolutionary decentralized banking platform that empowers you to securely manage your digital assets, transfer, and store them with ease.
          </p>
          <button
            onClick={todeposit}
            className="bg-pink-900 text-white px-6 py-3 rounded-full text-lg font-semibold hover:bg-pink-800 transition-colors transform hover:scale-105 duration-300"
          >
            Get Started Now
          </button>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-20 bg-white text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">How It Works</h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {["Sign Up", "Secure Your Assets", "Manage Digital Transactions"].map((step, index) => (
            <Card key={index}>
              <CardContent>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">{step}</h3>
                <p className="text-gray-600">Follow simple steps to start using our decentralized platform, where you’re always in control of your assets.</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Key Features Section */}
      <div className="py-20 bg-gray-50 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">Key Features</h2>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {["Instant Transfers", "Low Fees", "Blockchain Security", "Cross-platform Support", "Decentralized Control", "24/7 Support"].map((feature, index) => (
            <Card key={index}>
              <CardContent>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">{feature}</h3>
                <p className="text-gray-600">Enjoy seamless digital transactions with robust features designed for your security and convenience.</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Technology & Security Section */}
      <div className="py-20 bg-white text-center px-4 sm:px-2">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">Technology & Security</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Built on Blockchain</h3>
            <p className="text-lg text-gray-600">
              Our platform is built on the Ethereum blockchain, ensuring transparency and immutability for all transactions. 
              Smart contracts enable secure and automated financial management.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Top-notch Security</h3>
            <p className="text-lg text-gray-600">
              With end-to-end encryption and multi-factor authentication, your digital assets are safeguarded with the latest security measures available.
            </p>
          </div>
        </div>
      </div>

      {/* Payment Image Section */}
      <div className="py-20 bg-white text-black px-4 sm:px-2">
  <h2 className="text-3xl sm:text-5xl font-extrabold mb-8 leading-tight text-center">
    Secure Transactions at Your Fingertips
  </h2>
  <p className="text-xl mb-12 opacity-80 max-w-2xl mx-auto">
    Experience the future of secure payments with cutting-edge encryption and blockchain technology. Your transactions, safe and seamless.
  </p>
  <div className="relative max-w-4xl mx-auto hover:scale-105 transition-transform duration-300 ease-in-out">
    <img
      src={payment}
      alt="Online Payment Security"
      className="rounded-xl shadow-2xl w-full h-[400px] object-cover transform transition-all duration-300 hover:shadow-lg hover:opacity-80"
    />
  </div>
</div>


      {/* Call to Action Section */}
      <div className="py-20 bg-gradient-to-r from-blue-600 to-indigo-800 text-white text-center px-4 sm:px-2">
        <h2 className="text-4xl font-bold mb-4">Ready to Experience the Future of Banking?</h2>
        <p className="text-lg mb-8 opacity-80">
          Join the decentralized banking revolution today and take control of your digital assets.
        </p>
        <button
          onClick={todeposit}
          className="bg-white text-pink-900 px-6 py-3 rounded-full text-lg font-semibold hover:bg-pink-800 hover:text-white transition-colors duration-300"
        >
          Get Started Now
        </button>
      </div>
    </>
  );
}
