import { useState, useEffect, useRef } from "react";
import { FiMenu, FiGlobe, FiSearch } from "react-icons/fi";
import AuthModal from "../AuthModal";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));

  const menuRef = useRef();
  const searchRef = useRef();

  /* ---------------- CLOSE ON OUTSIDE CLICK ---------------- */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }

      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ---------------- CLOSE ON ESC ---------------- */
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
        setAuthOpen(false);
      }
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  /* ---------------- PREVENT BODY SCROLL ---------------- */
  useEffect(() => {
    document.body.style.overflow =
      searchOpen || authOpen ? "hidden" : "auto";
  }, [searchOpen, authOpen]);

  return (
    <>
      <div className="border-b sticky top-0 bg-white z-50">
        <div className="flex justify-between items-center px-6 md:px-8 py-4 max-w-[1600px] mx-auto">

          {/* LOGO */}
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_Bélo.svg"
            className="h-8 cursor-pointer"
            alt="airbnb"
          />

          {/* SEARCH BAR DESKTOP */}
          <div
            onClick={() => {
              setSearchOpen(true);
              setMenuOpen(false);
            }}
            className="hidden md:flex border rounded-full shadow-md px-4 py-2 gap-3 cursor-pointer hover:shadow-lg transition"
          >
            <span>Anywhere</span>
            <span className="border-l pl-3">Anytime</span>
            <span className="border-l pl-3 text-gray-400">Add guests</span>

            <div className="bg-rose-500 text-white p-2 rounded-full">
              <FiSearch />
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="flex gap-4 items-center relative" ref={menuRef}>

            <span className="hidden md:block cursor-pointer">
              Become a host
            </span>

            <FiGlobe className="hidden md:block text-xl cursor-pointer" />

            {/* PROFILE MENU */}
            <div
              onClick={() => {
                setMenuOpen(!menuOpen);
                setSearchOpen(false);
              }}
              className="flex items-center gap-2 border rounded-full px-3 py-2 shadow-sm cursor-pointer"
            >
              <FiMenu />
              <img
                src="https://i.pravatar.cc/40"
                className="h-7 w-7 rounded-full"
              />
            </div>

            {/* DROPDOWN */}
            {menuOpen && (
              <div className="absolute right-0 top-14 w-60 bg-white border shadow-xl rounded-xl py-2">
                <p
                  onClick={() => {
                    setAuthOpen(true);
                    setMenuOpen(false);
                  }}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer font-medium"
                >
                  Log in
                </p>

                <p
                  onClick={() => {
                    setAuthOpen(true);
                    setMenuOpen(false);
                  }}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  Sign up
                </p>
  
                <hr className="my-2" />

                <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Airbnb your home
                </p>

                <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Help Centre
                </p>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE SEARCH */}
        <div className="md:hidden px-6 pb-4">
          <div
            onClick={() => {
              setSearchOpen(true);
              setMenuOpen(false);
            }}
            className="flex justify-between items-center border rounded-full px-4 py-3 shadow-sm"
          >
            <span className="text-gray-500">Start your search</span>

            <div className="bg-rose-500 text-white p-2 rounded-full">
              <FiSearch />
            </div>
          </div>
        </div>
      </div>

      {/* SEARCH MODAL */}
      {searchOpen && (
        <div className="fixed inset-0 bg-black/40 flex justify-center pt-24 z-50">
          <div
            ref={searchRef}
            className="bg-white w-full max-w-3xl rounded-xl p-6"
          >
            <input
              className="border p-3 rounded-lg w-full mb-3"
              placeholder="Where are you going?"
            />

            <div className="grid grid-cols-2 gap-3">
              <input className="border p-3 rounded-lg" placeholder="Check in" />
              <input className="border p-3 rounded-lg" placeholder="Guests" />
            </div>

            <button
              onClick={() => setSearchOpen(false)}
              className="bg-rose-500 text-white w-full py-3 rounded-lg mt-4"
            >
              Search
            </button>
          </div>
        </div>
      )}

      {/* AUTH MODAL */}
      {authOpen && <AuthModal close={() => setAuthOpen(false)} />}
    </>
  );
}