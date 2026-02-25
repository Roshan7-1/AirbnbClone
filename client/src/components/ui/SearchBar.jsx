import React from "react";

const SearchBar = () => {
  return (
    <div className="border rounded-full shadow-md px-4 py-2 flex gap-2 bg-white">
      <input placeholder="Anywhere" className="outline-none" />
      <input placeholder="Any week" className="outline-none" />
      <input placeholder="Add guests" className="outline-none" />
      <button className="bg-rose-500 text-white px-4 rounded-full">
        Search
      </button>
    </div>
  );
};

export default SearchBar;