import { ChevronRight } from "lucide-react";

export default function SectionHeader({ title }) {
  return (
    <div className="flex items-center gap-2 mb-4 mt-10">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ChevronRight className="w-5 h-5" />
    </div>
  );
}