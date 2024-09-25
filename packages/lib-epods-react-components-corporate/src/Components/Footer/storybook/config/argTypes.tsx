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
    defaultValue: {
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
    },
    expandableHeading:{
      table: { category: 'Content', disable: false },
      description: 'Text for the Expandable Heading',
      control: { type: 'text'},
      defaultValue: 'Services & support',
    },
    expandableHeadingOptions: {
      table: { category: 'Content', disable: false },
      description: 'Links for the Expanded Heading',
      control: { type: 'object' },
      defaultValue: [
        { text: 'FAQ', link: '#' },
        { text: 'Publications', link: '#' },
        { text: 'Procedural communications', link: '#' },
        { text: 'Suscription centre', link: '#' },
        { text: 'Official holidays', link: '#' },
        { text: 'Forums', link: '#' },
        { text: 'Glossary', link: '#' },
        { text: 'Website updates', link: '#' },
        { text: 'Availability of online services', link: '#' },
      ],
    },
  },

  // export const column1Options = [
  //   { text: 'FAQ', link: '#' },
  //   { text: 'Publications', link: '#' },
  //   { text: 'Procedural communications', link: '#' },
  //   { text: 'Suscription centre', link: '#' },
  //   { text: 'Official holidays', link: '#' },
  //   { text: 'Forums', link: '#' },
  //   { text: 'Glossary', link: '#' },
  //   { text: 'Website updates', link: '#' },
  //   { text: 'Availability of online services', link: '#' },
  // ];

  // export const column2Options = [
  //   { text: 'Jobs & careers', link: '#' },
  //   { text: 'Press centre', link: '#' },
  //   { text: 'Single Access Portal', link: '#' },
  //   { text: 'Procurement', link: '#' },
  //   { text: 'Boards of appeal', link: '#' },
  // ];

  // export const column3Options: column3OptionsType[] = [
  //   { soMeIconsVariant: 'Facebook', text: 'European Patent Office | EPO Jobs', link: '#' },
  //   { soMeIconsVariant: 'Instagram', text: 'EuropeanPatentOffice', link: '#' },
  //   { soMeIconsVariant: 'Linkedin', text: 'European Patent Office | EPO Jobs | EPO Procurement', link: '#' },
  //   { soMeIconsVariant: 'Twitter', text: 'EPOorg | EPOjobs', link: '#' },
  //   { soMeIconsVariant: 'Youtube', text: 'EPO official', link: '#' },
  // ];
  story: { table: { disable: true }, hide: true },
};
