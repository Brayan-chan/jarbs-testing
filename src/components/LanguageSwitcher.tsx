import { Languages } from "lucide-react";
import { Language, useI18n } from "@/i18n";

const languages: Language[] = ["es", "en"];

const LanguageSwitcher = () => {
  const { language, setLanguage, t } = useI18n();

  return (
    <div
      className="fixed right-4 top-4 z-[70] flex items-center gap-1 rounded-full border border-white/12 bg-black/55 p-1 text-white shadow-2xl shadow-black/30 backdrop-blur-xl"
      aria-label={t.language.label}
    >
      <Languages className="ml-2 h-4 w-4 text-white/55" />
      {languages.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setLanguage(item)}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
            language === item
              ? "bg-white text-black"
              : "text-white/60 hover:text-white"
          }`}
          aria-pressed={language === item}
        >
          {t.language[item]}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
