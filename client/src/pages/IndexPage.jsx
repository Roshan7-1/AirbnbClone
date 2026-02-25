import ListingRow from "../components/home/ListingRow";
import { sections } from "../data/listings.js";

export default function IndexPage() {
  return (
    <div className="max-w-[1600px] mx-auto px-6 space-y-12">

      {sections.map((section, i) => (
        <ListingRow
          key={i}
          title={section.title}
          data={section.listings}
        />
      ))}

    </div>
  );
}