import { defaultColumn2Headings, defaultExpandableHeading, defaultExpandableHeadingOptions, defaultFooterOptions, defaultSoMeCombos } from "../../links";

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
