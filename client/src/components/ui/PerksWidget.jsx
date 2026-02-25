import React from "react";

const PerksWidget = ({ perks }) => {
  return (
    <div className="grid grid-cols-2 gap-2">
      {perks?.map((perk) => (
        <div key={perk} className="border p-2 rounded-xl">
          {perk}
        </div>
      ))}
    </div>
  );
};

export default PerksWidget;