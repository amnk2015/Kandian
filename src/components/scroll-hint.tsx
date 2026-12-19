import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

/** A gentle "scroll down" cue on the first screen of the invitation, so guests know there is more below. It fades once they scroll. */
export function ScrollHint({ label, lang }: { label: string; lang: string }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const update = () => setVisible(window.scrollY < 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <button type="button" lang={lang} className="scroll-hint" data-visible={visible} tabIndex={visible ? 0 : -1} aria-hidden={!visible}
      onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior: "smooth" })}>
      <span>{label}</span>
      <ChevronDown size={22} strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}
