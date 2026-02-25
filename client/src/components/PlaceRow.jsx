import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import PlaceCard from "./PlaceCard";
import SectionHeader from "./SectionHeader";

export default function PlaceRow({ title, data }) {
  const scrollRef = useRef();

  const scroll = (dir) => {
    scrollRef.current.scrollBy({
      left: dir === "left" ? -800 : 800,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      <SectionHeader title={title} />

      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-[45%] bg-white shadow p-2 rounded-full z-10 hidden md:block"
      >
        <ChevronLeft />
      </button>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
      >
        {data.map((item, i) => (
          <PlaceCard key={i} place={item} />
        ))}
      </div>

      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-[45%] bg-white shadow p-2 rounded-full z-10 hidden md:block"
      >
        <ChevronRight />
      </button>
    </div>
  );
}