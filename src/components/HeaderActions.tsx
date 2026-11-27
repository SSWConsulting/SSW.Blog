import { ArrowRight, Globe, Moon, Search, Sun } from "lucide-react";
import { useId, useRef, useState, type FormEvent, type MouseEvent } from "react";
import "./HeaderActions.css";

// Mirrors the v3 actions on ssw.com.au (SSW.Website `HomeNavActions`).
const SEARCH_SITE = "www.ssw.com.au";
const CONTACT_URL = "https://www.ssw.com.au/company/contact-us";
const REGIONS = [
  { label: "Australia", url: "https://www.ssw.com.au" },
  { label: "China", url: "https://www.ssw.cn" },
  { label: "France", url: "https://www.ssw.fr" },
];

function SearchButton() {
  const dialog = useRef<HTMLDialogElement>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    const term = new FormData(event.currentTarget).get("q")?.toString().trim();
    if (term) {
      window.open(
        `https://www.google.com.au/search?q=site:${SEARCH_SITE}%20${encodeURIComponent(term)}`,
        "_blank",
        "noopener,noreferrer",
      );
    }
    event.currentTarget.reset();
  };

  return (
    <>
      <button type="button" className="nav-icon" aria-label="Search" onClick={() => dialog.current?.showModal()}>
        <Search aria-hidden="true" />
      </button>
      <dialog
        ref={dialog}
        className="nav-search"
        aria-label="Site search"
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
      >
        <form method="dialog" onSubmit={submit}>
          <Search aria-hidden="true" />
          <input name="q" placeholder="Search ssw.com.au…" autoFocus />
          <button type="submit">Search</button>
        </form>
      </dialog>
    </>
  );
}

function RegionGlobe() {
  // The header renders its actions more than once (desktop, tablet, mobile drawer).
  const id = useId();
  const [position, setPosition] = useState({ top: 0, right: 0 });

  const place = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition({ top: rect.bottom + 8, right: window.innerWidth - rect.right });
  };

  return (
    <>
      <button type="button" className="nav-icon" aria-label="Select region" popoverTarget={id} onClick={place}>
        <Globe aria-hidden="true" />
      </button>
      <div id={id} className="nav-regions" popover="auto" style={position}>
        {REGIONS.map((region) => (
          <a key={region.label} href={region.url}>
            {region.label}
          </a>
        ))}
      </div>
    </>
  );
}

function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  };

  return (
    <button type="button" className="nav-icon" aria-label="Toggle light or dark mode" title="Toggle light or dark mode" onClick={toggle}>
      <Sun className="nav-sun" aria-hidden="true" />
      <Moon className="nav-moon" aria-hidden="true" />
    </button>
  );
}

export default function HeaderActions() {
  return (
    <div className="nav-actions">
      <div className="nav-icons">
        <SearchButton />
        <RegionGlobe />
        <ThemeToggle />
      </div>
      <span className="nav-divider" aria-hidden="true" />
      <a className="nav-talk" href={CONTACT_URL}>
        Let&apos;s talk
        <span className="nav-talk-arrow" aria-hidden="true">
          <ArrowRight />
        </span>
      </a>
    </div>
  );
}
