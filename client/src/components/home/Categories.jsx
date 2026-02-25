
export default function Categories() {
  const items = ["🏠 Homes", "🎈 Experiences", "🛎️ Services"];

  return (
    <div className="flex justify-center gap-10 py-4 text-lg">
      {items.map((item) => (
        <div key={item} className="flex flex-col items-center cursor-pointer">
          <span>{item.split(" ")[0]}</span>
          <span className="text-sm">{item.split(" ")[1]}</span>
        </div>
      ))}
    </div>
  );
}
