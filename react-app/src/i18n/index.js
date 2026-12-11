import es from "./es";
import fr from "./fr";
import en from "./en";

export const dictionaries = { es, fr, en };

export function getDictionary(lang) {
  return dictionaries[lang] ?? dictionaries.es;
}
