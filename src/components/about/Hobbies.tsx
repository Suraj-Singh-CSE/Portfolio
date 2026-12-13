import { hobbies } from "./content";

// "05 — Off the keyboard": plain text pills that wrap.
export function Hobbies() {
  return (
    <ul className="flex flex-wrap gap-2 sm:gap-3">
      {hobbies.map((hobby) => (
        <li
          key={hobby}
          className="rounded-full border border-border bg-surface px-3.5 py-2 text-body-m sm:px-[18px] sm:py-2.5 sm:text-body-l"
        >
          {hobby}
        </li>
      ))}
    </ul>
  );
}
