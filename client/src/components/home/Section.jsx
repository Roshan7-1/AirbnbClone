
import PlaceCard from "./PlaceCard";

export default function Section({ title, data }) {
  return (
    <div className="px-8 py-6">
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>

      <div className="flex gap-5 overflow-x-auto">
        {data.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
      </div>
    </div>
  );
}
