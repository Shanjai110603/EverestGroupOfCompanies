import { useLanguage } from "@/components/layout/LanguageProvider";

export function useTranslation() {
  return useLanguage();
}
