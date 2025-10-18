interface EditorProps {
  activeFile: string;
}

export default function Editor({ activeFile }: EditorProps) {
  const fileContents: Record<string, string[]> = {
    "About.md": [
      "// 👋 Hi, I'm Archit",
      "// Full Stack Developer in training",
      "// Building AI-powered apps, dashboards & tools",
    ],
    "Projects.js": [
      "const projects = [",
      '  { name: "Voice Diary App", tech: ["Next.js", "Supabase", "Tailwind"] },',
      '  { name: "Reconciliation Dashboard", tech: ["AX", "SQL", "X++"] },',
      "];",
      "export default projects;",
    ],
    "Contact.json": [
      "{",
      '  "name": "Archit Anurag Kaushik",',
      '  "email": "archit.kaushik@example.com",',
      '  "github": "github.com/archit-kaushik",',
      '  "availability": "Open for remote work"',
      "}",
    ],
  };

  const lines = fileContents[activeFile] || [];

  return (
    <div className="flex-1 bg-[var(--bg)] px-8 py-6 overflow-auto text-[15px] leading-relaxed font-mono">
      {lines.map((line, i) => (
        <p key={i} className="text-[var(--muted)]">
          {highlight(line)}
        </p>
      ))}
    </div>
  );
}

// Helper function to simulate color-coded text
function highlight(line: string) {
  if (line.includes("const") || line.includes("export"))
    return <span className="text-[var(--purple)]">{line}</span>;
  if (line.includes("//"))
    return <span className="text-[var(--muted)]">{line}</span>;
  if (line.includes('"'))
    return <span className="text-[var(--yellow)]">{line}</span>;
  return <>{line}</>;
}
