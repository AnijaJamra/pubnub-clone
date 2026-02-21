import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const navRef = useRef();

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
        setMobileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav ref={navRef} className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/">
            <img
              src="https://www.pubnub.com/pubnub_logo.png"
              alt="PubNub Logo"
              className="h-8 object-contain"
            />
          </Link>
          <div className="hidden lg:flex items-center space-x-8">

            {/* PLATFORM */}
            <div className="relative">
              <button
                className="text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => toggleDropdown("platform")}
              >
                Platform ▾
              </button>

              {openDropdown === "platform" && (
                <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-lg py-2 border">
                  <Link
                    to="/platform/core-services"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenDropdown(null)}
                  >
                    Core Services
                  </Link>
                  <Link
                    to="/platform/infrastructure"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenDropdown(null)}
                  >
                    Infrastructure
                  </Link>
                </div>
              )}
            </div>

            {/* SOLUTIONS */}
            <div className="relative">
              <button
                className="text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => toggleDropdown("solutions")}
              >
                Solutions ▾
              </button>

              {openDropdown === "solutions" && (
                <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-lg py-2 border">
                  <Link
                    to="/solutions/chat"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenDropdown(null)}
                  >
                    Chat
                  </Link>
                  <Link
                    to="/solutions/gaming"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenDropdown(null)}
                  >
                    Gaming
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/pricing"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Pricing
            </Link>

            {/* DEVELOPER */}
            <div className="relative">
              <button
                className="text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => toggleDropdown("developer")}
              >
                Developer ▾
              </button>

              {openDropdown === "developer" && (
                <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-lg py-2 border">
                  <Link
                    to="/developer"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenDropdown(null)}
                  >
                    Developer Home
                  </Link>
                </div>
              )}
            </div>

            {/* RESOURCES */}
            <div className="relative">
              <button
                className="text-gray-700 hover:text-blue-600 font-medium"
                onClick={() => toggleDropdown("resources")}
              >
                Resources ▾
              </button>

              {openDropdown === "resources" && (
                <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-lg py-2 border">
                  <Link
                    to="/resources/customers"
                    className="block px-4 py-2 hover:bg-gray-100"
                    onClick={() => setOpenDropdown(null)}
                  >
                    Customers
                  </Link>
                </div>
              )}
            </div>
          </div>
          <div className="hidden lg:flex items-center space-x-4">
            <button className="bg-red-600 px-4 py-2 rounded-lg text-white font-semibold hover:bg-red-700 transition">
              Contact Sales
            </button>

            <button className="border border-gray-900 px-4 py-2 rounded-lg hover:bg-gray-100 transition">
              Try for Free
            </button>

            <a
              href="#"
              className="text-gray-700 border border-gray-900 px-4 py-2 rounded-lg hover:text-blue-600 transition"
            >
              Login
            </a>
          </div>

          {/* MOBILE HAMBURGER  */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="text-2xl text-gray-700"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/*  MOBILE MENU */}
      {mobileMenu && (
        <div className="lg:hidden bg-white shadow-lg px-6 py-6 space-y-4 border-t">

          <Link to="/platform/core-services" className="block">
            Core Services
          </Link>
          <Link to="/platform/infrastructure" className="block">
            Infrastructure
          </Link>
          <Link to="/solutions/chat" className="block">
            Chat
          </Link>
          <Link to="/solutions/gaming" className="block">
            Gaming
          </Link>
          <Link to="/pricing" className="block">
            Pricing
          </Link>
          <Link to="/developer" className="block">
            Developer
          </Link>
          <Link to="/resources/customers" className="block">
            Customers
          </Link>

          <div className="pt-4 space-y-3">
            <button className="w-full bg-red-600 px-4 py-2 rounded-lg text-white">
              Contact Sales
            </button>

            <button className="w-full border border-gray-900 px-4 py-2 rounded-lg">
              Try for Free
            </button>

            <a
              href="#"
              className="block text-center border border-gray-900 px-4 py-2 rounded-lg"
            >
              Login
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;