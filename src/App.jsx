import { useState } from "react";
import "./App.css";
import Hero from "./pages/Hero";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Deposit from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import Transfer from "./pages/Transfer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
// import About from "./pages/About";
import { Dbankprovider } from "./components/DbankContext"; // Import correctly
import Guidance from "./components/Guidance";
import ScrollTop from "./components/ScrollTop";
import AboutComponent from "./components/AboutComponent";
import Careers from "./components/Careers";
import ProblemStatement from "./components/ProblemStatement";
import Solutions from "./components/Solutions";
import KeyFeatures from "./components/KeyFeatures";
import UseCases from "./components/UseCases";
import Tokenomics from "./components/Tokenomics";
import Whitepaper from "./components/Whitepeper";
import Conclusion from "./components/Conclusion";
import Help from "./components/Help";
import Contact from "./components/Contact";
import Fees from "./components/Fees";
import Security from "./components/Security";
import Privacy from "./components/Privacy";
import Cookies from "./components/Cookies";
import Legal from "./components/Legal";
function App() {
  return (
    <Dbankprovider>
      {/* Wrap the Routes with Dbankprovider */}
      <BrowserRouter>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          className="w-full sm:w-96 md:w-80 lg:w-96 xl:w-1/4 font-sans"
        />
        <div>
        < ScrollTop />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<AboutComponent />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/deposit" element={<Deposit />} />
          <Route path="/withdraw" element={<Withdraw />} />
          <Route path="/transfer" element={<Transfer />} />
          <Route path="/guidance/:section" element={<Guidance />} />
          <Route path="/problem-statement" element={<ProblemStatement />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/key-features" element={<KeyFeatures />} />
          <Route path="/use-cases" element={<UseCases />} />
          <Route path="/tokenomics" element={<Tokenomics />} />
          <Route path="/whitepaper" element={<Whitepaper />} />
          <Route path="/conclusion" element={<Conclusion />} />
          <Route path="/help" element={<Help />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/fees" element={<Fees />} />
          <Route path="/security" element={<Security />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/legal" element={<Legal />} />
        </Routes>
        </div>

      </BrowserRouter>
    </Dbankprovider>
  );
}

export default App;
