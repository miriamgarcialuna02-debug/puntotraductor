import useLanguage from "../context/useLanguage";
import { usePageMeta } from "../hooks/usePageMeta";
import LegalDoc from "../components/LegalDoc";

export default function Legal() {
  const { t } = useLanguage();
  usePageMeta(t.meta.legal.title, t.meta.legal.description);

  return (
    <LegalDoc
      doc={t.legal}
      relatedPage="privacy"
      relatedLabel={t.legal.privacyLink}
    />
  );
}
