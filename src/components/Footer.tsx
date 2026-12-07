const LINKS = [
  { href: "https://www.linkedin.com/in/aarushi-krishna/", label: "LinkedIn" },
  { href: "https://github.com/Aarushi002", label: "GitHub" },
  { href: "https://x.com/comatoseaarushi", label: "X" },
  { href: "https://www.redblacknode.com/", label: "RedBlackNode" },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-soft md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} Aarushi Krishna</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-ink hover:underline"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
