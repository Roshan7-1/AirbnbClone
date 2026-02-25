import PlaceCard from "./PlaceCard";

export default function PlaceSection({ title, places }) {
  return (
    <div className="mb-12">

      <h2 className="text-xl font-semibold mb-4">{title}</h2>

      <div className="flex gap-6 overflow-x-auto scrollbar-hide">
        {places.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>

    </div>
  );
}