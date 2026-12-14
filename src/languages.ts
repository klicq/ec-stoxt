export const languages = [
  {
    "code": "en",
    "name": "English",
    "label": "Change language",
    "social": "en_GB"
  },
  {
    "code": "it",
    "name": "Italiano",
    "label": "Cambia lingua",
    "social": "it_IT"
  },
  {
    "code": "fr",
    "name": "Français",
    "label": "Changer de langue",
    "social": "fr_FR"
  },
  {
    "code": "pt",
    "name": "Português",
    "label": "Mudar idioma",
    "social": "pt_PT"
  },
  {
    "code": "es",
    "name": "Español",
    "label": "Cambiar idioma",
    "social": "es_ES"
  },
  {
    "code": "de",
    "name": "Deutsch",
    "label": "Sprache ändern",
    "social": "de_DE"
  },
  {
    "code": "nl",
    "name": "Nederlands",
    "label": "Taal wijzigen",
    "social": "nl_NL"
  },
  {
    "code": "zh",
    "name": "简体中文",
    "label": "切换语言",
    "social": "zh_CN"
  },
  {
    "code": "ja",
    "name": "日本語",
    "label": "言語を変更",
    "social": "ja_JP"
  },
  {
    "code": "ru",
    "name": "Русский",
    "label": "Изменить язык",
    "social": "ru_RU"
  },
  {
    "code": "fil",
    "name": "Filipino",
    "label": "Palitan ang wika",
    "social": "fil_PH"
  },
  {
    "code": "sv",
    "name": "Svenska",
    "label": "Byt språk",
    "social": "sv_SE"
  }
] as const;
export type Language = (typeof languages)[number]['code'];
export function isLanguage(value: unknown): value is Language {
  return languages.some(l => l.code === value);
}
export function safeLanguage(value: unknown): Language {
  return isLanguage(value) ? value : value === 'Italiano' ? 'it' : 'en';
}
