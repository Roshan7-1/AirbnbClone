import { Star } from "lucide-react";

export default function PlaceCard({ place }) {
  return (
    <div className="min-w-[260px] max-w-[260px] cursor-pointer">
      <div className="relative">
        <img
          src={place.image}
          className="w-full h-[260px] object-cover rounded-2xl"
        />

        <div className="absolute top-3 left-3 bg-white text-xs px-3 py-1 rounded-full font-medium">
          Guest favourite
        </div>

        <div className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">
          ❤️
        </div>
      </div>

      <div className="mt-2 flex justify-between text-sm font-medium">
        <h3>{place.title}</h3>
        <div className="flex items-center gap-1">
          <Star size={14} /> {place.rating}
        </div>
      </div>

      <p className="text-gray-500 text-sm">
        ₹{place.price} for 2 nights
      </p>
    </div>
  );
}