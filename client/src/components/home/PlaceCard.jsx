
export default function PlaceCard({ place }) {
  return (
    <div className="w-[250px] shrink-0">
      <img
        src={place.image}
        className="rounded-2xl h-[250px] w-full object-cover"
      />
      <h3 className="font-semibold mt-2">{place.title}</h3>
      <p className="text-gray-500 text-sm">
        ₹{place.price} for 2 nights · ⭐ {place.rating}
      </p>
    </div>
  );
}
