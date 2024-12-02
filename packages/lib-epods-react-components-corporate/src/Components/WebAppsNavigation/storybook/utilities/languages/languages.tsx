export type LanguageType = {
  shortLabel: string;
  id: string;
  label: string;
};

export const languages: LanguageType[] = [
  {
    shortLabel: 'EN',
    id: 'en_EN',
    label: 'English',
  },
  {
    shortLabel: 'FR',
    id: 'fr_FR',
    label: 'French',
  },
  {
    shortLabel: 'DE',
    id: 'de_DE',
    label: 'German',
  },
];
