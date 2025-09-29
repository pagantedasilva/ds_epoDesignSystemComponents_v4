import { SoMeIconsVariant } from '../SocialMediaIcons/types';

export type FooterSubcomponentsProps = React.ComponentPropsWithRef<any>;

export type FooterLinkableSubcomponentsProps = { href?: string } & React.ComponentPropsWithRef<any>;

type Profile = {
  name: string;
  url: string;
};

export type SoMeComboProps = {
  soMeIconsVariant: SoMeIconsVariant;
  profiles: Array<Profile>;
} & FooterLinkableSubcomponentsProps;
