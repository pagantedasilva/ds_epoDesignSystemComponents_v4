export type column3OptionsType = {
  soMeIconsVariant: 'Facebook' | 'Twitter' | 'Linkedin' | 'Youtube' | 'TikTok' | 'Instagram';
  text: string;
  link: string;
};

export const defaultFooterOptions = {
  minimal: [
    { text: 'Sitemap', link: '#' },
    { text: 'Accesibility', link: '#' },
    { text: 'Terms of use', link: '#' },
    { text: 'Legal notice', link: '#' },
    { text: 'Security', link: '#' },
    { text: 'Link 6', link: '#' },
    { text: 'Link 7', link: '#' },
  ],
  full: [
    { text: 'Legal notice', link: '#' },
    { text: 'Terms of use', link: '#' },
    { text: 'Data protection and privacy', link: '#' },
    { text: 'Accesibility', link: '#' },
  ],
};

export const defaultExpandableHeading = 'Services & support';

export const defaultExpandableHeadingOptions = [
  { text: 'FAQ', link: '#' },
  { text: 'Publications', link: '#' },
  { text: 'Procedural communications', link: '#' },
  { text: 'Suscription centre', link: '#' },
  { text: 'Official holidays', link: '#' },
  { text: 'Forums', link: '#' },
  { text: 'Glossary', link: '#' },
  { text: 'Website updates', link: '#' },
  { text: 'Availability of online services', link: '#' },
];

export const defaultColumn2Headings = [
  { text: 'Jobs & careers', link: '#' },
  { text: 'Press centre', link: '#' },
  { text: 'Single Access Portal', link: '#' },
  { text: 'Procurement', link: '#' },
  { text: 'Boards of appeal', link: '#' },
];

export const defaultSoMeCombos: column3OptionsType[] = [
  { soMeIconsVariant: 'Facebook', text: 'European Patent Office | EPO Jobs', link: '#' },
  { soMeIconsVariant: 'Instagram', text: 'EuropeanPatentOffice', link: '#' },
  { soMeIconsVariant: 'Linkedin', text: 'European Patent Office | EPO Jobs | EPO Procurement', link: '#' },
  { soMeIconsVariant: 'Twitter', text: 'EPOorg | EPOjobs', link: '#' },
  { soMeIconsVariant: 'Youtube', text: 'EPO official', link: '#' },
];
