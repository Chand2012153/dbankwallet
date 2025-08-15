import React from "react";
import Header from "./Header";
import Footer from "./Footer";
const Layout = ({ children }) => {
  return (
    <div>
      <Header></Header>
      <div className="bg-white text-black min-h-screen ">
        <div className="relative isolate ">
          <div
            className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
            aria-hidden="true"
          >
            
          </div>
          {children}
        </div>
      </div>

      <Footer></Footer>
    </div>
  );
};

export default Layout;
