import { iconsFor } from "@/lib/techIcons";

/** Skill pill with the brand logo(s) of the technologies it names. */
export default function TechChip({ label }: { label: string }) {
  const icons = iconsFor(label);
  return (
    <li className="chip chip--tech">
      {icons.length > 0 && (
        <span className="chip__icons" aria-hidden="true">
          {icons.map((ic) => (
            <svg key={ic.title} viewBox="0 0 24 24" width="16" height="16" style={{ color: ic.color }}>
              <path d={ic.path} fill="currentColor" fillRule={ic.evenOdd ? "evenodd" : undefined} />
            </svg>
          ))}
        </span>
      )}
      {label}
    </li>
  );
}
