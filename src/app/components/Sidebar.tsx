export default function Sidebar() {
  const icons = ["📄", "💻", "📬", "⚙️"];
  return (
    <aside className="sidebar bg-[var(--panel)] w-16 flex flex-col items-center py-4 gap-6">
      {icons.map((icon, i) => (
        <div
          key={i}
          className="text-2xl hover:text-[var(--pink)] cursor-pointer transition-all"
        >
          {icon}
        </div>
      ))}
    </aside>
  );
}
