import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLinkedin,
  faFacebook,
  faInstagram,
  faUpwork,
} from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="container mx-auto px-6">
        {/* Logo and Platform Name */}
        <div className="flex items-center mb-10 justify-center">
          <p className="ml-3 text-2xl font-semibold">Decentralized Bank Dapp</p>
        </div>

        {/* Main Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mb-10">

          {/* New Section for Additional Links */}
          <div>
            <h5 className="text-lg font-semibold mb-2">Explore</h5>
            <ul className="space-y-2">
              <li>
                <Link to="/problem-statement" className="hover:text-blue-500 transition-colors">
                  Problem Statement
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="hover:text-blue-500 transition-colors">
                  Solution
                </Link>
              </li>
              <li>
                <Link to="/key-features" className="hover:text-blue-500 transition-colors">
                  Key Features
                </Link>
              </li>
              <li>
                <Link to="/use-cases" className="hover:text-blue-500 transition-colors">
                  Use Cases
                </Link>
              </li>
              <li>
                <Link to="/tokenomics" className="hover:text-blue-500 transition-colors">
                  Tokenomics
                </Link>
              </li>

              <li>
                <Link to="/conclusion" className="hover:text-blue-500 transition-colors">
                  Conclusion
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-lg font-semibold mb-2">Company</h5>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="hover:text-blue-500 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-blue-500 transition-colors">
                  Careers
                </Link>
              </li>
              {/* <li>
                <Link to="/investor" className="hover:text-blue-500 transition-colors">
                  Investor Relations
                </Link>
              </li> */}
            </ul>
          </div>


          <div>
            <h5 className="text-lg font-semibold mb-2">Support</h5>
            <ul className="space-y-2">
              <li>
                <Link to="/help" className="hover:text-blue-500 transition-colors">
                  Help
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-500 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/fees" className="hover:text-blue-500 transition-colors">
                  Fees
                </Link>
              </li>
              <li>
                <Link to="/security" className="hover:text-blue-500 transition-colors">
                  Security
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-lg font-semibold mb-2">Legal</h5>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy" className="hover:text-blue-500 transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="hover:text-blue-500 transition-colors">
                  Cookies
                </Link>
              </li>
              <li>
                <Link to="/legal" className="hover:text-blue-500 transition-colors">
                  Legal
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="bg-gray-800 text-center py-6 border-t border-gray-700 text-sm">
        <p>&copy; {new Date().getFullYear()} Decentralized Bank Dapp. All Rights Reserved.</p>
        <div className="text-gray-400 mt-4 flex gap-3 justify-center">
          <p>© 2020–2025 | <Link to={'/privacy'}>Privacy</Link> | <Link to={'/cookies'}>Cookies</Link> | <Link to={'/legal'}>Legal</Link></p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
