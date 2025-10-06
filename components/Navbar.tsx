"use client";

import Image from "next/image";
import Link from "next/link";
import NavItems from "./NavItems";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isMenuOpen]);

  return (
    <header>
      <nav className="navbar">
        <Link href={"/"}>
          <div className="flex items-center gap-2.5 cursor-pointer">
            <Image src="/next.svg" alt="logo" width={55} height={50} />
          </div>
        </Link>

        <div className="flex items-center gap-8">
          {/* desktop */}
          <div className="hidden md:flex items-center gap-8">
            <NavItems />
            <p>Sign In</p>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-600" />
            ) : (
              <Menu className="w-6 h-6 text-black" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="fixed top-19 left-0 w-full z-50 bg-white flex flex-col gap-5 shadow-xs shadow-gray-400 border-t border-gray-100 py-8 px-2 animate-fade-in-up">
          <NavItems />
          <p className="text-center hover:bg-green-800 w-full py-2 hover:text-white">Sign In</p>
        </div>
      )}
    </header>
  );
};

export default Navbar;
