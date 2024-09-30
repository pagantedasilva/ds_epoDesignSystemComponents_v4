export type FooterProps = {
  children?: React.ReactNode,
  heading?: string,
  link?: string,
  soMeIconsVariant?: string,

} & React.ComponentPropsWithRef<'div'>;

export type SoMeIconsVariant = 'Facebook' | 'Twitter' | 'Linkedin' | 'Youtube' | 'TikTok' | 'Instagram';

export type soMeComboType = {
  soMeIconsVariant: SoMeIconsVariant;
  text: string;
  link: string;
};
