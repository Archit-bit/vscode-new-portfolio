interface TabsProps {
  activeFile: string;
  setActiveFile: (file: string) => void;
}

export default function Tabs({ activeFile, setActiveFile }: TabsProps) {
  const files = ["About.md", "Projects.js", "Contact.json"];

  return (
    <div className="bg-[var(--panel-light)] flex text-sm border-b border-[var(--border)]">
      {files.map((f) => (
        <div
          key={f}
          onClick={() => setActiveFile(f)}
          className={`px-4 py-2 flex items-center gap-2 cursor-pointer transition-all ${
            activeFile === f
              ? "bg-[var(--bg)] text-[var(--text)] border-b-2 border-[var(--pink)]"
              : "text-[var(--muted)] hover:text-[var(--text)]"
          }`}
        >
          <span>{f}</span>
        </div>
      ))}
    </div>
  );
}
