export default function TopBar() {
  return (
    <div className="bg-[var(--panel-light)] h-8 flex items-center justify-between px-4 border-b border-[var(--border)]">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
      </div>
      <p className="text-[var(--muted)] text-xs">Archit — Visual Studio Code</p>
      <div className="text-[var(--muted)] text-xs">🔴🟡🟢</div>
    </div>
  );
}
