import { SoMeIconsVariant } from '../SocialMediaIcons/types';

export type FooterSubcomponentsProps = React.ComponentPropsWithRef<any>;

export type FooterLinkableSubcomponentsProps = { href?: string } & React.ComponentPropsWithRef<any>;

export type SoMeComboProps = {
  soMeIconsVariant: SoMeIconsVariant;
  text: string;
  link: string;
} & FooterLinkableSubcomponentsProps;
