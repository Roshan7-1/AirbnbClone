import { useEffect, useState } from "react";
import { Search, Globe, Menu } from "lucide-react";

export default function Header() {
  const [small, setSmall] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setSmall(window.scrollY > 60);
    });
  }, []);

  return (
    <header className="sticky top-0 bg-white z-50 border-b">

      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-xl font-bold text-rose-500">airbnb</h1>

        {/* Search */}
        <div
          className={`hidden md:flex items-center border rounded-full shadow-sm transition-all
          ${small ? "w-[350px]" : "w-[500px]"}
          `}
        >
          <div className="px-4 py-2 border-r">Anywhere</div>
          <div className="px-4 py-2 border-r">Any week</div>
          <div className="px-4 py-2">Add guests</div>

          <div className="bg-rose-500 p-2 rounded-full text-white mr-2">
            <Search size={16} />
          </div>
        </div>

        {/* Right menu */}
        <div className="flex items-center gap-4">
          <span className="hidden md:block">Become a host</span>
          <Globe size={18} />
          <div className="border p-2 rounded-full flex gap-2">
            <Menu size={18} />
            <img
              src="https://i.pravatar.cc/30"
              className="rounded-full"
            />
          </div>
        </div>
      </div>
    </header>
  );
}