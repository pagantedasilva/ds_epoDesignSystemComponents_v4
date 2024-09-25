export type FooterProps = {
  children?: React.ReactNode;
  footerVariant?: 'minimal' | 'full';
  footerOptions?: any;
  expandableHeading?: string;
  expandableHeadingOptions?: any;
  column2Headings?: any;
  column3SoMeCombos?: any;
} & React.ComponentPropsWithRef<'div'>;
