import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">

      <Header />

      <main className="flex-grow bg-white text-gray-800">
        <div className="max-w-[1600px] mx-auto px-6">
          <Outlet />
        </div>
      </main>

      <Footer />

    </div>
  );
}