import React, { useState } from "react";

const PlaceGallery = ({ place }) => {
  const [showAll, setShowAll] = useState(false);

  if (!place?.photos?.length) return null;

  if (showAll) {
    return (
      <div className="fixed inset-0 bg-black overflow-auto">
        <button
          onClick={() => setShowAll(false)}
          className="fixed right-6 top-6 bg-white px-4 py-2 rounded-lg"
        >
          Close
        </button>

        <div className="p-8 grid gap-4">
          {place.photos.map((photo) => (
            <img
              key={photo}
              src={`http://localhost:4000/uploads/${photo}`}
              className="rounded-xl"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[2fr_1fr] gap-2">
      <img
        onClick={() => setShowAll(true)}
        src={`http://localhost:4000/uploads/${place.photos[0]}`}
        className="rounded-2xl cursor-pointer"
      />

      <div className="grid">
        {place.photos.slice(1, 3).map((photo) => (
          <img
            key={photo}
            onClick={() => setShowAll(true)}
            src={`http://localhost:4000/uploads/${photo}`}
            className="rounded-2xl cursor-pointer"
          />
        ))}
      </div>
    </div>
  );
};

export default PlaceGallery;