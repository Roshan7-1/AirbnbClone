const items = ["🏡 Homes", "🎈 Experiences", "🛎 Services"];

export default function Categories() {
  return (
    <div className="flex gap-10 overflow-x-auto px-6 py-4 justify-start md:justify-center">
      {items.map((item) => (
        <div key={item} className="flex flex-col items-center min-w-fit">
          <span className="text-2xl">{item.split(" ")[0]}</span>
          <span className="text-sm">{item.split(" ")[1]}</span>
        </div>
      ))}
    </div>
  );
}