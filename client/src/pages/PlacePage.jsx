import { useParams } from "react-router-dom";

export default function PlacePage() {
  const { id } = useParams();

  return <div className="mt-10 text-center">Single Place Page {id}</div>;
}