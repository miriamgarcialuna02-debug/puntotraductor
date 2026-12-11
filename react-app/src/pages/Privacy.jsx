import useLanguage from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import LegalDoc from "../components/LegalDoc";

export default function Privacy() {
  const { t } = useLanguage();
  usePageMeta(t.meta.privacy.title, t.meta.privacy.description);

  return (
    <LegalDoc
      doc={t.privacy}
      relatedPage="legal"
      relatedLabel={t.privacy.legalLink}
    />
  );
}
