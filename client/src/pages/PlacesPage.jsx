import { Link } from "react-router-dom";
import { usePlaces } from "../providers/PlaceProvider";
import InfoCard from "../components/ui/InfoCard";

export default function PlacesPage() {
  const { places } = usePlaces();

  return (
    <div>
      <Link to="/account/places/new" className="bg-primary text-white px-4 py-2 rounded-xl">
        Add new place
      </Link>

      {places.map((place) => (
        <InfoCard key={place._id} place={place} />
      ))}
    </div>
  );
}