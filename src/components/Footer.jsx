import React from "react";
import { Globe } from "lucide-react";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#07070D] mt-20 text-gray-300 border-t border-[#1b1b2f]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">

       
        <div className="flex flex-col lg:flex-row justify-between gap-16">

          
          <div className="max-w-md">

            <a href="/" className="shrink-0">
                      <img
                        src={logo}
                        alt="Tcongs Logo"
                        className="h-16 w-auto object-contain"
                      />
                    </a>
            

            
            <p className="text-gray-400 leading-10 text-sm">
              8+ years of expertise in custom web development,
              e-commerce marketplace optimization, and Generative
              Engine Optimization (GEO). Mumbai, India — serving
              clients worldwide.
            </p>

            
            <div className="flex flex-wrap gap-8 mt-10 text-sm">
              <a href="#" className="hover:text-white transition">
                Home
              </a>
              <a href="#" className="hover:text-white transition">
                Company
              </a>
              <a href="#" className="hover:text-white transition">
                Solution
              </a>
              <a href="#" className="hover:text-white transition">
                Connect
              </a>
            </div>
          </div>

          
          <div className="flex flex-col sm:flex-row gap-20 lg:gap-40">

            
            <div className="">
              <h3 className="text-white font-bold tracking-widest uppercase mb-8">
                Services
              </h3>

              <ul className="space-y-3 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Web & App Development
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Software Development
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    E-commerce Solutions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Digital Marketing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Branding & UI/UX
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Business Growth
                  </a>
                </li>
              </ul>
            </div>

            
            <div>
              <h3 className="text-white font-bold  uppercase mb-8">
                Business Scale
              </h3>

              <ul className="space-y-3 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Launch on Top Marketplaces
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Build High-Converting Stores
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Optimize Listings for Sales
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Run Profitable Ad Campaigns
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Grow Globally
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>

        
        <div className="border-t border-[#1b1b2f] mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-gray-500 text-base">
            © 2026 Tcongs Infotech. All Rights Reserved.
          </p>

          <div className="flex items-center gap-2 text-gray-500 text-base">
            <Globe size={18} />
            <span>Mumbai, India — Serving clients worldwide</span>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;