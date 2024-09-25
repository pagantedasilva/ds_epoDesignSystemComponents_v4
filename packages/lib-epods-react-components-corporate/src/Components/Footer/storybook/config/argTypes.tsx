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
export const defaultSoMeCombos = [
  { soMeIconsVariant: 'Facebook', text: 'European Patent Office | EPO Jobs', link: '#' },
  { soMeIconsVariant: 'Instagram', text: 'EuropeanPatentOffice', link: '#' },
  { soMeIconsVariant: 'Linkedin', text: 'European Patent Office | EPO Jobs | EPO Procurement', link: '#' },
  { soMeIconsVariant: 'Twitter', text: 'EPOorg | EPOjobs', link: '#' },
  { soMeIconsVariant: 'Youtube', text: 'EPO official', link: '#' },
]

  

export const argTypes = {
  footerVariant: {
    table: { category: 'Theming and layout', disable: false },
    options: ['minimal', 'full'],
    description: 'Controls the variant',
    control: { type: 'select', options: ['minimal', 'full'] },
    defaultValue: 'minimal',
  },
  footerOptions: {
    table: { category: 'Content', disable: false },
    description: 'Links for the footer',
    control: { type: 'object' },
    defaultValue: defaultFooterOptions,
  },
  expandableHeading: {
    table: { category: 'Content', disable: false },
    description: 'Text for the Expandable Heading',
    control: { type: 'text' },
    defaultValue: defaultExpandableHeading,
  },
  expandableHeadingOptions: {
    table: { category: 'Content', disable: false },
    description: 'Links for the Expanded Heading',
    control: { type: 'object' },
    defaultValue: defaultExpandableHeadingOptions,
  },
  column2Headings:{
    table: { category: 'Content', disable: false },
    description: 'Links for the Headings column',
    control: { type: 'object' },
    defaultValue: defaultColumn2Headings,
  },
  column3SoMeCombos:{
    table: { category: 'Content', disable: false },
    description: 'Links for the Headings column',
    control: { type: 'object' },
    defaultValue: defaultSoMeCombos,
  },
  story: { table: { disable: true }, hide: true },
};
