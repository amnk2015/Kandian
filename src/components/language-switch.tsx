import { Button } from "@/components/ui/button";
import { weddingCopy, type Language } from "@/lib/wedding-copy";

export function LanguageSwitch({ language, onChange, className = "" }: { language: Language; onChange: (language: Language) => void; className?: string }) {
  return (
    <div className={`language-switch ${className}`} role="group" aria-label={weddingCopy[language].languageLabel}>
      <Button variant="ghost" lang="si" aria-pressed={language === "si"} onClick={() => onChange("si")}>සිංහල</Button>
      <Button variant="ghost" lang="en" aria-pressed={language === "en"} onClick={() => onChange("en")}>English</Button>
    </div>
  );
}
