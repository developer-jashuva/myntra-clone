import "./App.css";
import React, { useState } from "react";
import { Search, Heart, User, ShoppingBag, Menu, X } from "lucide-react";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="font-sans bg-white min-h-screen overflow-x-hidden w-full">
      {/* Navbar */}
      <header className="flex items-center justify-between px-4 md:px-8 py-4 shadow-md w-full">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Myntra_Logo.png"
            alt="Myntra"
            className="w-10"
          />
        </div>

        {/* Menu (Desktop) */}
        <nav className="hidden lg:flex space-x-6 font-semibold text-gray-700 uppercase text-sm">
          <a href="#">Men</a>
          <a href="#">Women</a>
          <a href="#">Kids</a>
          <a href="#">Home</a>
          <a href="#">Beauty</a>
          <a href="#">GENZ</a>
          <a href="#" className="text-pink-600 font-bold">
            Studio <sup className="text-xs text-red-500">New</sup>
          </a>
        </nav>

        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-gray-100 rounded-md px-3 py-2 w-64 lg:w-80 xl:w-96">
          <Search className="text-gray-500 mr-2" size={18} />
          <input
            type="text"
            placeholder="Search for products, brands and more"
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>

        {/* Icons */}
        <div className="flex space-x-4 md:space-x-8 text-center text-gray-700">
          <div className="hidden sm:block">
            <User className="mx-auto" />
            <p className="text-xs">Profile</p>
          </div>
          <div className="hidden sm:block">
            <Heart className="mx-auto" />
            <p className="text-xs">Wishlist</p>
          </div>
          <div>
            <ShoppingBag className="mx-auto" />
            <p className="text-xs hidden sm:block">Bag</p>
          </div>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="block lg:hidden focus:outline-none"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-gray-50 shadow-md p-4 space-y-2 text-gray-700 font-medium uppercase text-sm w-full">
          {["Men", "Women", "Kids", "Home", "Beauty", "GENZ"].map((item) => (
            <a key={item} href="#" className="block">
              {item}
            </a>
          ))}
          <a href="#" className="block text-pink-600 font-bold">
            Studio <sup className="text-xs text-red-500">New</sup>
          </a>
          {/* Mobile Search */}
          <div className="flex items-center bg-gray-100 rounded-md px-3 py-2 w-full mt-3">
            <Search className="text-gray-500 mr-2" size={18} />
            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="bg-transparent outline-none w-full text-sm"
            />
          </div>
        </div>
      )}

      {/* Hero Banner */}
      <section className="relative min-w-full overflow-hidden py-5">
        <img
        src="https://assets.myntassets.com/f_webp,dpr_1.5,q_auto:eco,w_756,c_limit,fl_progressive/w_756,h_540,q_50,,dpr_2,fl_progressive,f_webp/assets/images/2025/OCTOBER/18/kOtdCKQI_e71a5843cfe1474c9c9df2979f130307.jpeg"
          alt="Diwali Sale Banner"
          className="w-10/12 h-96 ml-13"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white bg-black/30 md:bg-transparent px-2">
          <h1 className="text-3xl md:text-5xl font-bold mb-2 drop-shadow-lg">
            Diwali Sale
          </h1>
          <p className="text-lg md:text-xl drop-shadow-md">
            50–80% OFF | Ends Oct 19
          </p>
        </div>
      </section>

      {/* Sponsors */}
      <section className="flex flex-wrap justify-center items-center border-t border-b py-6 text-gray-700 text-sm w-full">
        {[
          {
            title: "Associate Sponsor",
            img: "https://assets.myntassets.com/f_webp,dpr_1.5,q_auto:eco,w_600,c_limit,fl_progressive/assets/images/2025/OCTOBER/13/CINNEJdO_49494a95e3b748f08f7b710491a746bc.jpg",
          },
          {
            title: "Title Sponsor",
            img: "https://assets.myntassets.com/f_webp,dpr_1.5,q_auto:eco,w_600,c_limit,fl_progressive/assets/images/2025/OCTOBER/13/fXpZUhSg_3ab9d72108804a929f9a248646413d01.jpg",
          },
          {
            title: "Associate Sponsor",
            img: "https://assets.myntassets.com/f_webp,dpr_1.5,q_auto:eco,w_600,c_limit,fl_progressive/assets/images/2025/OCTOBER/13/FMeCo1fD_e3dc095873094c769fa8873102f02ae5.jpg",
          },
        ].map((s, i) => (
          <div key={i} className="mx-4 md:mx-8 text-center">
            <p className="font-semibold">{s.title}</p>
            <img src={s.img} alt={s.title} className="w-35 mx-auto mt-1" />
          </div>
        ))}
      </section>

      {/* Bank Offers */}
      <section className="flex flex-col sm:flex-row justify-center items-center py-4 bg-blue-50 text-sm font-medium space-y-2 sm:space-y-0 sm:space-x-2 w-full">
        <img
          src="https://assets.myntassets.com/f_webp,dpr_1.5,q_auto:eco,w_600,c_limit,fl_progressive/w_756,h_77,q_50,,dpr_2,fl_progressive/assets/images/2025/OCTOBER/12/Fh4g7obg_5857b72e36ee4a2eb3582c8d7ee4deeb.gif"
          alt="SBI"
          className="w-80"
        />
        <p className="text-center sm:text-left">
          SBI Debit Card | SBI Credit Card{" "}
          <span className="text-blue-600 ml-1">10% Instant Discount*</span>
        </p>
      </section>

      {/* Pocket Friendly Prices */}
      <section className="py-10 text-center px-4 w-full">
        <h2 className="text-2xl md:text-3xl font-bold text-red-700 tracking-wide">
          POCKET FRIENDLY PRICES
        </h2>
      </section>
    </div>
  );
}
