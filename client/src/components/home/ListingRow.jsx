import { useRef } from "react";
import { FaChevronLeft, FaChevronRight, FaHeart } from "react-icons/fa";

export default function ListingRow({ title, data }) {
  const rowRef = useRef();

  const scroll = (dir) => {
    const { current } = rowRef;
    const scrollAmount = 320;

    current.scrollBy({
      left: dir === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="mb-12 relative">

      {/* 🔹 Title */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          {title}
          <span className="text-gray-500 text-lg">→</span>
        </h2>

        {/* Arrows */}
        <div className="hidden md:flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="p-2 bg-white shadow rounded-full hover:scale-110 transition"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 bg-white shadow rounded-full hover:scale-110 transition"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      {/* 🔹 Cards */}
      <div
        ref={rowRef}
        className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar"
      >
        {data.map((item, i) => (
          <div key={i} className="min-w-[260px] cursor-pointer">

            <div className="relative group">

              <img
                src={item.image}
                className="rounded-2xl h-[260px] w-full object-cover"
              />

              {/* Guest fav */}
              <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-medium">
                Guest favourite
              </div>

              {/* Heart */}
              <div className="absolute top-3 right-3 bg-white/80 p-2 rounded-full cursor-pointer">
                <FaHeart className="text-gray-600 group-hover:text-rose-500 group-hover:scale-125 transition" />
              </div>

            </div>

            <p className="mt-3 font-medium">{item.title}</p>

            <p className="text-gray-500 text-sm">
              ₹{item.price} for 2 nights · ★ {item.rating}
            </p>

          </div>
        ))}
      </div>
    </div>
  );
}