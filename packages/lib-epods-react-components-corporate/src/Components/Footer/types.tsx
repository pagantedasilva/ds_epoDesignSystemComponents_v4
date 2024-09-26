export type FooterProps = {
  children?: React.ReactNode;
  footerVariant?: 'minimal' | 'full';
  footerOptions?: any;
  expandableHeading?: string;
  expandableHeadingOptions?: any;
  column2Headings?: any;
  column3SoMeCombos?: any;
} & React.ComponentPropsWithRef<'div'>;

export type soMeComboType = {
  soMeIconsVariant: 'Facebook' | 'Twitter' | 'Linkedin' | 'Youtube' | 'TikTok' | 'Instagram';
  text: string;
  link: string;
};