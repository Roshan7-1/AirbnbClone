import React from "react";

const perksList = [
  { name: "wifi", label: "Wifi", icon: wifiIcon() },
  { name: "parking", label: "Free parking", icon: parkingIcon() },
  { name: "tv", label: "TV", icon: tvIcon() },
  { name: "radio", label: "Radio", icon: radioIcon() },
  { name: "pets", label: "Pets allowed", icon: petsIcon() },
  { name: "entrance", label: "Private entrance", icon: entranceIcon() },
];

const Perks = ({ selected = [], handleFormData }) => {
  return (
    <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-6">
      {perksList.map((perk) => (
        <label
          key={perk.name}
          className="flex cursor-pointer items-center gap-2 rounded-2xl border p-4"
        >
          <input
            type="checkbox"
            name={perk.name}
            checked={selected.includes(perk.name)}
            onChange={handleFormData}
          />
          {perk.icon}
          <span>{perk.label}</span>
        </label>
      ))}
    </div>
  );
};

export default Perks;

/* ---------------- ICONS ---------------- */

function wifiIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
      strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M8.111 16.555a5.5 5.5 0 017.778 0M5.333 13.778a9 9 0 0113.334 0M2.556 11a12.5 12.5 0 0118.888 0M12 20h.01" />
    </svg>
  );
}

function parkingIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
      strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M13 3H6a2 2 0 00-2 2v14h4v-6h5a4 4 0 000-8z" />
    </svg>
  );
}

function tvIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
      strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M3 5h18v12H3zM8 21h8" />
    </svg>
  );
}

function radioIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
      strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M3 10h18v10H3zM7 6l10-3" />
    </svg>
  );
}

function petsIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
      strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M4.5 12.75l3-3m0 0l3 3m-3-3v7.5m6-7.5l3-3m0 0l3 3m-3-3v7.5" />
    </svg>
  );
}

function entranceIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
      strokeWidth={1.5} stroke="currentColor" className="h-6 w-6">
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M15 3h4.5v18H15M4.5 3H9v18H4.5" />
    </svg>
  );
}