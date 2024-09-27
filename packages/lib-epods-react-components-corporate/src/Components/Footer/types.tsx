export type FooterProps = {
  children?: React.ReactNode,
  heading?: string,
  link?: string,
  soMeIconsVariant?: string,

} & React.ComponentPropsWithRef<'div'>;

export type soMeComboType = {
  soMeIconsVariant: 'Facebook' | 'Twitter' | 'Linkedin' | 'Youtube' | 'TikTok' | 'Instagram';
  text: string;
  link: string;
};