import { useState } from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { TbWorld } from "react-icons/tb";
const tabs = ["Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do"];

const data = {
  Popular: [
    ["West Palm Beach", "Holiday rentals"],
    ["Brooklyn", "Flat rentals"],
    ["Dallas", "Flat rentals"],
    ["Santo Domingo", "Monthly Rentals"],
    ["Milan", "Monthly Rentals"],
    ["Barcelona", "Flat rentals"],
    ["San Antonio", "Holiday rentals"],
    ["Charlotte", "Villa rentals"],
    ["Clearwater", "Holiday rentals"],
    ["Outer Banks", "Flat rentals"],
    ["Ocean City", "House rentals"],
    ["North Myrtle Beach", "Apartment rentals"],
    ["Nice", "Apartment rentals"],
    ["Portland", "Cabin rentals"],
    ["Minneapolis", "Apartment rentals"],
    ["Corpus Christi", "Villa rentals"],
    ["Tokyo", "Apartment rentals"],
  ],
};

export default function Footer() {
  const [activeTab, setActiveTab] = useState("Popular");

  return (
    <footer className="bg-gray-100 mt-20 border-t text-sm text-gray-800">

      {/* 🔹 Inspiration */}
      <div className="max-w-7xl mx-auto px-6 py-14">

        <h2 className="text-2xl font-semibold mb-6">
          Inspiration for future getaways
        </h2>

        {/* Tabs */}
        <div className="flex gap-6 border-b mb-8 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 whitespace-nowrap transition 
              ${activeTab === tab
                  ? "border-b-2 border-black text-black font-medium"
                  : "text-gray-500 hover:text-black"}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-6">
          {data[activeTab].map(([city, type], i) => (
            <div key={i} className="cursor-pointer group">
              <p className="font-medium group-hover:underline">{city}</p>
              <p className="text-gray-500">{type}</p>
            </div>
          ))}

          <div className="font-medium cursor-pointer hover:underline">
            Show more ⌄
          </div>
        </div>
      </div>

      {/* 🔹 Links Section */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10 border-t">

        <FooterColumn
          title="Support"
          items={[
            "Help Centre",
            "Get help with a safety issue",
            "AirCover",
            "Anti-discrimination",
            "Disability support",
            "Cancellation options",
            "Report neighbourhood concern",
          ]}
        />

        <FooterColumn
          title="Hosting"
          items={[
            "Airbnb your home",
            "Airbnb your experience",
            "Airbnb your service",
            "AirCover for Hosts",
            "Hosting resources",
            "Community forum",
            "Hosting responsibly",
            "Join a free hosting class",
            "Find a co-host",
            "Refer a host",
          ]}
        />

        <FooterColumn
          title="Airbnb"
          items={[
            "2025 Summer Release",
            "Newsroom",
            "Careers",
            "Investors",
            "Airbnb.org emergency stays",
          ]}
        />

      </div>

      {/* 🔹 Bottom Bar */}
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600">

          <div className="flex flex-wrap gap-4">
            <span>© 2026 Airbnb, Inc.</span>
            <span className="hover:underline cursor-pointer">Privacy</span>
            <span className="hover:underline cursor-pointer">Terms</span>
            <span className="hover:underline cursor-pointer">Company details</span>
          </div>

    <div className="flex items-center gap-5">

  <span className="flex items-center gap-2 hover:underline cursor-pointer">
    <TbWorld className="text-lg" />
    English (IN)
  </span>

  <span className="hover:underline cursor-pointer">₹ INR</span>

  <FaFacebook className="text-lg text-gray-700 hover:text-black cursor-pointer hover:scale-110 transition" />
  <FaXTwitter className="text-lg text-gray-700 hover:text-black cursor-pointer hover:scale-110 transition" />
  <FaInstagram className="text-lg text-gray-700 hover:text-black cursor-pointer hover:scale-110 transition" />

</div>

        </div>
      </div>

    </footer>
  );
}

/* 🔹 Reusable Column */
function FooterColumn({ title, items }) {
  return (
    <div>
      <h3 className="font-semibold mb-4">{title}</h3>
      <ul className="space-y-3 text-gray-600">
        {items.map((item, i) => (
          <li key={i} className="hover:underline cursor-pointer">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}