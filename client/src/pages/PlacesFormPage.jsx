import { useState } from "react";
import axios from "axios";

export default function PlacesFormPage() {
  const [title, setTitle] = useState("");

  async function savePlace(e) {
    e.preventDefault();
    await axios.post("/places", { title });
  }

  return (
    <form onSubmit={savePlace} className="max-w-xl mx-auto flex flex-col gap-3">
      <input placeholder="title" onChange={(e) => setTitle(e.target.value)} />
      <button className="bg-primary text-white py-2 rounded-xl">Save</button>
    </form>
  );
}