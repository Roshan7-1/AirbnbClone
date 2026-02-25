import React from "react";

const PlaceImg = ({ place, className = "" }) => {
  if (!place?.photos?.length) {
    return <div className="bg-gray-300 rounded-xl w-full h-full" />;
  }

  return (
    <img
      src={`http://localhost:4000/uploads/${place.photos[0]}`}
      alt=""
      className={`object-cover w-full h-full rounded-xl ${className}`}
    />
  );
};

export default PlaceImg;