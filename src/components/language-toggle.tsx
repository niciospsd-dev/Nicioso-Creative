import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="inline-flex shrink-0 items-center rounded-full border border-border p-0.5" role="group" aria-label={language === "pt" ? "Idioma do site" : "Site language"}>
      {(["pt", "en"] as const).map((option) => (
        <Button key={option} type="button" size="sm" variant={language === option ? "default" : "ghost"} className="h-7 w-9 rounded-full p-0 text-xs" aria-pressed={language === option} aria-label={option === "pt" ? "Português" : "English"} onClick={() => setLanguage(option)}>
          {option.toUpperCase()}
        </Button>
      ))}
    </div>
  );
}